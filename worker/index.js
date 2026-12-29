// The only server code. It takes in finished games, reports everyone's scores and the rarest find of the day, and
// turns past players' answers into part of each word's rarity.
// Pages, scripts and fonts are served straight from public/ without reaching this file.

import * as english from '../public/js/en/words.js';
import { LEXICON as ENGLISH_LEXICON } from '../public/js/en/lexicon.js';
import { RULES as ENGLISH_RULES } from '../public/js/en/rules.js';
import { LISTS as ENGLISH_LISTS } from '../public/js/en/lists.js';
import * as hebrew from '../public/js/he/words.js';
import { LEXICON as HEBREW_LEXICON } from '../public/js/he/lexicon.js';
import { RULES as HEBREW_RULES } from '../public/js/he/rules.js';
import { LISTS as HEBREW_LISTS } from '../public/js/he/lists.js';
import { parse, replay, isOld, isHard, pointsFor, treesFor, utcDay, applyCrowd, nodeKey, ROUNDS } from '../public/js/game.js';

Object.assign(ENGLISH_RULES, ENGLISH_LISTS);
Object.assign(HEBREW_RULES, HEBREW_LISTS);

// Each tree stands alone in the word list, so only the ones of the day need to be read.
// Reading every tree at once made the worker too slow to start once the lists grew long.
const blocks = (source) => source.split(/\n(?=# )/).map((b) => b.trimStart()).filter((b) => b.startsWith('# '));
const EDITIONS = new Map([
  ['en', { blocks: blocks(english.WORDS), rules: ENGLISH_RULES, lexicon: ENGLISH_LEXICON }],
  ['he', { blocks: blocks(hebrew.WORDS), rules: HEBREW_RULES, lexicon: HEBREW_LEXICON }],
]);
const parsed = new Map();

/** The day's words alone, for days that have only to be looked up. */
const dayWords = (lang, day) => treesFor(day, EDITIONS.get(lang).blocks).map((b) => b.slice(2, b.indexOf('\n')).trim());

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
const MAX_BODY = 60_000;
const MAX_MOVES = 60; // a word. There are five questions with three words each, five leaves, and one bonus
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

const reply = (body, status = 200) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } });

// Players use their own calendar, which can be a day either side of UTC. On this computer (npm run dev) any day can be
// tried out.
const isOpen = (day, local) => Number.isInteger(day) && day >= 1 && (local || Math.abs(day - utcDay()) <= 1);
/** A day that has come, whether or not its scores are closed. A player who missed it can still play it. */
const hasCome = (day, local) => Number.isInteger(day) && day >= 1 && (local || day <= utcDay() + 1);

const areRounds = (rounds) => Array.isArray(rounds) && rounds.length === ROUNDS && rounds.every(
  (round) => Array.isArray(round) && round.length <= MAX_MOVES && round.every((move) => typeof move === 'string' && move.length > 0 && move.length <= 60),
);

