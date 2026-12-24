// Runs the game: the title, three rounds, then the results. During a round the word's whole family tree is on one side, and on the
// other the panel: the box to guess in with the player's leaves on it, the clues, what has been found, and one find's card. When the
// round is over the tree opens up, to be looked at.
// Everything it says comes from the text.js of the language being played, in en/ or he/.

import {
  parse, replay, descent, journey, origins, answers, alike, bonusFor, pointsFor, tierOf, guessable, veiled, meaning, translation, rootRead, pronunciation, written, whole,
  treesFor, firstDay, localDay, applyCrowd, nodeKey, normalize, ROUNDS, GEM, LEAVES, LEAF_POINTS, BRANCH_POINTS, WORD_POINTS,
} from './game.js';
import { judge } from './judge.js';
import { lastChance } from './chance.js';
import { dateOf, generations } from './ages.js';
import { TreeView, make } from './view.js';
import { Ground } from './ground.js';
import { kindOn } from './leaves.js';
import { Radish } from './radish.js';
import { Owls } from './owls.js';
import { clip, clippers } from './clip.js';
import { Fall, LIES } from './fall.js';
import { LEAF } from './bough.js';
import { picture } from './picture.js';
import { cousins } from './prune.js';
import { days, nextMissed, better, rematch, standing } from './days.js';
import { teach } from './learn.js';
import { toHebrew, toLatin } from './keyboard.js';
import * as sound from './sound.js';

const $ = (id) => document.getElementById(id);
const SCREENS = ['intro', 'learn', 'play', 'summary', 'results', 'days'];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const OPENING = 0.8; // how long the light takes to come down to the puzzle word at the start of a round, next to a find
const LINGER = 1200; // and how long the night stays once it has arrived, to look at the way it took, on the tree and on the map
const touch = matchMedia('(pointer: coarse)').matches; // no keyboard until they ask for it
const HURRY = 2.5; // how much faster everything goes while another guess is waiting its turn

// Playtest extras switch on only when the game runs on this computer (npm run dev), never on the public site.
const PLAYTEST = ['localhost', '127.0.0.1'].includes(location.hostname);
const test = { day: null, player: null }; // playtesting: another day than today, with past days and a player of its own
const thisDay = () => test.day ?? localDay();

let game = null;
let view = null; // the drawing of the tree
let showing = 0; // goes up with each title animation or lesson, so that an older one knows to stop
let plant = null; // what the player's leaves grow on today: see leaves.js
clippers(make('g', { transform: 'rotate(-28)' }, $('shears')));
const fall = new Fall($('fall'));
let map = null; // the one behind the tree, in the language of the edition
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// ---- The language ----
// Each language has its own words, rules, texts and saved games. Only the one being played is loaded.

let TREES = [];
let DEMO_TREES = [];
let LESSON = null; // the tree that "How to play" explains the game with
let T = null; // everything there is to say, from text.js
let RULES = null;
let lang = document.documentElement.lang; // chosen by the script at the top of index.html

const editions = new Map();
function edition(code) {
  if (!editions.has(code)) {
    editions.set(code, Promise.all(['words', 'lexicon', 'rules', 'text', 'places'].map((file) => import(`./${code}/${file}.js`)))
      .then(([{ WORDS, DEMO, LEARN }, { LEXICON }, { RULES: rules }, { TEXT }, { PLACES }]) => ({
        rules, places: PLACES, text: TEXT, trees: parse(WORDS, rules, LEXICON), demo: parse(DEMO, rules), lesson: parse(LEARN, rules)[0],
      })));
  }
  return editions.get(code);
}

let wanted = lang; // the last one asked for, in case another is still on its way

/** Switch the whole page to a language, and start the title screen over in it. */
async function speak(code) {
  wanted = code;
  const { rules, text, trees, places, demo: demos, lesson } = await edition(code);
  if (game || code !== wanted) return;
  [lang, RULES, T, TREES, DEMO_TREES, LESSON] = [code, rules, text, trees, demos, lesson];
  localStorage.setItem('cognillion:language', code);
  const page = document.documentElement;
  page.lang = code;
  page.dir = rules.rtl ? 'rtl' : 'ltr';
  for (const el of document.querySelectorAll('[data-text]')) el.textContent = T.page[el.dataset.text];
  for (const el of document.querySelectorAll('[data-label]')) el.setAttribute('aria-label', T.page[el.dataset.label]);
  document.title = T.page.name;
  $('guess').placeholder = T.page.example;
  $('credit').innerHTML = T.page.credit; // our own text, with links in it
  $('bars').style.setProperty('--you', JSON.stringify(T.page.you));
  for (const button of $('language').children) button.setAttribute('aria-pressed', String(button.lang === code));
  drawSound();
  map = new Ground($('world'), rules, places);
  const saved = load();
  $('start').textContent = !saved ? T.start : saved.over ? T.review : T.resume;
  document.body.dataset.ready = '';
  crowdFor(thisDay());
  drawNews();

  // Words are measured to lay out the tree, so wait for their typefaces.
  const faces = ['20px', '700 20px', 'italic 20px'].map((f) => [`${f} "Cognillion Words"`]);
  const ui = rules.rtl ? [['20px "Frank Ruhl Libre"', 'אב'], ['500 13px Assistant', 'אב'], ['700 13px Assistant', 'אב'], ['20px "Noto Naskh Arabic"', 'كح']]
    : [['500 13px "Alegreya Sans"'], ['700 13px "Alegreya Sans"']];
  await Promise.all([...faces, ...ui].map(([font, sample]) => document.fonts.load(font, sample))).catch(() => {});
  if (!game && code === wanted && document.body.dataset.screen === 'intro') demo();
}

/** Where this language's own things are kept. English was first, so its names have no language in them. */
const keep = (name) => `cognillion:${test.day ? 'test:' : ''}${lang === 'en' ? '' : `${lang}:`}${name}`;

function show(screen) {
  document.body.dataset.screen = screen;
  comeBack();
  for (const s of SCREENS) $(s).hidden = s !== screen;
  choose.run++;
  dusk(false, 0);
  const bare = ['results', 'days'].includes(screen); // a page to scroll through, with no tree on it
  for (const id of ['stage', 'room']) $(id).style.display = bare ? 'none' : '';
  $('whole').hidden = true;
  map?.clear();
}

// ---- The map, and the box that makes way for it ----

const away = { trip: null, cut: null }; // the journey that the box has made way for, and what ends the wait after it
const langs = (tree, ids) => [...ids].map((id) => tree.nodes[id]).filter((n) => !n.ghost).map((n) => n.lang);

let mapped = null; // the tree whose family is on it: after the round, not always that of the round

/** Warm the places that the whole family comes from: from the start, and without a name on them, so that's no more than a hint. */
function drawMap(tree) {
  mapped = tree;
  map.heat(langs(tree, whole(tree)));
  frame();
}

/** The part of the map to look at. It lies behind the tree, or, while the box is away, where that was: there it's in nobody's way. */
function frame() {
  const tree = mapped;
  if (!tree || !['play', 'summary'].includes(document.body.dataset.screen)) return;
  if (away.trip) map.look(langs(tree, away.trip.all), $('play').getBoundingClientRect(), 0.8, 1.35);
  else map.look(langs(tree, whole(tree)), $('room').getBoundingClientRect(), 1.05, 1.5);
}
new ResizeObserver(frame).observe($('room'));

/** The box fades while the light is on its way to a find. It doesn't for somebody who is typing already. */
function stepAside(trip) {
  if (calm.matches || game.queue.length || $('guess').value) return;
  away.trip = trip;
  document.documentElement.dataset.away = '';
  frame();
}

