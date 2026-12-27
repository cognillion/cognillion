// The days that have opened so far and what the player did on each, and how one score compares with others.
// Only the arithmetic is here. main.js keeps the records on the device and draws the pages.

import { ROUNDS, firstDay, isOld } from './game.js';

/**
 * Every day that has opened, the first one first. Words that have come round again are still listed under their first
 * day, so there's never more than one record for a word.
 *
 * `played` holds the best game of each word: { [word]: { day, score, moves } }. `begun` has the days that were
 * started and not finished, by number. `ahead` lists the days still to come too, for testing.
 */
export function days(day, trees, played, begun = {}, ahead = false) {
  const sets = Math.floor(trees.length / ROUNDS);
  const open = ahead ? sets : Math.min(day, sets);
  return Array.from({ length: Math.max(0, open) }, (_, i) => {
    const own = trees.slice(i * ROUNDS, (i + 1) * ROUNDS);
    return {
      day: i + 1,
      today: i + 1 === firstDay(day, trees),
      trees: own,
      best: own.map((t) => played[t.word] ?? null),
      begun: Boolean(begun[i + 1]),
    };
  });
}

/** The missed day to play next: one that was left halfway, or else the earliest. Null if none is left. */
export function nextMissed(all) {
  const missed = all.filter((one) => !one.today && !one.best.every(Boolean));
  return missed.find((one) => one.begun) ?? missed[0] ?? null;
}

/** The record to keep for a word: its best game. The same game may have been scored anew. One by the old rules makes way for any other. */
export function better(old, fresh) {
  if (!old || isOld(old.moves) || fresh.score > old.score) return fresh;
  return old.day === fresh.day && old.moves.join() === fresh.moves.join() ? fresh : old;
}

/**
 * How a game compares with the player's own best before it. `old` has a score for each word, or null for a word they
 * had never played. Null if all of them were new.
 */
export function rematch(old, scores) {
  const again = old.flatMap((was, i) => (was === null ? [] : [i]));
  if (!again.length) return null;
  const sum = (list) => again.reduce((n, i) => n + list[i], 0);
  return { was: sum(old), now: sum(scores) };
}

/**
 * Where a score stands among a day's players. `scores` is a list of [score, number of players], lowest first, and
 * `among` says whether this player is one of them already. If not, they're counted in: "you would have come 5th of 13".
 * `share` is the percentage of the others they did better than.
 */
export function standing(score, scores, among) {
  const all = among ? scores : [...scores, [score, 1]];
  const count = (which) => all.reduce((n, [s, players]) => n + (which(s) ? players : 0), 0);
  const players = count(() => true);
  return {
    players,
    place: count((s) => s > score) + 1,
    share: players > 1 ? Math.floor((count((s) => s < score) / (players - 1)) * 100) : 0,
    best: Math.max(score, ...all.map(([s]) => s)),
    average: Math.round(all.reduce((n, [s, players]) => n + s * players, 0) / Math.max(1, players)),
  };
}