/** Returns a description of what's wrong with a submission, or null if it's fine. */
function problem({ lang, day, player, moves, again }, local) {
  if (!EDITIONS.has(lang)) return 'No such language.';
  if (!isOpen(day, local)) return 'That puzzle is closed.';
  if (again !== undefined && typeof again !== 'boolean') return 'Bad request.';
  if (typeof player !== 'string' || !UUID.test(player)) return 'Bad player id.';
  // A page that was open since before there were questions still plays by the old rules, and its score can't stand beside the others.
  return !areRounds(moves) ? 'Bad moves.' : moves.some(isOld) ? 'The rules have changed. Please reload the page.' : null;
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
    WHERE r.again IN (0, ${HARD}) AND r.day <= ? AND r.day > COALESCE((SELECT MAX(day) FROM finds), 0)
    GROUP BY 1, 2, 3, 4`).bind(closed).run();

  const words = dayWords(lang, day);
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

/**
 * Whose scores a game is compared with, which is what the column "again" says: 1 for players who had met some of the words before, and
 * 2 more for those who played all three in hard mode, where points are earned in another way.
 */
const HARD = 2;
const board = (met, moves) => Number(met) + (moves.every(isHard) ? HARD : 0);

/** Everyone's scores for a day: [score, players], lowest first. Those who knew some of the words are counted apart. */
async function scoresOf(lang, day, again, env) {
  const { results: rows } = await env.SCORES
    .prepare('SELECT score, players FROM tally WHERE lang = ? AND day = ? AND again = ? ORDER BY score').bind(lang, day, again).all();
  return rows.map((r) => [r.score, r.players]);
}

/** What the day's players got for each of the three words, on average. Null if nobody has played. */
async function averagesOf(lang, day, again, env) {
  const row = await env.SCORES.prepare('SELECT players, word1, word2, word3 FROM averages WHERE lang = ? AND day = ? AND again = ?').bind(lang, day, again).first();
  return row && [row.word1, row.word2, row.word3].map((sum) => Math.round(sum / row.players));
}

/** What a player thought of by themselves. One that was picked out of three, or uncovered on a card, says nothing about how rare it is. */
const own = ({ hard, accepted, bonus }) => (hard ? accepted : bonus && !bonus.given ? [bonus] : []);

/** The rarest thing a player found, the one worth the most: { word, node, points }. Null if they found nothing. */
function rarestOf(trees, rounds) {
  const finds = rounds.flatMap((r, i) => own(r).map(({ id, targets }) => (
    { word: trees[i].word, node: nodeKey(trees[i].nodes[id]), points: pointsFor(trees[i], targets) })));
  const name = (f) => `${f.word}|${f.node}`;
  // Between equals the order is the same for everyone, or the players who had one couldn't be counted.
  return finds.sort((a, b) => b.points - a.points || (name(a) < name(b) ? -1 : 1))[0] ?? null;
}

/** Put a player's rarest find in place of the day's if it's rarer, or count one player more if it's the same one. */
const keepRarest = (lang, day, { word, node, points }, env) => env.SCORES.prepare(`
  INSERT INTO rarest (lang, day, word, node, points, players) VALUES (?, ?, ?, ?, ?, 1)
  ON CONFLICT (lang, day) DO UPDATE SET
    players = CASE WHEN word = excluded.word AND node = excluded.node THEN players + 1 ELSE 1 END,
    word = excluded.word, node = excluded.node, points = excluded.points
  WHERE excluded.points > points
    OR (excluded.points = points AND excluded.word || '|' || excluded.node <= word || '|' || node)`).bind(lang, day, word, node, points);

/** The rarest find of a day, with how many players had it and how many played. Null if there's none. */
const rarestFind = (lang, day, env) => env.SCORES.prepare(`
  SELECT word, node, players, (SELECT SUM(players) FROM tally t WHERE t.lang = r.lang AND t.day = r.day AND t.again IN (0, ${HARD})) AS among
  FROM rarest r WHERE lang = ? AND day = ?`).bind(lang, day).first();

async function results(request, env, local) {
  const text = await request.text();
  if (text.length > MAX_BODY) return reply({ error: 'Too large.' }, 413);
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return reply({ error: 'Not JSON.' }, 400);
  }
  const error = problem(body ?? {}, local);
  if (error) return reply({ error }, 400);

  // Work the score out here from the moves, rather than trusting one sent by the page.
  const { lang, day, player, moves } = body;
  const met = body.again ?? false;
  let again = board(met, moves);
  const crowd = await crowdFor(lang, day, env);
  const trees = dayTrees(lang, day);
  applyCrowd(trees, crowd); // the same for everyone that day, and nothing below waits before using it
  const rounds = trees.map((tree, i) => replay(tree, moves[i]));
  const score = rounds.reduce((sum, r) => sum + r.score, 0);
  const finds = rounds.flatMap((r, i) => [
    [trees[i].word, ''],
    ...own(r).flatMap((a) => a.targets.map((id) => [trees[i].word, nodeKey(trees[i].nodes[id])])),
  ]);
  const best = met ? null : rarestOf(trees, rounds);

  // A player's first result of the day is the one that counts.
  const added = await env.SCORES
    .prepare('INSERT OR IGNORE INTO results (lang, day, player, again, score, guesses, finds, misses) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(lang, day, player, again, score, JSON.stringify(moves), JSON.stringify(finds), JSON.stringify(rounds.map((r) => r.wrong)))
    .run();
  let mine = score;
  if (added.meta.changes) {
    // A running tally per score keeps comparisons cheap: one row per score, not per player.
    const tally = env.SCORES
      .prepare('INSERT INTO tally (lang, day, again, score, players) VALUES (?, ?, ?, ?, 1) ON CONFLICT (lang, day, again, score) DO UPDATE SET players = players + 1')
      .bind(lang, day, again, score);
    const averages = env.SCORES
      .prepare(`INSERT INTO averages (lang, day, again, players, word1, word2, word3) VALUES (?, ?, ?, 1, ?, ?, ?)
        ON CONFLICT (lang, day, again) DO UPDATE SET
          players = players + 1, word1 = word1 + excluded.word1, word2 = word2 + excluded.word2, word3 = word3 + excluded.word3`)
      .bind(lang, day, again, ...rounds.map((r) => r.score));
    await env.SCORES.batch([tally, averages, ...(best ? [keepRarest(lang, day, best, env)] : [])]);
  } else {
    ({ score: mine, again } = await env.SCORES.prepare('SELECT score, again FROM results WHERE lang = ? AND day = ? AND player = ?').bind(lang, day, player).first());
  }

  const [scores, words] = await Promise.all([scoresOf, averagesOf].map((of) => of(lang, day, again, env)));
  return reply({ score: mine, scores, words, crowd });
}

export default {
  async fetch(request, env) {
    const { pathname, searchParams, hostname } = new URL(request.url);
    const local = ['localhost', '127.0.0.1'].includes(hostname);
    try {
      if (pathname === '/api/results') {
        return request.method === 'POST' ? await results(request, env, local) : reply({ error: 'Use POST.' }, 405);
      }
      if (pathname === '/api/crowd' || pathname === '/api/scores') {
        const lang = searchParams.get('lang');
        const day = Number(searchParams.get('day') ?? NaN);
        if (!EDITIONS.has(lang)) return reply({ error: 'No such language.' }, 400);
        if (!hasCome(day, local)) return reply({ error: 'That puzzle isn’t open yet.' }, 400);
        // Someone who plays a day they missed sees how they would have done among those who were there.
        if (pathname === '/api/crowd') return reply(await crowdFor(lang, day, env));
        const [scores, words] = await Promise.all([scoresOf, averagesOf].map((of) => of(lang, day, searchParams.has('hard') ? HARD : 0, env)));
        return reply({ scores, words });
      }
      if (pathname === '/api/rarest') {
        const lang = searchParams.get('lang');
        const day = Number(searchParams.get('day') ?? NaN);
        if (!EDITIONS.has(lang)) return reply({ error: 'No such language.' }, 400);
        // It's an answer, so a day has to be over before it's told: over for those furthest east, who are the first to ask.
        if (!hasCome(day + 1, local)) return reply({ error: 'That day isn’t over.' }, 400);
        return reply(await rarestFind(lang, day, env));
      }
    } catch (error) {
      console.error(error);
      return reply({ error: 'The scoreboard is unavailable.' }, 500);
    }
    return new Response('Not found', { status: 404 });
  },
};