/** It's back at once when it's needed: on the first key, or on a press where it stood, which does nothing else. */
function comeBack() {
  away.cut?.();
  if (!away.trip) return;
  away.trip = null;
  delete document.documentElement.dataset.away;
  frame();
}
document.addEventListener('keydown', (e) => {
  if (!e.repeat && !['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) comeBack();
});
$('guess').addEventListener('input', comeBack); // not every keyboard on a screen tells its keys
document.addEventListener('pointerdown', ({ clientX: x, clientY: y }) => {
  const { left, right, top, bottom } = $('play').getBoundingClientRect();
  if (x >= left && x <= right && y >= top && y <= bottom) comeBack();
}, true);

/** A moment to enjoy it, unless the player has something else in mind. */
async function savour(ms) {
  if (game?.queue.length) return;
  await Promise.race([wait(ms), new Promise((done) => { away.cut = done; })]);
  away.cut = null;
}

/** How rare the word is that somebody found, from 1 to 4, whether or not it was worth that much to them. */
const rankOf = (tree, { targets, points }) => tierOf(RULES, Math.max(points, pointsFor(tree, targets)));

/** The same for a word on the tree, or 0 if it isn't one of the player's finds. */
function rankAt(tree, id) {
  const find = game?.now?.accepted.find(({ targets }) => targets.includes(id));
  return find ? rankOf(tree, find) : 0;
}

/** A new drawing of a tree, in place of the one before. */
function draw(tree, options = {}) {
  view?.destroy();
  view = new TreeView($('stage'), tree, { room: $('room'), rank: (id) => rankAt(tree, id), ...options });
  $('stage').setAttribute('aria-label', T.treeOf(tree.word));
}

function clear() {
  fall.clear();
  view?.destroy();
  view = null;
  $('stage').replaceChildren();
}

/** A word in bold. It keeps its own direction, whichever way the line around it runs. */
const bold = (text) => Object.assign(document.createElement('b'), { textContent: text, dir: 'auto' });
const tidy = (text) => RULES.isolate(text);
/** A word as it stands on the drawing: spelled as it sounds. */
const face = (n, tree = null) => written(tree, n, tree ? pronunciation(tree, n, game.now.shown) : n.said).face;
const quoted = (text) => (text ? RULES.quote(tidy(text)) : '');

/** `<tag class="className">` around these parts. */
const el = (tag, className, ...parts) => {
  const made = Object.assign(document.createElement(tag), { className });
  made.append(...parts);
  return made;
};
const press = (className, onclick, ...parts) => Object.assign(el('button', className, ...parts), { type: 'button', onclick });

// ---- Saving ----
// Everything is kept on this device. Closing the page doesn't lose a game or restart it.

const RULES_NOW = 12; // goes up with every change of the scoring rules, so that no game goes on under other rules than it began with
const SAVE = `game:${RULES_NOW}`; // today's game
const BEGUN = `begun:${RULES_NOW}`; // days played later that were left halfway
const PLAYED = 'played'; // the player's best game of each word

/** Something kept on the device under this language's own name, or `otherwise` if there's nothing there. */
function recall(name, otherwise = {}) {
  try {
    return JSON.parse(localStorage.getItem(keep(name))) ?? otherwise;
  } catch {
    return otherwise;
  }
}
const store = (name, what) => localStorage.setItem(keep(name), JSON.stringify(what));

const isUnderWay = ({ round, moves }) => round > 0 || moves.some((list) => list.length > 0);

function save() {
  if (game.mode === 'look') return;
  const { day, round, moves, chances, over, crowd, old } = game;
  const state = { day, round, moves, chances, over, crowd, old };
  if (game.mode === 'today') {
    store(SAVE, state);
    return;
  }
  // Days played later can be left halfway too, several at a time.
  const begun = recall(BEGUN);
  delete begun[day];
  if (!over && isUnderWay(state)) begun[day] = state;
  store(BEGUN, begun);
}

/** Today's game, if it has been started. One left halfway on an earlier day moves to the days that can be played later. */
function load() {
  const saved = recall(SAVE, null);
  if (saved?.moves?.length !== ROUNDS || saved.day > thisDay()) return null;
  if (saved.day === thisDay()) return saved;
  if (!saved.over && isUnderWay(saved)) {
    const day = firstDay(saved.day, TREES);
    store(BEGUN, { [day]: { ...saved, day }, ...recall(BEGUN) });
  }
  localStorage.removeItem(keep(SAVE));
  return null;
}

/** Keep the player's best game of a word. */
function keepBest(i) {
  const tree = game.trees[i];
  const played = recall(PLAYED);
  played[tree.word] = better(played[tree.word], { day: game.day, score: replay(tree, game.moves[i]).score, moves: game.moves[i] });
  store(PLAYED, played);
}

const allDays = () => days(thisDay(), TREES, recall(PLAYED), recall(BEGUN));

function playerId() {
  if (test.day) return test.player;
  let id = localStorage.getItem('cognillion:player');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('cognillion:player', id);
  }
  return id;
}

// ---- What other players found ----
// Past players' answers are part of each word's rarity. They're fetched while the title shows;
// without them the game still works, on word statistics alone.

const crowds = new Map(); // address -> promise
function crowdFor(day) {
  const address = `/api/crowd?lang=${lang}&day=${day}`;
  if (!crowds.has(address)) crowds.set(address, fetch(address).then((r) => (r.ok ? r.json() : null)).catch(() => null));
  return crowds.get(address);
}

/** The line under the title: the rarest thing anyone found yesterday, for whoever has played before. */
async function drawNews() {
  const line = $('news');
  line.hidden = true;
  const day = thisDay() - 1;
  const best = recall(PLAYED);
  const code = lang;
  if (!Object.keys(best).length || day < 1) return;
  const address = `/api/rarest?lang=${lang}&day=${day}`;
  if (!rarest.has(address)) rarest.set(address, fetch(address).then((r) => (r.ok ? r.json() : null)).catch(() => null));
  const find = await Promise.race([rarest.get(address), wait(1500)]);
  if (code !== lang) return;
  const tree = find && TREES.find((t) => t.word === find.word);
  const node = tree?.nodes.find((n) => nodeKey(n) === find.node);
  if (!node) return;
  line.hidden = false;
  const facts = { word: bold(node.form), start: tree.word, place: treesFor(day, TREES).indexOf(tree), players: find.players, among: find.among };
  const played = best[tree.word];
  if (played) {
    line.replaceChildren(...T.rarest({ ...facts, mine: replay(tree, played.moves).found.has(node.id) }));
    return;
  }
  // It would be an answer to a word they can still play.
  const button = press('quiet', () => {
    const missed = firstDay(day, TREES);
    sound.wake();
    newGame({ day: missed, saved: recall(BEGUN)[missed] });
  }, T.tryIt);
  line.replaceChildren(...T.rarestHidden(facts, button));
}
const rarest = new Map(); // address -> promise

// ---- Starting ----

/**
 * Today's words, or those of an earlier day that the player missed or wants to play again. Only today's are ranked.
 * `saved` is a game to go on with.
 */
async function newGame({ day = thisDay(), saved = null } = {}) {
  if (game?.starting) return;
  if (!game) game = { starting: true }; // stops the title animation
  else game.starting = true;
  const crowd = saved?.crowd ?? await Promise.race([crowdFor(day), wait(1200)]) ?? null;
  applyCrowd(TREES, crowd);
  const trees = treesFor(day, TREES);
  const played = recall(PLAYED);
  game = {
    ...blank(),
    mode: day === thisDay() ? 'today' : 'past',
    day,
    trees,
    round: saved?.round ?? 0,
    moves: saved?.moves ?? trees.map(() => []), // what the player did in each round: see replay() in game.js
    chances: saved?.chances ?? trees.map(() => null), // the three words that each round's last chance offered: { choices, right }
    crowd,
    old: saved?.old ?? trees.map((t) => played[t.word]?.score ?? null), // the player's best for each word before this game
    over: saved?.over ?? false,
  };
  if (game.over) finish();
  else startRound();
}

const blank = () => ({ now: null, queue: [], playing: false, shownScore: 0 });

/** Has the player played any of these words before? Then they know some of the answers. */
const isAgain = () => game.old.some((score) => score !== null);

const totalScore = () => game.trees.reduce((sum, t, i) => sum + replay(t, game.moves[i]).score, 0);

function drawScore() {
  $('score').textContent = T.number(game.shownScore);
}

function addPoints(n) {
  game.shownScore += n;
  drawScore();
}

function drawPips() {
  $('pips').replaceChildren(...game.trees.map((_, i) => el('li', i < game.round ? 'done' : i === game.round ? 'now' : '')));
  $('pips').setAttribute('aria-label', T.place(Math.min(game.round + 1, game.trees.length), game.trees.length));
}

// ---- A round ----

function startRound() {
  const tree = game.trees[game.round];
  const moves = game.moves[game.round];
  const now = replay(tree, moves); // how the round stands
  Object.assign(game, {
    now,
    queue: [],
    offer: null, // a word the player may have meant
    shownScore: totalScore(),
    playing: true,
  });
  drawScore();
  drawPips();
  if (now.phase === 'over') { // the page was reloaded after the last guess
    lookBack(game.round);
    return;
  }
  fall.clear();
  show('play');
  draw(tree, {
    translate: (n) => translation(tree, n, game.now.shown),
    say: (n) => pronunciation(tree, n, game.now.shown),
    veil: (n) => !n.ghost && !game.now.shown.has(n.id),
    keep: true,
  });
  drawMap(tree);
  $('prompt').textContent = tree.word;
  $('guess').value = '';
  turnTo('clues');
  $('clue-list').replaceChildren();
  read = null;
  $('reply').replaceChildren();
  view.onTap = (id) => {
    const one = game.now.accepted.find((find) => find.targets.includes(id) || bonusFor(tree, find.targets).id === id);
    if (one) readAbout(one);
  };
  if (plant?.kind !== kindOn(game.day)) {
    plant?.destroy();
    plant = new { radish: Radish, owls: Owls }[kindOn(game.day)]($('leaves'));
  }
  drawLeaves();
  drawFinds();
  drawClues();
  if (now.accepted.length) showCard(now.accepted.at(-1).guess);

  const old = game.old[game.round];
  say(...(moves.length ? [T.place(game.round + 1, ROUNDS)] : old !== null ? T.before(old) : T.opening));
  if (moves.length) view.restore(now.trips);
  if (now.phase === 'last') askLast();
  else askWord();
  if (!moves.length) begin();
}

function askWord() {
  $('form').hidden = false;
  $('last').hidden = true;
  $('skip').hidden = false;
  // On a phone the keyboard would hide the tree before anyone has seen it. It comes up when they want it.
  if (!touch) $('guess').focus({ preventScroll: true });
}

/** One line above the input that comes and goes: what doesn't count, and what the player typed. */
function say(...parts) {
  $('status').replaceChildren(el('span', '', ...parts));
}

/**
 * The leaves the player has left. One that goes turns into the clue that it paid for, `clue`, and lands there. The others fall
 * across the page, past the tree.
 */
function drawLeaves(moving = false, clue = null) {
  const { leaves, places, accepted } = game.now;
  const room = $('room').getBoundingClientRect();
  const panel = $('play').getBoundingClientRect();
  const beside = panel.top < room.bottom - 1; // or else the panel is below the tree, and the leaf starts from down there
  const lost = plant.set({ leaves, places, gems: accepted.map((find) => tierOf(RULES, find.points) === GEM) }, moving);
  if (clue && lost.length) fall.land(lost.shift(), clue.querySelector('svg'), () => reveal(clue));
  else if (clue) reveal(clue);
  lost.forEach((from, i) => fall.drop(from, {
    to: room.left + room.width * (0.24 + 0.52 * Math.random()),
    delay: i * 260,
    ...(beside ? { lift: Math.max(0, from.y - innerHeight * 0.3), floor: innerHeight - 9 - 7 * Math.random(), stay: true } : { lift: from.y - room.top - 20, floor: panel.top + panel.height * 0.55, wide: 0.6 }),
  }));
  $('leaves').setAttribute('aria-label', T.leaves(leaves));
  $('left').lastChild.textContent = T.number(leaves);
  $('left').classList.toggle('few', leaves === 1);
  drawWaiting();
}

/** The old forms on the tree so far, for whoever is typing on a phone and can't see it: first those of the word itself, from the root on. Pressing them puts the keyboard away. */
function drawForms() {
  const tree = game.trees[game.round];
  const { shown } = game.now;
  const rows = generations(tree, whole(tree));
  const old = [...rows].filter(([id]) => {
    const n = tree.nodes[id];
    return shown.has(id) && !n.ghost && n.lang !== RULES.language;
  }).sort(([a, i], [b, k]) => tree.trunk.includes(b) - tree.trunk.includes(a) || i - k).map(([id]) => tree.nodes[id]);
  $('forms').hidden = !old.length;
  $('forms').replaceChildren(...[...new Map(old.map((n) => [face(n, tree), n])).values()].map((n, i) => {
    const gloss = i ? '' : translation(tree, n, shown);
    return el('span', '', el('b', '', tidy(face(n, tree))), ...(gloss ? [' ', el('i', '', quoted(gloss))] : []));
  }));
}
$('forms').addEventListener('click', () => $('guess').blur());

/** The leaf has come down on its clue. */
function reveal(clue) {
  clue.classList.remove('coming');
  sound.clue();
}

let read = null; // the guess whose card is up: the latest find's, until another word is pressed

/**
 * What has been found, on shelves by how rare it is, the rarest first. Pressing a word brings back its card. A word whose card has
 * a gap is marked, since what's in the gap is still to be found.
 */
function drawFinds(fresh = null) {
  const tree = game.trees[game.round];
  const shelves = [4, 3, 2, 1].map((rank) => {
    const here = game.now.accepted.filter((find) => rankOf(tree, find) === rank);
    if (!here.length) return null;
    const words = here.map((find) => {
      const n = tree.nodes[bonusFor(tree, find.targets).id];
      const gap = n.card && veiled(tree, game.now.shown, n.card, n.id).includes(null);
      const button = press(find.guess === fresh ? 'new' : '', () => readAbout(find), bold(n.form), ...(gap ? [el('i', 'gap')] : []));
      button.dataset.guess = find.guess;
      return button;
    });
    const shelf = el('li', '', el('h3', '', T.tier(rank, here.length)), ...words);
    shelf.dataset.rank = rank;
    return shelf;
  });
  $('finds').replaceChildren(...shelves.filter(Boolean));
  drawWaiting();
}

/** The player wants to read about a find again, and to see where it is. */
function readAbout(find) {
  showCard(find.guess);
  view.point(find.targets);
}

/** Put up the card of a find, in place of the one before it. */
function showCard(guess) {
  const find = game.now.accepted.find((one) => one.guess === guess);
  if (!find) return;
  read = guess;
  const note = noteOnFind(game.trees[game.round], find);
  note.classList.add('new');
  note.classList.toggle('open', Boolean(note.querySelector('.gap')));
  $('reply').replaceChildren(note);
  for (const button of $('finds').querySelectorAll('button')) button.setAttribute('aria-pressed', button.dataset.guess === read);
  turnTo('notes');
}

/** Bring what's new into sight: the card of a find, or the clues, which are at the top. On a phone all of the panel scrolls as one. */
function turnTo(what = turnTo.last) {
  turnTo.last = what;
  const [feed, notes] = [$('feed'), $('notes')];
  if (what === 'notes') notes.scrollTop = 0;
  else $('held').scrollTop = 0;
  feed.scrollTop = what === 'notes' ? Math.max(0, Math.min(notes.offsetTop, notes.offsetTop + notes.offsetHeight - feed.clientHeight)) : 0;
}

/** Words that were typed while the light was still on its way wait in the input they came from. */
function drawWaiting() {
  const words = game.queue.map((text) => text.trim());
  // Until the first leaf of the day's first word is gone, the box says what the leaves on it are.
  const news = !words.length && game.round === 0 && !game.now.lost;
  $('guess').classList.toggle('news', news);
  $('guess').placeholder = words.length ? `${words.join(', ')}…` : news ? T.tries(LEAVES) : T.page.example;
}

/**
 * The clues that are open and not solved yet, the newest first. What the root is about stands above them only as long as the
 * drawing keeps the root's meaning back, since it would give an answer away. Without that line, a clue names the root itself.
 */
function drawClues() {
  const { clues, found, leaves, more, shown } = game.now;
  const tree = game.trees[game.round];
  const lead = !clues.length || rootRead(tree, shown) ? '' : tidy(tree.lead); // no help before the first leaf is gone
  $('root').textContent = lead;
  $('root').hidden = !lead;
  const open = clues.filter(({ id }) => !found.has(id));
  $('clues').hidden = !lead && !open.length;
  const there = new Map([...$('clue-list').children].map((li) => [li.dataset.word, li]));
  $('clue-list').replaceChildren(...open.map((clue) => {
    const li = there.get(clue.word) ?? el('li', '', leafMark(), el('p'));
    li.lastChild.textContent = tidy(clue.text ? (lead ? clue.text : T.ofRoot(clue.text)) : T.look(clue.gloss));
    li.dataset.word = clue.word;
    return li;
  }).reverse());
  $('trade').hidden = !more || leaves < 2;
  drawForms();
}

/** The leaf in front of a clue. It lies as one that has fallen there does: see fall.js. */
function leafMark() {
  const svg = make('svg', { viewBox: '-12 -12 24 24', 'aria-hidden': 'true' });
  make('path', { d: LEAF, transform: `rotate(${LIES}) translate(-9.5 0)` }, svg);
  return svg;
}

function noteOnFind(tree, made) {
  const { guess, targets, points, grew, last } = made;
  const { id, steps } = bonusFor(tree, targets);
  const n = tree.nodes[id];
  const rank = rankOf(tree, made);
  const same = normalize(n.form) === normalize(guess);
  const date = dateOf(tree, id);
  const note = el('article', `note find${rank === GEM && !last ? ' gem' : ''}`,
    // Another form of the word on the tree stands beside it: the one that was typed comes first, as it does there.
    el('h3', '', el('i', '', '✓'), ...(same ? [bold(n.form)] : [bold(guess), el('span', 'form', `/ ${n.form}`)]), el('span', 'rank', T.tier(rank))));
  note.dataset.rank = rank;
  if (grew) note.append(el('p', 'aside leafy', T.grew));
  if (n.card) note.append(cardText(tree, n));
  else if (origin(tree, n)) note.append(filling((p) => p.replaceChildren(origin(tree, n, game.now.shown))));
  // The rest is by the way, and in small print.
  note.append(el('p', 'facts', [T.away(steps), ...(date ? [T.since(date.text)] : [])].join(' · ')));
  // A word made of two: say so when the first of its halves turns up.
  if (tree.join && journey(tree, targets).up.includes(tree.trunks[n.side].at(-1)) && !tree.trunks[1 - n.side].slice(tree.trunk.indexOf(tree.join.child) + 1).some((up) => game.now.found.has(up))) note.append(el('p', 'aside', T.half(tree.word)));
  return note;
}

/**
 * What a card says while the round is on: with a gap for every word that is still to be found. It's written when the card is put up,
 * so the gaps are filled with whatever has turned up by then.
 */
const cardText = (tree, n) => filling((p) => p.replaceChildren(...veiled(tree, game.now.shown, n.card, n.id).map((piece) => (piece === null ? Object.assign(el('i', 'gap'), { role: 'img', ariaLabel: T.empty }) : tidy(piece)))));

/** A paragraph of a card, written by `write`. */
function filling(write) {
  const p = el('p', 'text');
  write(p);
  return p;
}

/** A wrong guess, in the line above the input, and why it isn't family if that can be said. It doesn't stay. */
function missLine({ text, type, note: why, root }) {
  const tree = game.trees[game.round];
  const gloss = root ? meaning(tree, root, game.now.shown) : '';
  const reason = type === 'decoy' && why ? tidy(why)
    : root ? T.elsewhere({ form: tidy(face(root)), language: RULES.fullName(root.lang), gloss: root.lang === 'שורש שמי' ? tidy(gloss) : quoted(gloss) }) : '';
  return [el('i', 'no', '✗'), ' ', bold(text), ` ${T.notKin}.`, ...(reason ? [' ', el('small', '', reason)] : [])];
}

/** Everything that happens on a journey: the sounds, and what `on` adds. */
function along(tree, on = {}) {
  let step = 0;
  return {
    branch(ids) {
      sound.branch(step);
      on.branch?.(ids);
    },
    cross: (into, toPast) => sound.cross(into[0].family, toPast),
    word(ids, isTop) {
      if (!isTop) sound.word(step, ids.map((id) => tree.nodes[id].family));
      step++;
      on.word?.(ids);
    },
    ancestor: on.ancestor,
    arrive: on.arrive,
    stay: on.stay,
    move: on.move,
  };
}

/** Before anyone guesses, the light goes from the root down to the puzzle word: the same start for every player. */
async function begin() {
  const tree = game.trees[game.round];
  const drawing = view;
  dusk(true);
  map.clear();
  for (const trip of origins(tree)) await drawing.travel(trip, along(tree, { move: (legs) => map.wave(legs) }), OPENING);
  dusk(false, LINGER);
  if (view === drawing) drain(); // something may have been typed meanwhile
}

function submit(text) {
  if (!game?.playing || game.now.phase !== 'play' || !text.trim()) return;
  const key = normalize(text);
  if (key.length === 1 && !game.trees[game.round].byKey.has(key)) { // a slip of the finger: the letter stays, for the rest to follow
    shake();
    return;
  }
  $('guess').value = '';
  game.queue.push(text);
  drawWaiting();
  if (view.busy) view.speed = HURRY; // they know what comes next: let the journey under way be quick
  else drain();
}

/** Work through guesses in order; ones typed during an animation wait their turn. */
async function drain() {
  const mine = game;
  if (mine.draining) return;
  mine.draining = true;
  try {
    while (game === mine && mine.queue.length && mine.now.phase === 'play') {
      const typed = mine.queue.shift();
      drawWaiting();
      if (view) view.speed = mine.queue.length ? HURRY : 1;
      await answer(typed);
    }
  } finally {
    mine.draining = false;
    if (view) view.speed = 1;
  }
}

/** Add a move to the round, and see how it stands now. Punctuation around a word would be taken for a sign: see replay(). */
function move(sign, text = '') {
  const tree = game.trees[game.round];
  const moves = game.moves[game.round];
  const before = game.now;
  moves.push(sign + text.replace(/^[^\p{L}\p{M}\p{Nd}]+|[^\p{L}\p{M}\p{Nd}]+$/gu, ''));
  game.now = replay(tree, moves);
  save();
  return { tree, before, now: game.now };
}

async function answer(typed) {
  const tree = game.trees[game.round];
  const result = judge(tree, game.now, typed, { trees: TREES });
  game.offer = null;
  if (result.type === 'offer') offer(result.meant);
  else if (result.type === 'hit') await find(result);
  else if (result.costs) miss(result);
  else brushOff(tree, result);
}

/** A guess that costs nothing and wins nothing gets a line in reply. */
function brushOff(tree, result) {
  const word = bold(result.text);
  const { type } = result;
  const line = type === 'affix' ? (result.alone ? T.affix(bold(result.form)) : T.sharesAffix(word, bold(result.form)))
    : type === 'repeat' && result.built ? T.repeatBuilt(word, bold(tree.nodes[result.ids[0]].form))
      : type === 'near' ? T.near(word, tree.word)
        : type === 'foreign' ? T.foreign(word, RULES.fullName(result.lang))
          : type === 'empty' ? T.nothing
            : typeof T[type] === 'function' ? T[type](word) : T[type];
  say(...line, ...(type === 'fits' && result.note ? [` ${result.note}`] : []));
  if (result.ids) view.point(result.ids);
  sound.aside();
  shake();
}

function shake() {
  $('desk').classList.remove('no');
  void $('desk').offsetWidth; // restart its animation
  $('desk').classList.add('no');
}

/** Not quite a word on the tree, but nearly: ask. Pressing the word, or Enter on an empty line, says yes. */
function offer(form) {
  game.offer = form;
  const button = press('', () => { game.offer = null; submit(form); guessed(); }, form);
  button.dir = 'auto';
  say(...T.didYouMean(button));
  sound.aside();
}

/** Not family. The tree shakes, a leaf falls, and another clue opens. */
function miss(result) {
  const { before } = move('!', result.text);
  say(...missLine(result));
  rattle();
  loseLeaf(before);
}

function rattle() {
  view.shiver();
  if (!calm.matches) $('play').animate([0, -9, 8, -6, 4, -2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 480, easing: 'ease-out' });
}

async function loseLeaf(before) {
  const mine = game;
  const { phase, clues } = game.now;
  if (phase === 'last') askLast(); // first, since it moves what's below
  drawClues();
  const clue = clues.length > before.clues.length ? $('clue-list').firstElementChild : null; // the leaf turns into this one
  clue?.classList.add('coming');
  turnTo('clues');
  drawLeaves(true, clue);
  sound.fall();
  if (phase !== 'over') return;
  game.playing = false; // the last chance has been taken already
  await wait(1900); // time to see what became of the guess
  if (game === mine) endRound();
}

/** The player would rather have a clue than a leaf. */
$('trade').addEventListener('click', async () => {
  if (!game?.playing || game.now.phase !== 'play') return;
  sound.wake();
  if (!await settled($('trade')) || $('trade').hidden) return;
  const before = game.now;
  move('?');
  say();
  turnTo('clues');
  $('trade').disabled = true;
  await clip(plant.stalk(before.leaves), RULES.rtl);
  $('trade').disabled = false;
  loseLeaf(before);
  if (!touch || typing()) $('guess').focus({ preventScroll: true });
});

/** A button that was pressed while the light is on its way waits for it, and for the guesses before it. False if the round is over by then. */
async function settled(button) {
  const [mine, i] = [game, game.round];
  comeBack();
  button.disabled = true;
  while (game === mine && mine.now.phase === 'play' && (view.busy || mine.draining || mine.queue.length)) {
    view.speed = HURRY;
    await wait(40);
  }
  button.disabled = false;
  if (game !== mine || mine.round !== i || !mine.playing || mine.now.phase !== 'play') return false;
  view.speed = 1;
  return true;
}

/** End the turn and see the words, whenever the player likes. One press does it: the button is out of the way, up in the top bar. No leaf falls for it. */
$('skip').addEventListener('click', async () => {
  if (!game?.playing || game.now.phase !== 'play') return;
  sound.wake();
  if (!await settled($('skip'))) return;
  move('>');
  endRound();
});

/** Family! The light goes there, and then its place is filled. */
async function find(result) {
  const { tree, before, now } = move('', result.text);
  const made = now.accepted.at(-1);
  if (now.accepted.length === before.accepted.length) return; // can't be, but then nothing is lost
  plant.sway();
  const { id } = bonusFor(tree, made.targets);
  const rank = tierOf(RULES, made.points);
  const old = new Set(view.ids); // what was there already earns nothing on the way, and all that's left is given at the end
  let rest = made.points;
  const earn = (points) => { rest -= points; addPoints(points); };
  say(...(result.typed ? T.corrected(bold(result.typed), bold(result.text)) : []));
  await go(made, {
    branch(ids) {
      for (const edge of ids.filter((one) => !old.has(one))) {
        view.float(edge, `+${BRANCH_POINTS}`, 'branch');
        earn(BRANCH_POINTS);
      }
    },
    word(ids) {
      for (const word of ids.filter((one) => !old.has(one))) {
        view.float(word, `+${WORD_POINTS}`);
        earn(WORD_POINTS);
      }
    },
    arrive() {
      sound.arrive(rank);
      view.float(id, `+${rest}`, 'bonus', rank);
      view.shine(id, rank);
      addPoints(rest);
    },
  });
}

/**
 * Night falls while the light is on its way, so that it can be followed both on the tree and on the map behind it.
 * It ends `after` a moment, unless the next journey has set out by then.
 */
function dusk(on, after = 350) {
  clearTimeout(dusk.timer);
  if (on) document.documentElement.dataset.dusk = '';
  else dusk.timer = setTimeout(() => { delete document.documentElement.dataset.dusk; }, after);
}

/**
 * Send the light to a find, and fill its place once it's there. Meanwhile the box makes way. The branch and the map stay lit for a
 * moment, and only then it's back, with what there is to read, and with whatever the leaves have to say to it.
 */
async function go(made, { branch, word, arrive }, pace = 1) {
  const mine = game;
  const tree = game.trees[game.round];
  const trip = game.now.trips.at(-1);
  dusk(true);
  map.clear();
  stepAside(trip);
  const drawing = view;
  await drawing.travel(trip, along(tree, {
    branch,
    word,
    move: (legs) => map.wave(legs),
    ancestor(id) {
      if (id !== tree.start) sound.ancestor();
    },
    arrive() {
      arrive();
      map.glow(tree.nodes[bonusFor(tree, made.targets).id].lang);
    },
    async stay() {
      const hidden = Boolean(away.trip);
      await savour(hidden ? LINGER : 500);
      if (game !== mine || drawing.dead) return;
      comeBack();
      dusk(false, mine.queue.length ? 350 : hidden ? 0 : LINGER - 500);
      say();
      drawFinds(made.guess);
      drawClues(); // before the card, which is brought into sight: see turnTo()
      showCard(made.guess);
      if (hidden) await savour(350); // it has to be seen again first
      if (game !== mine || drawing.dead) return;
      drawLeaves(true);
      if (made.grew || made.last) sound.grow();
    },
  }), pace);
  if (mine.queue.length || view?.dead) dusk(false);
  const { now } = mine;
  if (now?.full && made === now.accepted.at(-1)) await payLeaves(mine);
  if (game === mine && game.now.phase === 'over') endRound();
}

/** That was the last one: every leaf that's left pays, one after the other, and then there's a moment to look at what they grew on. */
async function payLeaves(mine) {
  const { now, round } = mine;
  say(T.full(now.accepted.length, now.spared));
  const pause = mine.queue.length ? 70 : 190;
  for (let i = 0; i < now.leaves; i++) {
    await wait(i ? pause : 2 * pause);
    if (game !== mine || mine.round !== round || !mine.playing) return; // the round is over by now, and the score is drawn
    plant.pay(i);
    sound.word(5 + i, ['hellenic'], 0.7);
    addPoints(LEAF_POINTS);
  }
  await wait(1800); // the radish is free, or the last owl has hatched
}

// ---- The last chance ----
// Without a leaf left, the player may still choose one of three words. If it's the right one, a leaf grows back and the round goes on.

function askLast() {
  const i = game.round;
  const tree = game.trees[i];
  game.chances[i] ??= lastChance(tree, game.now);
  if (!game.chances[i]) { // nothing is left to choose from
    move('=!');
    endRound();
    return;
  }
  save();
  $('form').hidden = true;
  $('skip').hidden = true;
  $('last').hidden = false;
  $('last-ask').replaceChildren(...T.lastAsk(bold(tree.word)));
  $('last-choices').replaceChildren(...game.chances[i].choices.map((word) => press('', () => takeLast(word), word)));
  $('last-ask').focus({ preventScroll: true });
}

async function takeLast(word) {
  const { right } = game.chances[game.round];
  const tree = game.trees[game.round];
  const { form } = tree.nodes.find((n) => nodeKey(n) === right);
  if (game.now.phase !== 'last') return;
  sound.wake();
  for (const button of $('last-choices').children) {
    button.disabled = true;
    button.classList.toggle('right', button.textContent === form);
  }
  if (word !== form) {
    move('=!', word);
    sound.fall();
    await wait(900);
    endRound();
    return;
  }
  const { now } = move('=', form);
  const made = now.accepted.at(-1);
  if (now.phase !== 'over') askWord();
  $('last').hidden = true;
  await go(made, {
    arrive() {
      sound.arrive(3);
      view.float(bonusFor(tree, made.targets).id, `+${made.points}`, 'bonus', rankOf(tree, made));
      addPoints(made.points);
    },
  }, 0.7);
  if (game?.now === now && now.phase === 'play') say(T.lastRight);
  drain(); // something may have been typed meanwhile
}

// ---- The look back ----
// The rest of the tree shows itself, from the oldest age to the latest. Choosing a word, on the tree or in the list, opens its card and
// lights the way to it until the player lets go of it.

const back = { tree: null, round: null, chips: new Map(), card: -1, chosen: null };

function endRound() {
  game.playing = false;
  save();
  game.shownScore = totalScore();
  drawScore();
  if (game.now.full) sound.finale();
  lookBack(game.round, true);
}

/** `live`: the round has only just ended, and its drawing is still there. */
function lookBack(i, live = false) {
  const tree = game.trees[i];
  if (game.mode !== 'look') keepBest(i);
  const round = replay(tree, game.moves[i]);
  game.now = round;
  game.playing = false;
  Object.assign(back, { tree, round, chosen: null });
  show('summary');
  const open = { translate: (n) => translation(tree, n), say: (n) => pronunciation(tree, n), veil: () => false };
  if (live) Object.assign(view, open);
  else {
    draw(tree, open);
    view.restore(round.trips);
  }
  view.onTap = (id) => (id === null || id === tree.start ? putBack() : choose(id));
  drawMap(tree);

  drawWords();
  $('next').textContent = game.mode === 'look' ? T.backToDays : game.over ? T.back : game.round + 1 < ROUNDS ? T.next : T.last;
  $('panel').scrollTop = 0;
  // The card to begin with: of the word they missed on their last chance, or found last, so that nothing goes by unread.
  // What there is to say about the wrong choice stands on it until they open another one, or this one again.
  const missed = round.chance === false && game.chances[i] ? tree.nodes.find((n) => nodeKey(n) === game.chances[i].right) : null;
  const wrong = missed && tree.decoys.find((d) => d.word === game.moves[i].find((m) => m.startsWith('=!'))?.slice(2));
  const last = missed?.id ?? (live && round.accepted.length ? bonusFor(tree, round.accepted.at(-1).targets).id : tree.start);
  openCard(last);
  if (missed) $('card').classList.add('full');
  if (missed) $('card-text').replaceChildren(...T.lastWrong(bold(missed.form)), ...(wrong ? [bold(wrong.word), '? ', tidy(wrong.told)] : [$('card-text').textContent]));
  view.unveil({ stay: [last], row: (n, finds) => sound.word(n, finds.length ? finds.map((f) => f.family) : [tree.nodes[tree.start].family], finds.length ? 0.6 : 0.25) }, live ? undefined : 1400);
  $('card-word').focus({ preventScroll: true });
}

/** The words with cards, which are the ones that can be asked about, and whatever else the player found, the rarest first. */
function drawWords() {
  const { tree, round } = back;
  const entries = round.accepted.map(({ targets, points, last }) => ({ id: bonusFor(tree, targets).id, ids: targets, points: Math.max(points, pointsFor(tree, targets)), mine: true, last }));
  const listed = new Set(entries.flatMap((e) => e.ids));
  for (const id of answers(tree)) {
    if (listed.has(id)) continue;
    const ids = alike(tree, id); // two words may share a spelling, and one guess would have found both
    ids.forEach((same) => listed.add(same));
    entries.push({ id, ids, points: pointsFor(tree, ids), mine: false });
  }
  entries.sort((a, b) => b.points - a.points);

  back.chips = new Map();
  const more = cousins(tree).filter((id) => !listed.has(id));
  $('tiers').replaceChildren(...[4, 3, 2, 1].flatMap((rank) => {
    const here = entries.filter((e) => tierOf(RULES, e.points) === rank);
    if (!here.length) return [];
    const shelf = el('li', 'tier', el('h3', '', T.tier(rank, 2)), el('ul', '', ...here.map((entry) => el('li', '', chip(entry)))));
    shelf.dataset.rank = rank;
    return [shelf];
  }), ...(more.length ? [el('li', 'tier', el('h3', '', T.cousins), el('ul', '', ...more.map((id) => el('li', '', chip({ id, ids: [id], mine: false })))))] : []));
}

/** One word on its shelf. What it was worth isn't shown: only the total is. */
function chip({ id, ids, mine, last }) {
  const n = back.tree.nodes[id];
  const button = press(mine ? 'mine' : '', () => choose(id), bold(face(n)), ...(last ? [' ', el('span', '', T.lastChance)] : []));
  button.setAttribute('aria-label', T.chip(face(n), mine));
  ids.forEach((same) => back.chips.set(same, button));
  return button;
}

/** A word and what it means, inside a line of text. */
const named = (n, gloss) => `${tidy(face(n))}${gloss ? `, ${quoted(gloss)}` : ''}`;

/** How a word without a card of its own came about, in a few words. During a round, pass `shown`, as for translation(). */
function origin(tree, n, shown = null) {
  const name = (one) => named(one, meaning(tree, one, shown));
  if (n.reconstructed) return T.reconstructed(n.lang);
  if (n.parent < 0) return '';
  const from = tree.nodes[n.parent];
  if (n.id === tree.join?.child) return T.halves(...[from, tree.nodes[tree.join.parent]].map(name));
  return T.origin(n.borrowed ? 'borrowed' : n.built ? 'built' : 'grown', RULES.fullName(from.lang), name(from));
}

function openCard(id) {
  const { tree, round } = back;
  const n = tree.nodes[id];
  back.card = id;
  // An own word says since when it's been there, and another when its language was spoken.
  const own = n.lang === RULES.language;
  const date = dateOf(tree, id);
  const name = T.spoken(RULES.fullName(n.lang), own ? '' : RULES.spoken(n.lang).years);
  $('card-lang').textContent = own ? (date ? T.since(date.text) : name) : face(n) === n.form ? name : n.form.startsWith('*') ? T.notation(name, tidy(n.form)) : T.spelled(name, tidy(n.form));
  $('card-word').textContent = tidy(face(n));
  $('card-gloss').textContent = quoted(n.gloss);
  $('card-text').textContent = n.card ? tidy(n.card) : origin(tree, n);
  $('why').textContent = T.why(tree.word);
  $('why').hidden = id === tree.start;
  $('card-away').textContent = T.distance({ away: n.steps, mine: round.found.has(id) });
  $('card-link').hidden = n.reconstructed;
  $('card-link').href = T.dictionary(n.form, own);

  // Everything that the word once was, the root first.
  const { up, down } = descent(tree, [id]);
  const way = [...up, ...down.flat()].map((to, i) => [to, i ? (RULES.rtl ? '←' : '→') : '']);
  $('trail').replaceChildren(...way.map(([to, arrow]) => {
    const button = Object.assign(press('', () => (to === tree.start ? putBack() : choose(to)), face(tree.nodes[to])), { dir: 'auto', title: RULES.fullName(tree.nodes[to].lang) });
    if (to === id) button.setAttribute('aria-current', 'true');
    return el('li', '', ...(arrow ? [Object.assign(el('i', '', arrow), { ariaHidden: 'true' })] : []), button);
  }));
  $('trail').hidden = way.length < 2;

  for (const button of back.chips.values()) button.classList.toggle('now', button === back.chips.get(id));
  // Restart the card's entrance. On a phone it's short to begin with, so that the words under it can be seen.
  $('card').classList.remove('new', 'full');
  void $('card').offsetWidth;
  $('card').classList.add('new');
}

/** Open a word's card, let the tree step back, and light the way there. */
function choose(id) {
  const { tree } = back;
  let step = 0;
  sound.wake();
  back.chosen = id;
  $('whole').hidden = false;
  openCard(id);
  $('card').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  const mine = ++choose.run;
  if (!calm.matches) dusk(true);
  map.clear();
  view.trace(id, { step: (to) => sound.word(step++ % 10, [tree.nodes[to].family], 0.35), move: (legs) => map.wave(legs) })
    .then(() => { if (mine === choose.run) dusk(false, LINGER); });
  seatButton(id);
}

/** The button back to the tree lies over the lower end of it: put it where it's in nobody's way. */
function seatButton(id) {
  const button = $('whole');
  button.style.translate = '';
  const { left, right, top, bottom, width } = button.getBoundingClientRect();
  const room = $('room').getBoundingClientRect();
  const [least, most] = [room.left + 12 - left, room.right - 12 - right];
  const aside = [0, 0.33, 0.66, 1].flatMap((share) => [most * share, least * share]).slice(1);
  if (width) button.style.translate = `${Math.round(aside[view.vacant(aside.map((x) => ({ left: left + x, right: right + x, top, bottom })), id)])}px`;
}
choose.run = 0; // goes up when another word is chosen, or none

/** The whole tree again, and the puzzle word's own card. */
function putBack() {
  if (back.card !== back.tree.start) openCard(back.tree.start);
  if (back.chosen === null) return;
  back.chosen = null;
  map.clear();
  choose.run++;
  dusk(false, 0);
  $('whole').hidden = true;
  view.untrace();
}

function next() {
  if (game.mode === 'look') {
    pastDays(game.day);
    return;
  }
  if (game.over) { // looking at a tree again from the results
    clear();
    show('results');
    $('words').scrollIntoView({ block: 'center' });
    return;
  }
  game.round++;
  game.over = game.round >= ROUNDS;
  save();
  if (game.over) finish();
  else startRound();
}

// ---- The end ----
// The score, and how it compares: that's what a player wants to know. Everything else is a press away.

async function finish() {
  clear();
  game.playing = false;
  const { day } = game;
  const today = game.mode === 'today';
  show('results');
  scrollTo(0, 0);
  drawResult();
  $('results-day').textContent = today ? T.issue(day) : T.later(day);
  $('results-score').focus({ preventScroll: true });
  $('chart').hidden = true;
  $('retry').hidden = true;
  $('share').textContent = SHEET ? T.send : T.copy;
  $('picture').textContent = SHEET ? T.sendPicture : T.savePicture;
  $('chart-title').textContent = T.chart(today);
  $('tomorrow').textContent = today ? T.tomorrow(firstDay(day + 1, TREES) === day + 1) : T.unranked;
  $('missed').hidden = !nextMissed(allDays());
  game.beat = null;

  sound.finale();
  await compare();
}

/** The score, and what each word brought in. `averages` is what the day's players got for each, on average. */
function drawResult(averages = null) {
  const { trees, moves } = game;
  const score = totalScore();
  $('results-score').replaceChildren(T.number(score), el('small', '', ` ${T.total(score)}`));
  const rounds = trees.map((tree, i) => replay(tree, moves[i]));
  const scores = rounds.map((round) => round.score);
  const against = rematch(game.old, scores);
  $('rematch').hidden = !against;
  if (against) $('rematch').textContent = T.rematch(against);

  $('words').classList.toggle('alone', !averages);
  $('by-word').replaceChildren(...trees.map((tree, i) => {
    const button = Object.assign(press('', () => lookBack(i), bold(tree.word)), { title: T.page.toTree });
    const head = Object.assign(el('th', '', button, el('span', 'marks', ...marks(tree, moves[i]))), { scope: 'row' });
    return el('tr', '', head, el('td', averages && scores[i] > averages[i] ? 'mine ahead' : 'mine', T.number(scores[i])), el('td', 'average', averages ? T.number(averages[i]) : ''));
  }));
}

/** What became of every guess at a word, in order: a mark for each. */
function marks(tree, moves) {
  let n = 0;
  const { accepted } = replay(tree, moves);
  return moves.flatMap((one) => {
    if (one === '?' || one.startsWith('!')) return [el('i', 'lost')];
    if (one === '>' || one.startsWith('=!')) return [];
    const find = accepted[n++];
    if (!find) return [];
    const mark = el('i', find.last ? 'late' : tierOf(RULES, find.points) === GEM ? 'gem' : 'hit');
    return [mark];
  });
}

/** Today's game goes to the scoreboard. One of an earlier day is only held up against that day's scores. */
async function compare() {
  const mine = game;
  const { day, moves } = mine;
  const today = mine.mode === 'today';
  const again = isAgain();
  $('retry').hidden = true;
  if (!today && again) { // a rematch at a time of the player's own choosing: they have only themselves to beat
    for (const line of ['standing', 'ahead']) $(line).textContent = '';
    return;
  }
  $('standing').textContent = '';
  $('ahead').textContent = T.comparing;
  try {
    const res = await (today ? fetch('/api/results', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ lang, day, player: playerId(), moves, again }),
    }) : fetch(`/api/scores?lang=${lang}&day=${day}`));
    if (!res.ok) throw new Error(`status ${res.status}`);
    const reply = await res.json();
    if (!today) reply.crowd = await crowdFor(day) ?? mine.crowd ?? {};
    if (game !== mine) return; // another game has started meanwhile
    // If the other players' answers couldn't be had at the start, the server has scored with them now.
    if (JSON.stringify(reply.crowd) !== JSON.stringify(mine.crowd ?? {})) {
      mine.crowd = reply.crowd;
      applyCrowd(TREES, mine.crowd);
      save();
      mine.trees.forEach((_, i) => keepBest(i));
    }
    drawStanding({ score: totalScore(), ...reply });
  } catch (error) {
    console.warn('Could not compare scores:', error);
    if (game !== mine) return;
    $('ahead').textContent = T.offline;
    $('retry').hidden = false;
  }
}

