// The only server code. It takes in finished games, reports everyone's scores for the day, and
// turns past players' answers into part of each word's rarity.
// Pages, scripts and fonts are served straight from public/ without reaching this file.

import * as english from '../public/js/en/words.js';
import { LEXICON as ENGLISH_LEXICON } from '../public/js/en/lexicon.js';
import { RULES as ENGLISH_RULES } from '../public/js/en/rules.js';
import * as hebrew from '../public/js/he/words.js';
import { LEXICON as HEBREW_LEXICON } from '../public/js/he/lexicon.js';
import { RULES as HEBREW_RULES } from '../public/js/he/rules.js';
import { parse, replay, check, treesFor, utcDay, applyCrowd, nodeKey, ROUNDS } from '../public/js/game.js';

// Each tree stands alone in the word list, so only the seven of the day need to be read.
// Reading every tree at once made the worker too slow to start once the lists grew long.
const blocks = (source) => source.split(/\n(?=# )/).map((b) => b.trimStart()).filter((b) => b.startsWith('# '));
const EDITIONS = new Map([
  ['en', { blocks: blocks(english.WORDS), rules: ENGLISH_RULES, lexicon: ENGLISH_LEXICON }],
  ['he', { blocks: blocks(hebrew.WORDS), rules: HEBREW_RULES, lexicon: HEBREW_LEXICON }],
]);
const parsed = new Map();

/** The day's trees, read once and kept. */
function dayTrees(lang, day) {
  const { blocks, rules, lexicon } = EDITIONS.get(lang);
  const picked = treesFor(day, blocks.map((_, i) => i));
  const key = `${lang} ${picked[0]}`;
  if (!parsed.has(key)) parsed.set(key, parse(picked.map((i) => blocks[i]).join('\n'), rules, lexicon));
  return parsed.get(key);
}

// Read the days that can be played right now ahead of time, so a request seldom has to wait for it.
for (const lang of EDITIONS.keys()) for (const d of [-1, 0, 1]) dayTrees(lang, utcDay() + d);
const MAX_BODY = 120_000;
const MAX_GUESSES = 300; // a word. Right answers win more time, so a good player can go on for long.
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

const reply = (body, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });

// Players use their own calendar, which can be a day either side of UTC.
const isOpen = (day) => Number.isInteger(day) && day >= 1 && Math.abs(day - utcDay()) <= 1;

const areRounds = (rounds) => Array.isArray(rounds) && rounds.length === ROUNDS && rounds.every(
  (round) => Array.isArray(round) && round.length <= MAX_GUESSES && round.every((g) => typeof g === 'string' && g.length <= 60),
);

/** Returns a description of what's wrong with a submission, or null if it's fine. */
function problem({ lang, day, player, guesses, misses }) {
  if (!EDITIONS.has(lang)) return 'No such language.';
  if (!isOpen(day)) return 'That puzzle is closed.';
  if (typeof player !== 'string' || !UUID.test(player)) return 'Bad player id.';
  return areRounds(guesses) && (misses === undefined || areRounds(misses)) ? null : 'Bad guesses.';
}

/**
 * How many past players found each of the day's words. Only days that can no longer change are
 * counted, and the answer is stored, so a puzzle's rarities never move while people play it.
 */
async function crowdFor(lang, day, env) {
  const stored = await env.SCORES.prepare('SELECT data FROM crowd WHERE lang = ? AND day = ?').bind(lang, day).first('data');
  if (stored) return JSON.parse(stored);

  const closed = day - 3; // the last day nobody anywhere could still be playing when this one opens
  // All languages at once, so that the last day in the table is the last one added up for each of them.
  await env.SCORES.prepare(`
    INSERT OR IGNORE INTO finds (lang, word, node, day, players)
    SELECT r.lang, json_extract(f.value, '$[0]'), json_extract(f.value, '$[1]'), r.day, COUNT(*)
    FROM results r, json_each(r.finds) f
    WHERE r.day <= ? AND r.day > COALESCE((SELECT MAX(day) FROM finds), 0)
    GROUP BY 1, 2, 3, 4`).bind(closed).run();

  const words = dayTrees(lang, day).map((t) => t.word);
  const { results: rows } = await env.SCORES.prepare(`
    SELECT word, node, SUM(players) AS players FROM finds
    WHERE lang = ? AND word IN (${words.map(() => '?').join(', ')}) AND day <= ? GROUP BY word, node`).bind(lang, ...words, closed).all();
  const crowd = {};
  for (const { word, node, players } of rows) {
    crowd[word] ??= { plays: 0, finds: {} };
    if (node) crowd[word].finds[node] = players;
    else crowd[word].plays = players;
  }
  await env.SCORES.prepare('INSERT OR IGNORE INTO crowd (lang, day, data) VALUES (?, ?, ?)').bind(lang, day, JSON.stringify(crowd)).run();
  return crowd;
}

async function results(request, env) {
  const text = await request.text();
  if (text.length > MAX_BODY) return reply({ error: 'Too large.' }, 413);
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return reply({ error: 'Not JSON.' }, 400);
  }
  const error = problem(body ?? {});
  if (error) return reply({ error }, 400);

  // Work the score out here from the guesses, rather than trusting one sent by the page.
  const { lang, day, player, misses = [] } = body;
  const crowd = await crowdFor(lang, day, env);
  const trees = dayTrees(lang, day);
  applyCrowd(trees, crowd); // the same for everyone that day, and nothing below waits before using it
  const rounds = trees.map((tree, i) => replay(tree, body.guesses[i]));
  const score = rounds.reduce((sum, r) => sum + r.score, 0);
  const guesses = rounds.map((r) => r.accepted.map((a) => a.guess));
  const finds = rounds.flatMap((r, i) => [
    [trees[i].word, ''],
    ...r.accepted.flatMap((a) => a.targets.map((id) => [trees[i].word, nodeKey(trees[i].nodes[id])])),
  ]);
  const missed = misses.map((round, i) => round.slice(0, 20).filter((g) => check(trees[i], new Set(), g).type === 'miss'));

  // A player's first result of the day is the one that counts.
  const added = await env.SCORES
    .prepare('INSERT OR IGNORE INTO results (lang, day, player, score, guesses, finds, misses) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .bind(lang, day, player, score, JSON.stringify(guesses), JSON.stringify(finds), JSON.stringify(missed))
    .run();
  let mine = score;
  if (added.meta.changes) {
    // A running tally per score keeps comparisons cheap: one row per score, not per player.
    await env.SCORES
      .prepare('INSERT INTO tally (lang, day, score, players) VALUES (?, ?, ?, 1) ON CONFLICT (lang, day, score) DO UPDATE SET players = players + 1')
      .bind(lang, day, score)
      .run();
  } else {
    mine = await env.SCORES.prepare('SELECT score FROM results WHERE lang = ? AND day = ? AND player = ?').bind(lang, day, player).first('score');
  }

  const { results: rows } = await env.SCORES.prepare('SELECT score, players FROM tally WHERE lang = ? AND day = ? ORDER BY score').bind(lang, day).all();
  return reply({ score: mine, scores: rows.map((r) => [r.score, r.players]), crowd });
}

export default {
  async fetch(request, env) {
    const { pathname, searchParams } = new URL(request.url);
    try {
      if (pathname === '/api/results') {
        return request.method === 'POST' ? await results(request, env) : reply({ error: 'Use POST.' }, 405);
      }
      if (pathname === '/api/crowd') {
        const lang = searchParams.get('lang');
        const day = Number(searchParams.get('day') ?? NaN);
        if (!EDITIONS.has(lang)) return reply({ error: 'No such language.' }, 400);
        return isOpen(day) ? reply(await crowdFor(lang, day, env)) : reply({ error: 'That puzzle is closed.' }, 400);
      }
    } catch (error) {
      console.error(error);
      return reply({ error: 'The scoreboard is unavailable.' }, 500);
    }
    return new Response('Not found', { status: 404 });
  },
};