/**
 * `scores` is a list of [score, number of players], lowest first. It includes this player only if the game is today's.
 * `words` has the players' average for each of the three words.
 */
function drawStanding({ score, scores, words }) {
  const today = game.mode === 'today';
  const again = isAgain();
  const { place, players, share, best, average } = standing(score, scores, today);
  drawResult(players > 1 ? words : null);
  if (players < 2) {
    $('ahead').textContent = today ? T.first(again) : T.nobody;
    return;
  }
  if (today && !again) game.beat = share;
  $('standing').textContent = T.standing({ place, players, today, again });
  $('ahead').textContent = T.ahead({ share, best, average, today });

  // Group the scores into at most 16 bars of a round width.
  const size = [25, 50, 100, 200, 250, 500, 1000].find((s) => best / s < 16) ?? Math.ceil(best / 16);
  const bins = Array(Math.floor(best / size) + 1).fill(0);
  for (const [s, count] of scores) bins[Math.floor(s / size)] += count;
  const tallest = Math.max(...bins);
  const mine = Math.floor(score / size);
  const describe = (i) => T.bar(i * size, (i + 1) * size - 1, bins[i], i === mine, !today);
  const rest = () => { $('bar-note').textContent = describe(mine); };
  $('bars').replaceChildren(...bins.map((count, i) => {
    const bar = el('i', '');
    bar.style.height = count ? `max(4px, ${(count / tallest) * 80}%)` : '0';
    const col = el('div', i === mine ? 'you' : '', bar);
    col.setAttribute('role', 'img');
    col.setAttribute('aria-label', describe(i));
    col.onpointerenter = () => { $('bar-note').textContent = describe(i); };
    col.onpointerleave = rest;
    return col;
  }));
  $('axis').replaceChildren(...[0, bins.length * size].map((n) => el('span', '', T.number(n))));
  rest();
  $('chart').hidden = false;
}

// Phones have a menu of their own for sending things to an app or a person. Computers copy the text, and save the picture.
const SHEET = Boolean(navigator.share) && matchMedia('(pointer: coarse)').matches;

/** The result in a few lines. Every round is a row of leaves: one for each find, a gem, and the ones that fell. */
function shareText() {
  const rounds = game.trees.map((tree, i) => marks(tree, game.moves[i]).map(({ className }) => ({ hit: '🌿', gem: '💎', late: '🌱', lost: '🍂' }[className])).join('') || '🍃');
  const lines = T.share({ day: game.day, score: totalScore(), beat: game.beat || null, rounds }); // nobody wants to boast of beating 0%
  // Whoever opens an English result gets the game in the language of their own browser.
  if (location.protocol === 'https:') lines.push(location.origin + (lang === 'en' ? '' : `/${lang}`));
  return lines.filter(Boolean).join('\n');
}

/** The result as a picture, in a file. */
function shareFile() {
  const score = totalScore();
  const [, beat] = T.share({ day: game.day, score, beat: game.beat || null, rounds: [] });
  const canvas = picture({
    name: T.issue(game.day),
    score: T.number(score),
    unit: T.total(score),
    beat: beat ?? '',
    trees: game.trees.map((tree, i) => ({ tree, round: replay(tree, game.moves[i]) })),
    address: PLAYTEST ? 'cognillion.cognillion.workers.dev' : location.host,
    rtl: Boolean(RULES.rtl),
  });
  return new Promise((done, failed) => {
    canvas.toBlob((blob) => (blob ? done(new File([blob], `cognillion-${game.day}.png`, { type: 'image/png' })) : failed(new Error('No picture'))), 'image/png');
  });
}

/** Say on the button itself how it went, for a moment. */
function reply(button, text) {
  const before = button.dataset.before ??= button.textContent;
  button.textContent = text;
  clearTimeout(button.timer);
  button.timer = setTimeout(() => { button.textContent = before; delete button.dataset.before; }, 2000);
}

// ---- Buttons ----

/**
 * What becomes of the box once a guess is in. On a phone the keyboard goes, so that all of the tree can be seen, and a tap in the box
 * brings it back. It stays where the box still holds something: a single letter, for the rest to follow.
 */
function guessed() {
  if (!touch) $('guess').focus();
  else if (!$('guess').value) $('guess').blur();
}

$('form').addEventListener('submit', (e) => {
  e.preventDefault();
  sound.wake();
  submit($('guess').value.trim() || game.offer || '');
  guessed();
});
$('next').addEventListener('click', next);
$('why').addEventListener('click', () => {
  sound.wake();
  putBack();
  $('panel').scrollTop = 0;
  $('card-word').focus({ preventScroll: true });
});
$('whole').addEventListener('click', putBack);
$('more').addEventListener('click', () => $('card').classList.add('full'));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.dataset.screen === 'summary') putBack();
});
$('start').addEventListener('click', () => {
  sound.wake();
  newGame({ saved: load() });
});
$('missed').addEventListener('click', () => {
  const { day } = nextMissed(allDays());
  sound.wake();
  newGame({ day, saved: recall(BEGUN)[day] });
});
$('retry').addEventListener('click', compare);

/** Open the phone's own menu. False if it couldn't be opened; a player who closes it again has had their way. */
async function send(what) {
  try {
    await navigator.share(what);
    return true;
  } catch (error) {
    return error.name === 'AbortError';
  }
}
$('share').addEventListener('click', async () => {
  const text = shareText();
  if (SHEET && await send({ text })) return;
  try {
    await navigator.clipboard.writeText(text);
    reply($('share'), T.copied);
  } catch {
    reply($('share'), T.notCopied);
  }
});
$('picture').addEventListener('click', async () => {
  try {
    const file = await shareFile();
    const what = { files: [file], text: shareText() };
    if (SHEET && navigator.canShare?.(what) && await send(what)) return;
    const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(file), download: file.name });
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
    reply($('picture'), T.saved);
  } catch (error) {
    console.warn('No picture:', error);
    reply($('picture'), T.notSaved);
  }
});

// ---- Light and dark ----
// The script at the top of index.html has already picked one. The page follows the device until the player chooses.

const night = matchMedia('(prefers-color-scheme: dark)');
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $('theme').setAttribute('aria-pressed', String(theme === 'dark'));
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue('--sky').trim();
}
setTheme(document.documentElement.dataset.theme);
$('theme').addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('cognillion:theme', theme);
  setTheme(theme);
  if (game?.playing && !touch) $('guess').focus();
});
night.addEventListener('change', () => {
  if (!localStorage.getItem('cognillion:theme')) setTheme(night.matches ? 'dark' : 'light');
});

function drawSound() {
  $('sound').title = T.sound(!sound.isMuted());
  $('sound').setAttribute('aria-label', T.page.sound);
  $('sound').setAttribute('aria-pressed', String(!sound.isMuted()));
}
$('sound').addEventListener('click', () => {
  sound.wake();
  sound.setMuted(!sound.isMuted());
  drawSound();
  if (game?.playing && !touch) $('guess').focus();
});

for (const button of $('language').children) {
  button.addEventListener('click', () => { if (button.lang !== wanted) speak(button.lang); });
}

/** Back to the title from anywhere. Today's game is saved, and can be gone on with from there, in either language. */
function goHome(code = lang) {
  if (game?.starting) return;
  if (game) save();
  showing++; // stops a lesson
  clear();
  game = null;
  show('intro');
  scrollTo(0, 0);
  speak(code);
  $('start').focus({ preventScroll: true });
}
$('home').addEventListener('click', () => goHome());
$('other').addEventListener('click', () => goHome(lang === 'en' ? 'he' : 'en'));

/** The example round, for someone who has never played. */
$('how').addEventListener('click', async () => {
  if (game || !LESSON) return;
  sound.wake();
  const mine = ++showing; // stops the title animation
  show('learn');
  const shown = new Set(LESSON.trunk);
  draw(LESSON, { translate: (n) => translation(LESSON, n), say: (n) => n.said, veil: (n) => guessable(LESSON, n) && !shown.has(n.id) });
  if (await teach({ view, tree: LESSON, steps: T.learn, stale: () => mine !== showing })) newGame({ saved: load() });
});

// ---- Past days ----
// Every day that has opened, with the player's best game of its words. The days they missed can be played at any time.
// Words that are still to come aren't mentioned, since they will be ranked one day.

/** `at` is the day to show first. */
function pastDays(at = null) {
  if (game?.starting || !TREES.length) return;
  sound.wake();
  if (game) save();
  showing++; // stops the title animation
  clear();
  game = null;
  show('days');
  drawDays(load()); // it may turn yesterday's game into a missed day
  const here = at && $(`day-${at}`);
  if (here) here.scrollIntoView({ block: 'center' });
  else scrollTo(0, 0);
  (here ? here.querySelector('.act') : $('days-title')).focus({ preventScroll: true });
}

function drawDays(saved) {
  const all = allDays();
  $('played').textContent = T.played(all.flatMap(({ best }) => best).filter(Boolean).length, all.length * ROUNDS, TREES.length);
  $('list').replaceChildren(...all.sort((a, b) => b.today - a.today || b.day - a.day).map((one) => drawDay(one, saved)));
}

/** One day: its number, the words the player knows from it, what they got for them, and what can be done with it. */
function drawDay(one, saved) {
  const { day, today, trees, best, begun } = one;
  const complete = best.every(Boolean);
  const words = el('span', 'day-words', ...trees.flatMap((tree, i) => (best[i]
    ? [Object.assign(press('', () => look(one, i), tree.word), { dir: 'auto', title: T.wordScore(tree.word, best[i].score) })] : [])));
  if (!words.childElementCount) words.append(el('span', 'fine', T.unplayed));
  const what = today ? (saved?.over ? 'result' : saved ? 'goOn' : 'play') : begun ? 'goOn' : complete ? 'again' : 'play';
  const act = press(`act ${what === 'play' || what === 'goOn' ? 'plain' : 'quiet'}`, () => {
    sound.wake();
    newGame(today ? { saved: load() } : { day, saved: recall(BEGUN)[day] });
  }, T.act[what]);
  act.setAttribute('aria-label', `${T.act[what]}, ${T.dayName(day, today)}`);
  const li = el('li', today ? 'today' : '', el('span', 'day-name', T.dayName(day, today)), words,
    el('span', 'day-score', complete ? T.number(best.reduce((n, { score }) => n + score, 0)) : ''), act);
  li.id = `day-${day}`;
  return li;
}

/** Look at a word of an earlier day again, with its whole tree and all the cards. */
async function look(one, i) {
  if (game) return;
  sound.wake();
  game = { starting: true };
  const { day, moves } = one.best[i];
  applyCrowd(TREES, await Promise.race([crowdFor(day), wait(1200)]) ?? null); // the words are worth what they were then
  game = { ...blank(), mode: 'look', day: one.day, trees: [one.trees[i]], moves: [moves], chances: [null], old: [null], round: 1, over: true };
  game.shownScore = totalScore();
  drawScore();
  drawPips();
  lookBack(0);
}
$('all').addEventListener('click', () => pastDays());

// Someone who forgot to switch their keyboard to the language of the game still gets the letters they meant.
let wrongKeys = false;
$('guess').addEventListener('input', (e) => {
  const field = $('guess');
  if (field.value.length < 2) wrongKeys = false; // a new word
  if (e.isComposing) return;
  const meant = (RULES.rtl ? toHebrew : toLatin)(field.value, wrongKeys);
  if (meant === field.value) return;
  wrongKeys = true;
  const at = field.selectionStart; // the letters change one for one, so the cursor can stay
  field.value = meant;
  field.setSelectionRange(at, at);
});

/** A phone with its keyboard up has little height left, on its side hardly any. There the tree makes way for what there is to read, except when the light goes to a find: see style.css. */
const typing = () => document.documentElement.classList.contains('typing');
function fit() {
  const high = window.visualViewport?.height ?? innerHeight;
  document.documentElement.classList.toggle('low', high <= 560);
  const was = typing();
  document.documentElement.classList.toggle('typing', high <= (innerWidth < 600 ? 560 : 300) && document.activeElement === $('guess'));
  if (typing() !== was) turnTo();
}
fit();
for (const event of ['focus', 'blur']) $('guess').addEventListener(event, fit);
// The keyboard stays where it is while they press anything but the way back to the tree, or give up.
$('play').addEventListener('mousedown', (e) => {
  const button = e.target.closest('button');
  if (typing() && button && !['forms', 'skip'].includes(button.id)) e.preventDefault();
});

// Phone keyboards cover the page on iOS; shrink the game to the part still visible.
window.visualViewport?.addEventListener('resize', () => {
  if (visualViewport.scale > 1.01) return; // the player has enlarged the page with two fingers: let them
  fit();
  document.documentElement.style.setProperty('--screen', `${visualViewport.height}px`);
  scrollTo(0, 0);
});

// ---- Title screen ----
// The tree of the game's own name: the light goes from its root down to the word, and stays there.

async function demo() {
  const mine = ++showing;
  const tree = DEMO_TREES[0];
  draw(tree, { translate: (n) => translation(tree, n), say: (n) => pronunciation(tree, n), labels: true, loud: 1.45 });
  const drawing = view;
  await wait(900);
  for (const trip of origins(tree)) {
    if (game || mine !== showing) return;
    await drawing.travel(trip);
  }
}

if (PLAYTEST) {
  const { playtest } = await import('./playtest.js');
  playtest({
    thisDay, allDays, pastDays, goHome, newGame,
    today: localDay,
    language: () => ({ lang, trees: TREES }),
    /** Leave whatever is open, and make it that day. Null is the real one. */
    pretend(day) {
      if (game?.starting) return false;
      if (game) save();
      game = null;
      showing++;
      Object.assign(test, { day, player: day && crypto.randomUUID() });
      if (day) localStorage.removeItem(keep(SAVE));
      return true;
    },
    /** Take these for the words that were played before. */
    fill(played) {
      store(PLAYED, played);
      localStorage.removeItem(keep(BEGUN));
    },
    refresh: () => rarest.clear(),
    now: () => ({ game, view }),
  });
}

// The address has done its work. Without this, a reload would undo the player's own choice.
if (location.search) history.replaceState(null, '', location.pathname);
speak(lang);
