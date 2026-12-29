// Runs the game: the title, three rounds, then the results. During a round the word's family tree is on one side, and on the other the
// panel: a question with three words to choose from and the player's leaves on top of them, and below that the card of the word that was
// right. After the questions comes the bonus, with a box to type in and clues. When the round is over the tree opens up, to be looked at.
// Everything it says comes from the text.js of the language being played, in en/ or he/.

import {
  parse, replay, outcome, isOld, isHard, questionsFor, lineage, journey, origins, answers, alike, pointsFor, tierOf, guessable, veiled, cardOf, meaning, translation, rootRead,
  pronunciation, written, whole, firstDay, localDay, applyCrowd, nodeKey, normalize, ROUNDS, GEM, LEAF_POINTS, REVEAL_POINTS, BRANCH_POINTS, WORD_POINTS, SPEED_POINTS, GRACE, pickPoints,
} from './game.js';
import { judge, noteOn } from './judge.js';
import { dateOf, generations } from './ages.js';
import { TreeView, make, prepareGlint, roomy } from './view.js';
import { Ground } from './ground.js';
import { Gauge } from './gauge.js';
import { Seedling } from './seedling.js';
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
const SEEN = 1050; // how long there's only the torn leaf to look at, before what was wrong is there to read
const READ = 1800; // how long there is to see why the last wrong word is wrong, before the right one shows itself
const GIVES = 750; // how long there's only the root that came out to look at, before the light sets out
const LINGER = 500; // how long there's only the tree to look at once the light has arrived, before the card is there
const touch = matchMedia('(pointer: coarse)').matches; // no keyboard until they ask for it
const HURRY = 2.5; // how much faster everything goes while another guess is waiting its turn

// Playtest extras switch on only when the game runs on this computer (npm run dev), never on the public site.
const PLAYTEST = ['localhost', '127.0.0.1'].includes(location.hostname);
const test = { day: null, player: null }; // playtesting: another day than today, with past days and a player of its own
const thisDay = () => test.day ?? localDay();
// While the game is being tested, the list of days has every day with all its words. Set to false before people play.
const TESTING = true;

let game = null;
let view = null; // the drawing of the tree
let showing = 0; // goes up with each title animation or lesson, so that an older one knows to stop
let plant = null; // what the player's leaves grow on: see seedling.js,
let gauge = null; // and the same small, where it can always be seen: see gauge.js
clippers(make('g', { transform: 'rotate(-28)' }, $('shears')));
const fall = new Fall($('fall'));
let map = null; // the one behind the tree, in the language of the edition
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// ---- The language ----
// Each language has its own words, rules, texts and saved games. Only the one being played is loaded.

let WORDS = []; // every puzzle word in order, as { word }. The trees themselves come a day at a time: see treesOf()
let DEMO = null; // the tree of the title
let LESSON = null; // the tree that "How to play" explains the game with
let T = null; // everything there is to say, from text.js
let RULES = null;
let lang = document.documentElement.lang; // chosen by the script at the top of index.html

const read = (address) => fetch(address).then((r) => { if (!r.ok) throw new Error(`${address}: ${r.status}`); return r.json(); });
/** Something that takes a while, done once for each name. If it goes wrong, it's tried anew the next time. */
function once(kept, name, make) {
  if (!kept.has(name)) kept.set(name, make().catch((error) => { kept.delete(name); throw error; }));
  return kept.get(name);
}

const editions = new Map();
const edition = (code) => once(editions, code, async () => {
  const [{ RULES: rules }, { TEXT: text }, { PLACES: places }, { words, demo, learn }] = await Promise.all([...['rules', 'text', 'places'].map((file) => import(`./${code}/${file}.js`)), read(`data/${code}/index.json`)]);
  return { rules, text, places, words: words.map((word) => ({ word })), demo: parse(demo, rules)[0], lesson: parse(learn, rules)[0] };
});

const shelf = new Map();
/** The three trees of a day. tools/split.mjs makes the files that they are in. */
function treesOf(day) {
  const [code, rules, first] = [lang, RULES, firstDay(day, WORDS)];
  return once(shelf, `${code} ${first}`, async () => {
    const { words, lexicon, plain, whence, firsts } = await read(`data/${code}/${first}.json`);
    for (const word of plain.split(' ')) rules.plain.add(word);
    return parse(words, rules, lexicon).map((tree) => Object.assign(tree, { whence: whence[tree.word], firsts: firsts[tree.word] }));
  });
}

const libraries = new Map();
/** Everything there is to know about a word that somebody types: the lists of words that exist, and all the trees, as text. Nobody has to wait for it until then. */
const library = () => {
  const [code, rules] = [lang, RULES];
  return once(libraries, code, async () => {
    const [{ LISTS }, { WORDS: source, RESERVE = '' }] = await Promise.all(['lists', 'words'].map((file) => import(`./${code}/${file}.js`)));
    Object.assign(rules, LISTS);
    return (source + RESERVE).split(/\n(?=# )/).filter((block) => block.startsWith('# ')).map((block) => ({ block }));
  });
};
const CLOSED = { כ: 'ך', מ: 'ם', נ: 'ן', פ: 'ף', צ: 'ץ' }; // Hebrew letters at the end of a word
/** The trees that this word is on. They're read only now. */
async function treesWith(word) {
  const rules = RULES;
  const blocks = await library();
  const key = normalize(word);
  const forms = [key, ...rules.stems(key)].flatMap((form) => [form, form.replace(/[כמנפצ]$/, (c) => CLOSED[c])]);
  const line = new RegExp(`\\n *~?(?:${forms.join('|')}) *[=|]`, 'i');
  return blocks.filter(({ block }) => line.test(block)).map((one) => one.tree ??= parse(one.block.replace(/\n\? .*/, ''), rules)[0]);
}

let wanted = lang; // the last one asked for, in case another is still on its way

/** Switch the whole page to a language, and start the title screen over in it. */
async function speak(code) {
  wanted = code;
  const { rules, text, words, places, demo: title, lesson } = await edition(code);
  if (game || code !== wanted) return;
  [lang, RULES, T, WORDS, DEMO, LESSON] = [code, rules, text, words, title, lesson];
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
  drawHelp();
  map = new Ground($('world'), rules, places);
  const saved = load();
  $('start').textContent = !saved ? T.start : saved.over ? T.review : T.resume;
  document.body.dataset.ready = '';
  crowdFor(thisDay());
  treesOf(thisDay()).catch(() => {}); // so that they're there when the player is ready
  drawNews();
  (window.requestIdleCallback ?? setTimeout)(() => { sound.prepare(); prepareGlint(); });

  // Words are measured to lay out the tree, so wait for their typefaces.
  const faces = [['500 20px Literata'], ['700 20px Literata'], ['600 13px "Cognillion Sans"'], ['500 20px "Cognillion Rest"', 'ḱ']];
  const ui = rules.rtl ? [['500 20px "Frank Ruhl Libre"', 'אב'], ['600 13px Heebo', 'אב'], ['20px "Noto Naskh Arabic"', 'كح']] : [];
  await Promise.all([...faces, ...ui].map(([font, sample]) => document.fonts.load(font, sample))).catch(() => {});
  if (!game && code === wanted && document.body.dataset.screen === 'intro') demo();
}

/** Where this language's own things are kept. English was first, so its names have no language in them. */
const keep = (name) => `cognillion:${test.day ? 'test:' : ''}${lang === 'en' ? '' : `${lang}:`}${name}`;

function show(screen) {
  document.body.dataset.screen = screen;
  for (const s of SCREENS) $(s).hidden = s !== screen;
  choose.run++;
  const bare = ['results', 'days'].includes(screen); // a page to scroll through, with no tree on it
  for (const id of ['stage', 'room']) $(id).style.display = bare ? 'none' : '';
  $('whole').hidden = true;
  drawHelp();
  if (bare) $('sky').replaceChildren();
}

// ---- The map ----

const langs = (tree, ids) => [...ids].map((id) => tree.nodes[id]).filter((n) => !n.ghost).map((n) => n.lang);

let mapped = null; // the tree whose family is on it: after the round, not always that of the round

/** Warm the places that the whole family comes from: from the start, and without a name on them, so that's no more than a hint. */
function drawMap(tree) {
  mapped = tree;
  map.heat(langs(tree, whole(tree)));
  frame();
  $('world').animate([{ opacity: 0 }, { opacity: 1 }], 900);
}

/** The part of the map to look at lies behind the tree. */
function frame() {
  const tree = mapped;
  if (!tree || !['play', 'summary', ...(roomy.matches ? ['intro'] : [])].includes(document.body.dataset.screen)) return;
  map.look(langs(tree, whole(tree)), $('room').getBoundingClientRect(), 1.05, 1.5);
}
new ResizeObserver(frame).observe($('room'));

/** How rare the word is that somebody found, from 1 to 4. */
const rankOf = (tree, { targets }) => tierOf(RULES, pointsFor(tree, targets));

/** The same for a word on the tree, or 0 if it isn't one of the player's finds. One that was only picked out of three has no rank until the round is over. */
function rankAt(tree, id) {
  const find = game?.now?.accepted.find(({ targets }) => targets.includes(id));
  return find && (find.asked === undefined || !game.playing) ? rankOf(tree, find) : 0;
}

/** A new drawing of a tree, in place of the one before. */
function draw(tree, options = {}) {
  view?.destroy();
  view = new TreeView($('stage'), tree, { room: $('room'), sky: $('sky'), rank: (id) => rankAt(tree, id), ...options });
  $('stage').setAttribute('aria-label', T.treeOf(tree.word));
}

function clear() {
  fall.clear();
  view?.destroy();
  view = null;
  for (const id of ['stage', 'sky']) $(id).replaceChildren();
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

// ---- Hard mode ----
// Nothing to choose from: the player types every word, and there's no clock. It's a setting, and each word is played as it's set when the
// player makes the first move. That is written down as the first of its moves: see replay() in game.js.

const HARD = 'cognillion:hard';
const wantsHard = () => localStorage.getItem(HARD) === '1';
/** How the round stands that is being played. */
const standOf = (i) => replay(game.trees[i], game.moves[i].length || !wantsHard() ? game.moves[i] : ['#']);
/** Was the whole game played that way? Then it's compared with others like it. */
const allHard = () => game.moves.every(isHard);

// ---- Saving ----
// Everything is kept on this device. Closing the page doesn't lose a game or restart it.

const RULES_NOW = 14; // goes up with every change of the scoring rules, so that no game goes on under other rules than it began with
const SAVE = `game:${RULES_NOW}`; // today's game
const BEGUN = `begun:${RULES_NOW}`; // days played later that were left halfway
const CLOCK = 'clock'; // how much of its time the question had when it was left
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
  const { day, round, moves, over, crowd, old, met } = game;
  const state = { day, round, moves, over, crowd, old, met };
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
    const day = firstDay(saved.day, WORDS);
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

const allDays = () => days(thisDay(), WORDS, recall(PLAYED), recall(BEGUN));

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
  const trees = find && await treesOf(day).catch(() => null);
  if (code !== lang) return;
  const tree = trees?.find((t) => t.word === find.word);
  const node = tree?.nodes.find((n) => nodeKey(n) === find.node);
  if (!node) return;
  line.hidden = false;
  const facts = { word: bold(node.form), start: tree.word, place: trees.indexOf(tree), players: find.players, among: find.among };
  const played = best[tree.word];
  if (played) {
    line.replaceChildren(...T.rarest({ ...facts, mine: outcome(tree, played.moves).found.has(node.id) }));
    return;
  }
  // It would be an answer to a word they can still play.
  const button = press('quiet', () => {
    const missed = firstDay(day, WORDS);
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
  let [crowd, trees] = [];
  try {
    [crowd = null, trees] = await Promise.all([saved?.crowd ?? Promise.race([crowdFor(day), wait(600)]), treesOf(day)]);
  } catch (error) {
    console.warn('Could not get the words:', error);
    game = null;
    show('intro');
    $('news').replaceChildren(T.noWords);
    $('news').hidden = false;
    return;
  }
  applyCrowd(trees, crowd);
  const played = recall(PLAYED);
  game = {
    ...blank(),
    mode: day === thisDay() ? 'today' : 'past',
    day,
    trees,
    round: saved?.round ?? 0,
    moves: saved?.moves ?? trees.map(() => []), // what the player did in each round: see replay() in game.js
    crowd,
    // The player's best for each word before this game. One from before there were questions can't be compared.
    old: saved?.old ?? trees.map((t) => (played[t.word] && !isOld(played[t.word].moves) ? played[t.word].score : null)),
    met: saved?.met ?? trees.some((t) => played[t.word]), // Has the player played any of these words before? Then they know some of the answers.
    over: saved?.over ?? false,
  };
  if (game.over) finish();
  else startRound();
}

const blank = () => ({ now: null, queue: [], playing: false, shownScore: 0 });

const totalScore = () => game.trees.reduce((sum, t, i) => sum + outcome(t, game.moves[i]).score, 0);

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
  const now = standOf(game.round); // how the round stands
  Object.assign(game, {
    now,
    queue: [],
    offer: null, // a word the player may have meant
    choosing: false, // whether a tap on one of the three words waits for the light to arrive
    pulling: false, // whether the glove is at it, and nobody knows yet whether the answer was right
    about: null, // the word of the tree that the player is reading about, if it isn't one they found
    reading: false, // whether the last question has been answered, and the next one waits until the player has read the card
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
  $('clue-list').replaceChildren();
  view.onTap = lookUp;
  plant ??= new Seedling($('scene'));
  gauge ??= new Gauge($('leaves'));
  drawLeaves();
  if (moves.length) view.restore(now.trips);
  ask();
  if ((now.phase === 'ask' || now.hard) && now.accepted.length) showCard(now.accepted.at(-1));
  const old = game.old[game.round];
  if (!moves.length) say(...(old !== null ? T.before(old) : now.hard ? T.openingHard(now.places) : T.opening), ...(knowsPress() ? [] : [' ', T.pressAny]));
  if (!moves.length) begin();
  (window.requestIdleCallback ?? setTimeout)(() => library().catch(() => {}), { timeout: 8000 }); // for the bonus
}

// ---- The questions ----

/** Put up the next question, or, once there are no more, the box for the bonus with its first clue. */
function ask() {
  const tree = game.trees[game.round];
  const { phase, question, tried, hard } = game.now;
  const asking = phase === 'ask';
  Object.assign(game, { reading: false, about: null });
  clock.spent = spentBefore();
  drawClock();
  $('play').dataset.step = asking ? 'ask' : 'bonus';
  won();
  $('ask').textContent = asking ? T.ask : hard ? T.askHard : T.askBonus;
  $('tray').hidden = !asking;
  $('picks').hidden = false;
  $('on').hidden = true;
  $('form').hidden = asking;
  $('skip').hidden = asking;
  if (asking) {
    $('picks').replaceChildren(...questionsFor(tree)[question].choices.map((word) => {
      const button = press('', () => pick(word), word);
      button.dir = 'auto';
      button.disabled = tried.includes(word);
      return button;
    }));
  }
  say(...(asking ? [] : hard ? T.hardRule : T.bonus));
  putUp();
  perform(idle()); // the seedling has the place where there's nothing to read yet
  drawClues();
  turnTo('clues');
  // On a phone the keyboard would hide the tree. It comes up when they want it.
  if (asking) $('task').focus({ preventScroll: true });
  else if (!touch) $('guess').focus({ preventScroll: true });
  if (asking && !wrongLeft().length) giveAway(); // the game was left just then
}

/** Is there nothing to read yet? In the bonus there's a clue from the start. */
const idle = () => game.now.phase === 'ask' || Boolean(game.now.hard && !game.now.accepted.length && !game.now.clues.length);

/** The player has chosen one of the three. */
async function pick(word) {
  const open = () => game?.playing && game.now.phase === 'ask' && !game.reading && !game.pulling;
  if (!open()) return;
  sound.wake();
  if (game.choosing) return; // one tap is waiting already, and it's the first that counts
  const mine = game;
  mine.choosing = true;
  const ready = await settled($('picks'));
  mine.choosing = false;
  if (!ready || !open()) return;
  const tree = game.trees[game.round];
  const { form } = questionsFor(tree)[game.now.question];
  const button = [...$('picks').children].find((one) => one.textContent === word);
  if (!button || button.disabled) return;
  say();
  button.classList.add('chosen');
  const told = await suspense();
  button.classList.remove('chosen');
  if (!told) return;
  if (word !== form) {
    const { before } = move('=!', word);
    button.disabled = true;
    rattle();
    loseLeaf(before);
    drawClock();
    const over = !wrongLeft().length;
    if (over) game.pulling = true; // there's nothing left to choose
    if (!calm.matches) await wait(SEEN);
    if (game !== mine || mine.now.phase !== 'ask' || mine.now.tried.at(-1) !== word || (mine.pulling && !over)) return; // they're on to the next one
    perform(false);
    putUp(noteOnMiss(word));
    turnTo('notes');
    if (over) giveAway(READ);
    return;
  }
  putUp();
  await right(button, form);
}

/** Only the right word is left, so there's nothing to ask: it shows itself, for what it's worth by then. What was wrong with the last one can be read until the light is there. */
async function giveAway(moment = 0) {
  const mine = game;
  const { round } = mine;
  const { form } = questionsFor(mine.trees[round])[mine.now.question];
  const button = [...$('picks').children].find((one) => one.textContent === form);
  mine.pulling = true; // it can't be pressed any more
  button.inert = true;
  await wait(moment);
  if (game !== mine || mine.round !== round || !mine.playing) return;
  await right(button, form);
}

/** The right one of the three: the root gives, and the light sets out. */
async function right(button, form) {
  const { now } = move('=', game.now.tried.length ? form : `${form}@${Math.floor(clock.spent)}`);
  const made = now.accepted.at(-1);
  game.reading = true;
  drawClock();
  button.classList.add('right');
  for (const one of $('picks').children) one.disabled = true;
  drawLeaves(true); // the root gives
  sound.pop();
  await go(made, {
    arrive() {
      sound.arrive(2);
      view.float(made.id, `+${made.points}`, 'bonus');
      addPoints(made.points);
    },
  });
}

// ---- The clock ----
// A quick answer earns more: see pickPoints() in game.js. What the right one is worth stands beside the word, and goes down with the seconds
// to what a slow answer earns. There it stops, and nothing is lost. After a wrong answer there's no hurry any more. The clock stands still
// while the page is out of sight, while the light or the glove is at work, and while the player is reading about a word of the tree.

const clock = { spent: 0, last: 0 }; // seconds

/** The wrong words that nobody has chosen yet. */
const wrongLeft = () => questionsFor(game.trees[game.round])[game.now.question].wrong.filter((word) => !game.now.tried.includes(word));
const timed = () => Boolean(game?.playing && game.now.phase === 'ask' && !game.reading && !game.now.tried.length);

/** Which question it is. Its time is kept on the device, so that leaving and coming back doesn't start it again. */
const question = () => `${game.day} ${game.round} ${game.moves[game.round].length}`;
function spentBefore() {
  const { of, spent } = recall(CLOCK);
  return timed() && of === question() ? spent : 0;
}

function drawClock() {
  const on = timed();
  $('clock').hidden = !on;
  if (!on) return;
  const worth = pickPoints(0, Math.floor(clock.spent));
  const extra = (worth - pickPoints(0)) / SPEED_POINTS;
  $('clock').lastChild.textContent = `+${T.number(worth)}`;
  $('clock').setAttribute('aria-label', T.worth(worth));
  $('clock').querySelector('.time').style.strokeDashoffset = 1 - extra;
  $('clock').classList.toggle('late', extra <= 0.4);
  $('clock').classList.toggle('spent', !extra);
  $('clock').classList.toggle('still', game.about !== null);
}

setInterval(() => {
  const now = performance.now();
  const passed = Math.min(1, (now - clock.last) / 1000); // a computer that was asleep hasn't been thinking
  clock.last = now;
  if (document.hidden || document.body.dataset.screen !== 'play' || !timed() || !view || view.busy || game.pulling || game.choosing || game.about !== null || $('settings').open) return;
  if (clock.spent >= GRACE + SPEED_POINTS) return;
  const before = Math.floor(clock.spent);
  clock.spent += passed;
  if (Math.floor(clock.spent) === before) return;
  drawClock();
  store(CLOCK, { of: question(), spent: clock.spent });
}, 200);

/** The glove pulls, and until it's over nothing on the page tells whether the answer was right. False if the round has moved on by then. */
async function suspense() {
  const mine = game;
  const { round } = mine;
  mine.pulling = true;
  if (mine.about !== null) {
    putAway();
    drawClock();
  }
  perform(true);
  await plant.tug();
  mine.pulling = false;
  return game === mine && mine.round === round && mine.playing;
}

/** Where the three words were is now the way on. */
function wayOn() {
  $('picks').hidden = true;
  $('on').hidden = false;
  $('on').textContent = game.now.phase === 'ask' ? T.onward : T.toBonus;
  if (!touch) $('on').focus({ preventScroll: true });
}
$('on').addEventListener('click', () => {
  if (!game?.playing || !game.reading) return;
  sound.wake();
  ask();
});
// On a computer the three words can be chosen by their number too.
document.addEventListener('keydown', (e) => {
  if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || document.body.dataset.screen !== 'play' || !game?.playing || game.reading || game.now.phase !== 'ask' || $('settings').open) return;
  $('picks').children[['1', '2', '3'].indexOf(e.key)]?.click();
});

// ---- The panel ----

/** One line above the input that comes and goes: what doesn't count, and what the player typed. */
function say(...parts) {
  $('status').replaceChildren(el('span', '', ...parts));
}

/**
 * The leaves the player has left. One that goes turns into the clue that it paid for, `clue`, and lands there. The others fall
 * across the page, past the tree.
 */
function drawLeaves(moving = false, clue = null, leaves = game.now.leaves) {
  const { places, accepted, hard, bonus, full } = game.now;
  const answered = accepted.filter(({ asked }) => hard || asked !== undefined).map(() => false);
  const room = $('room').getBoundingClientRect();
  const panel = $('play').getBoundingClientRect();
  const beside = panel.top < room.bottom - 1; // or else the panel is below the tree, and the leaf starts from down there
  const large = plant.set({ leaves, places, gems: answered, won: Boolean(bonus || full) }, moving);
  const acting = $('feed').classList.contains('acting');
  if (acting) gauge.from = plant.spot();
  const small = gauge.set({ leaves, places, gems: answered }, moving);
  const lost = acting ? large : small;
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

const PRESSED = 'cognillion:pressed'; // on this device, somebody has pressed a word of a tree
const knowsPress = () => Boolean(localStorage.getItem(PRESSED));

/** A word on the tree has been pressed, or, with null, the place beside them all. Any word that can be read has a card, at any time. */
function lookUp(id) {
  if (!game?.playing || game.pulling || game.choosing || view.busy) return;
  const { accepted, shown } = game.now;
  const tree = game.trees[game.round];
  const find = accepted.find((one) => one.targets.includes(id) || one.id === id);
  if (id !== null) localStorage.setItem(PRESSED, '1');
  if (find) {
    game.about = null;
    readAbout(find);
  } else if (id !== null && id !== game.about && (id === tree.start || shown.has(id))) {
    game.about = id;
    if (game.now.phase === 'ask') say(); // it has said by now what it had to
    perform(false);
    putUp(noteOnWord(tree, id), id);
    turnTo('notes');
    view.point([id]);
  } else if (game.about !== null) putAway();
  drawClock();
}

/** Enough read about a word that was only looked up: what was there before comes back. */
function putAway() {
  game.about = null;
  if (game.reading || (game.now.hard && game.now.accepted.length)) {
    showCard(game.now.accepted.at(-1));
    return;
  }
  putUp();
  perform(idle());
}

/** The player wants to read about a find again, and to see where it is. */
function readAbout(find) {
  showCard(find);
  view.point(find.targets);
}

/** Give the place under the three words to the seedling, or back to what there is to read. */
function perform(on) {
  const feed = $('feed');
  const room = feed.clientHeight >= 72; // with a keyboard up there may be none
  if (on) feed.scrollTop = 0;
  feed.classList.toggle('acting', on && room);
}

/** What there is to read in a round: one card, or nothing. The word that it's about, `id`, is marked on the tree. */
function putUp(note = null, id = null) {
  $('reply').replaceChildren(...(note ? [note] : []));
  view.mark(id);
}

/** Put up the card of a find, in place of what's there. */
function showCard(find) {
  const note = noteOnFind(game.trees[game.round], find);
  note.classList.add('new');
  note.classList.toggle('open', Boolean(note.querySelector('.gap')));
  perform(false);
  putUp(note, find.id);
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
  $('guess').placeholder = words.length ? `${words.join(', ')}…` : T.page.example;
}

/**
 * The clues that are open and not solved yet, the newest first. What the root is about stands above them only as long as the
 * drawing keeps the root's meaning back, since it would give an answer away. Without that line, a clue names the root itself.
 */
function drawClues() {
  const { clues, found, given, leaves, more, shown, phase, hard } = game.now;
  const tree = game.trees[game.round];
  const bonus = !game.reading && phase !== 'ask'; // before that there are none
  const lead = !bonus || (hard && !clues.length) || rootRead(tree, shown) ? '' : tidy(tree.lead);
  $('root').textContent = lead;
  $('root').hidden = !lead;
  const open = bonus ? clues.filter(({ id }) => !found.has(id) && !given.has(id)) : [];
  const had = bonus ? [...new Set([...given].filter(([id]) => !found.has(id)).map(([, word]) => word))] : []; // uncovered on a card
  $('clues').firstElementChild.textContent = hard ? T.clues : T.page.clues;
  $('clues').hidden = !lead && !open.length && !had.length;
  const there = new Map([...$('clue-list').children].map((li) => [li.dataset.word, li]));
  $('clue-list').replaceChildren(...open.map((clue) => {
    const name = clue.letters ? `${clue.word}…` : clue.word;
    const li = there.get(name) ?? el('li', '', leafMark(), el('p'));
    li.lastChild.textContent = clue.letters ? T.letters(clue.letters) : tidy(clue.text ? (lead ? clue.text : T.ofRoot(clue.text)) : T.look(clue.gloss));
    li.dataset.word = name;
    return li;
  }).reverse(), ...had.map((word) => el('li', 'given', leafMark(), el('p', '', ...T.given(press('', () => fillIn(word), tidy(word)))))));
  $('trade').hidden = !bonus || !more || leaves < 2;
  drawForms();
}

/** A word that was uncovered goes into the box when it's pressed. Sending it is up to the player. */
function fillIn(word) {
  if (!game?.playing || game.now.phase !== 'play') return;
  $('guess').value = word;
  if (!touch) $('guess').focus({ preventScroll: true });
}

/** The leaf in front of a clue. It lies as one that has fallen there does: see fall.js. */
function leafMark() {
  const svg = make('svg', { viewBox: '-12 -12 24 24', 'aria-hidden': 'true' });
  make('path', { d: LEAF, transform: `rotate(${LIES}) translate(-9.5 0)` }, svg);
  return svg;
}

/**
 * The card of a word that nobody has to find: what it is, what it meant, and how it came about. As long as something of its story would
 * give an answer away, the rest of it waits until the round is over.
 */
function noteOnWord(tree, id) {
  const { now } = game;
  const n = tree.nodes[id];
  const own = n.lang === RULES.language;
  const says = meaning(tree, n, now.shown);
  const pieces = n.card ? cardOf(tree, now, id) : [];
  const open = rootRead(tree, now.shown) && says === n.gloss && pieces.every((piece) => typeof piece === 'string');
  const name = T.spoken(RULES.fullName(n.lang), own ? '' : RULES.spoken(n.lang).years);
  const plain = pronunciation(tree, n, now.shown) === n.said; // or else how it's written would tell
  const note = el('article', 'note old', el('h3', '', bold(face(n, tree)), ...(says && !own ? [el('span', 'means', quoted(says))] : [])),
    el('p', 'whose', own || !plain || face(n, tree) === n.form ? name : n.form.startsWith('*') ? T.notation(name, tidy(n.form)) : T.spelled(name, tidy(n.form))));
  const text = open && n.card ? tidy(n.card) : origin(tree, n, now.shown);
  if (text) note.append(filling((p) => p.replaceChildren(text)));
  const first = own ? firstUse(tree, id, now.shown) : [];
  if (first.length) note.append(el('p', 'facts', ...first));
  note.append(route(tree, id, now.shown));
  if (!open && n.card) note.append(el('p', 'aside', T.restLater));
  return note;
}

function noteOnFind(tree, made) {
  const { guess, targets, id, asked } = made;
  const n = tree.nodes[id];
  const rank = asked === undefined ? rankOf(tree, made) : 0; // one that was picked out of three doesn't say how rare a thing they know
  const same = normalize(n.form) === normalize(guess);
  const note = el('article', 'note find',
    // Another form of the word on the tree stands beside it: the one that was typed comes first, as it does there.
    el('h3', '', el('i', '', '✓'), ...(same ? [bold(n.form)] : [bold(guess), el('span', 'form', `/ ${n.form}`)]), ...(rank ? [el('span', 'rank', T.tier(rank))] : [])));
  note.dataset.rank = rank;
  if (n.card) note.append(cardText(tree, n, made));
  else if (origin(tree, n)) note.append(filling((p) => p.replaceChildren(origin(tree, n, game.now.shown))));
  const first = firstUse(tree, id, game.now.shown);
  if (first.length) note.append(el('p', 'facts', ...first));
  note.append(route(tree, id, game.now.shown));
  // A word made of two: say so when the first of its halves turns up.
  if (tree.join && journey(tree, targets).up.includes(tree.trunks[n.side].at(-1)) && !tree.trunks[1 - n.side].slice(tree.trunk.indexOf(tree.join.child) + 1).some((up) => game.now.found.has(up))) note.append(el('p', 'aside', T.half(tree.word)));
  return note;
}

/**
 * Since when a word has been known, and an old book that has it, with a few words from there. `shown` is for a round, when nothing is
 * quoted that would give away a word still to be found.
 */
function firstUse(tree, id, shown = null) {
  const n = tree.nodes[id];
  const date = dateOf(tree, id);
  const [where = '', quote = ''] = tree.firsts?.[n.form] ?? [];
  const may = quote && !(shown && veiled(tree, shown, quote, id).includes(null));
  return T.firstUse({ since: date ? T.since(date.text) : '', where, quote: may ? el('q', '', quote) : null });
}

/**
 * The way a word came, from the root down, with the name of each language that it went through. `shown` is for a round, when what the
 * player still has to find is left out. `link` makes something of every word that can be pressed.
 */
function route(tree, id, shown = null, link = (n) => bold(face(n, tree))) {
  const way = lineage(tree, id).reverse().map((to) => tree.nodes[to]).filter((n) => !n.ghost && (!shown || (n.id !== id && shown.has(n.id))));
  return el('ol', 'route', ...way.map((n, i) => el('li', '',
    ...(i ? [Object.assign(el('i', '', RULES.rtl ? '←' : '→'), { ariaHidden: 'true' })] : []),
    ...(n.lang === way[i - 1]?.lang ? [] : [el('span', '', RULES.shortName(n.lang)), ' ']), link(n))));
}

/** The card of a wrong answer: where that word comes from instead. */
function noteOnMiss(word) {
  const tree = game.trees[game.round];
  const why = whyNot({ note: noteOn(tree, word), from: tree.whence?.[word] });
  return el('article', 'note miss new', el('h3', '', el('i', '', '✗'), bold(word), el('span', '', T.notKin)), ...(why ? [el('p', 'text', why)] : []));
}

/** Why a word isn't family, if that can be said: what the word list says about it, or where it comes from. */
function whyNot({ note, from }) {
  if (note) return tidy(note);
  if (!from) return '';
  const gloss = meaning(game.trees[game.round], from, game.now.shown);
  return T.elsewhere({ form: tidy(face(from)), language: RULES.fullName(from.lang), gloss: from.lang === 'שורש שמי' ? tidy(gloss) : quoted(gloss) });
}

/**
 * What a card says while the round is on. It's written when the card is put up, with whatever has turned up by then. A word that is still
 * to be found is kept back. It's a clue that can be pressed, and says what that costs, unless one of the next questions is about it. In hard
 * mode it's only a gap.
 */
const cardText = (tree, n, find) => filling((p) => p.replaceChildren(...cardOf(tree, game.now, n.id).map((piece) => {
  if (typeof piece === 'string') return tidy(piece);
  if (piece.given) return el('mark', '', tidy(piece.text));
  if (game.now.phase === 'over') return tidy(piece.text); // nothing is kept back any more
  if (piece.soon || game.now.hard) return Object.assign(el('span', 'gap'), { textContent: piece.soon ? T.soon : '?' });
  const price = el('b', '', ...cost(REVEAL_POINTS));
  const button = press('gap', () => uncover(button, piece.word, find), T.page.trade, ' ', price);
  button.ariaLabel = T.uncover(REVEAL_POINTS);
  return button;
})));

/** "−20 points", with the minus in front of the number in Hebrew too. */
const cost = (points) => [Object.assign(el('span', '', `−${T.number(points)}`), { dir: 'ltr' }), ' ', T.page.unit];

/** What was paid: it sinks and fades under the word that it bought, the way that points rise from the tree, and the score ducks. */
function sink(points, { left, right, top, bottom }) {
  const label = el('p', 'paid', ...cost(points));
  label.ariaHidden = 'true'; // the button has said it
  document.body.append(label);
  const half = label.offsetWidth / 2 + 8;
  const high = label.offsetHeight;
  const below = bottom + 3 + high + 8 <= innerHeight; // at the bottom of a phone there's only room above the word
  Object.assign(label.style, { left: `${Math.min(Math.max((left + right) / 2, half), innerWidth - half)}px`, top: `${below ? bottom + 3 : top - high - 11}px` });
  const at = (y, scale = 1) => (calm.matches ? 'translate(-50%, 0)' : `translate(-50%, ${y}px) scale(${scale})`);
  label.animate(
    [{ opacity: 0, transform: at(-14, 1.25) }, { opacity: 1, transform: at(0), offset: 0.16 }, { opacity: 1, transform: at(8), offset: 0.6 }, { opacity: 0, transform: at(34, 0.9) }],
    { duration: 1700, easing: 'ease-in-out', fill: 'both' },
  ).finished.then(() => label.remove(), () => label.remove());
  const red = getComputedStyle(label).backgroundColor;
  const down = calm.matches ? 'none' : 'translateY(5px)';
  $('score').animate([{ color: red, transform: 'none' }, { color: red, transform: down, offset: 0.2 }, { color: red, transform: 'none', offset: 0.5 }, {}], { duration: 1300, easing: 'ease-out' });
}

/** The player pays to see a word that the card keeps back. They can use it in the bonus, though it isn't tripled there. */
async function uncover(button, word, find) {
  if (!game?.playing || game.now.phase === 'over') return;
  sound.wake();
  if (!await settled(button) || !button.isConnected) return;
  const { before, now } = move('?', word);
  if (now.given.size === before.given.size) return;
  const paid = before.points - now.points; // less than the price if they hadn't that much
  addPoints(-paid);
  sound.pay();
  const tree = game.trees[game.round];
  const text = cardText(tree, tree.nodes[find.id], find);
  const note = button.closest('.note');
  const places = (p) => [...p.querySelectorAll('.gap, mark')];
  const at = places(button.closest('.text')).indexOf(button);
  button.closest('.text').replaceWith(text);
  note.classList.toggle('open', Boolean(note.querySelector('.gap')));
  drawClues();
  say(...T.uncovered(bold([...now.given.values()].at(-1))));
  if (paid) sink(paid, (places(text)[at] ?? text).getBoundingClientRect()); // now that everything has its place
  if (game.reading) $('on').focus({ preventScroll: true });
}

/** A paragraph of a card, written by `write`. */
function filling(write) {
  const p = el('p', 'text');
  write(p);
  return p;
}

/** A wrong guess, in the line above the input, and why it isn't family if that can be said. It doesn't stay. */
function missLine({ text, type, note, from }) {
  const why = whyNot({ note: type === 'decoy' ? note : '', from });
  return [el('i', 'no', '✗'), ' ', bold(text), `: ${T.notKin}.`, ...(why ? [' ', el('small', '', why)] : [])];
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
  };
}

/** Before anyone guesses, the light goes from the root down to the puzzle word: the same start for every player. */
async function begin() {
  const tree = game.trees[game.round];
  const drawing = view;
  for (const trip of origins(tree)) await drawing.travel(trip, along(tree), OPENING);
  if (view === drawing && !knowsPress()) drawing.invitePress([tree.trunk.at(-1), tree.trunk.at(-2)].filter((id) => id !== undefined), () => view !== drawing || view.busy || game?.pulling || knowsPress());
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
  if (before.hard && !moves.length) moves.push('#');
  moves.push(sign + text.replace(/^[^\p{L}\p{M}\p{Nd}]+|[^\p{L}\p{M}\p{Nd}]+$/gu, ''));
  game.now = replay(tree, moves);
  save();
  return { tree, before, now: game.now };
}

async function answer(typed) {
  const tree = game.trees[game.round];
  const mine = game;
  const trees = await treesWith(typed).catch(() => []); // without a connection it's judged by what is there
  if (game !== mine || game.now.phase !== 'play') return;
  const result = judge(tree, game.now, typed, { trees });
  game.offer = null;
  const hit = result.type === 'hit';
  if (hit || (result.costs && result.type !== 'offer')) {
    say(bold(typed.trim()));
    if (!await suspense()) return;
  }
  if (result.type === 'offer') offer(result.meant);
  else if (hit) await find(result);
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

/** Not family. The tree shakes, a leaf falls, and it turns into another clue. */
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

/** The glove pulls a leaf off, unless the clippers have `cut` it already. */
async function loseLeaf(before, cut = false) {
  const mine = game;
  const { round } = mine;
  const { phase, clues, leaves } = game.now;
  drawClues();
  const clue = phase !== 'ask' && clues.length > before.clues.length ? $('clue-list').firstElementChild : null; // the leaf turns into this one
  clue?.classList.add('coming');
  if (phase !== 'ask') turnTo('clues');
  if (!cut) await plant.slip(leaves);
  if (game !== mine || mine.round !== round || !mine.playing) return;
  drawLeaves(true, clue, leaves);
  if (phase !== 'ask') setTimeout(() => { if (game === mine && !mine.pulling) perform(idle()); }, clue ? 0 : 700); // back to the clues
  sound.fall();
  if (phase !== 'over') return;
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
  await clip(gauge.stalk(before.leaves), RULES.rtl);
  $('trade').disabled = false;
  loseLeaf(before, true);
  if (!touch || typing()) $('guess').focus({ preventScroll: true });
});

/** A button that was pressed while the glove pulls or the light is on its way waits for that, and for the guesses before it. False if the round has moved on by then. */
async function settled(button) {
  const [mine, i, { phase }] = [game, game.round, game.now];
  button.inert = true;
  while (game === mine && mine.now.phase === phase && (view.busy || mine.pulling || mine.draining || mine.queue.length)) {
    view.speed = HURRY;
    await wait(40);
  }
  button.inert = false;
  if (game !== mine || mine.round !== i || !mine.playing || mine.now.phase !== phase) return false;
  view.speed = 1;
  return true;
}

/** Enough: the words show themselves, whenever the player likes. The leaves that are left still pay. */
$('skip').addEventListener('click', async () => {
  if (!game?.playing || game.now.phase !== 'play') return;
  sound.wake();
  if (!await settled($('skip'))) return;
  const mine = game;
  move('>');
  $('guess').blur();
  await payLeaves(mine, 700);
  if (game === mine) endRound();
});

/** There's nothing left to type: the word that did it stands in the box, and the buttons are gone. */
function won(word = null) {
  $('play').classList.toggle('won', word !== null);
  $('guess').readOnly = word !== null;
  $('guess').value = word ?? '';
  if (word !== null) $('guess').blur();
}

/** Family! The light goes there, and then its place is filled. */
async function find(result) {
  const { tree, before, now } = move('', result.text);
  const made = now.accepted.at(-1);
  if (now.accepted.length === before.accepted.length) return; // can't be, but then nothing is lost
  if (now.hard) { // one more of the roots comes out
    drawLeaves(true);
    sound.pop();
  } else {
    plant.spare();
    sound.pop();
    gauge.dance();
  }
  if (now.phase === 'over') won(made.guess);
  const { id } = made;
  const rank = rankOf(tree, made);
  const shine = now.hard ? rank : GEM; // the bonus always shines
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
      sound.arrive(Math.max(3, rank));
      view.float(id, `+${rest}`, 'bonus', shine);
      view.shine(id, shine);
      addPoints(rest);
    },
  });
}

/**
 * Send the light to a find, and fill its place once it's there. The branch stays lit for a moment, and only then there's something to
 * read, with whatever the leaves have to say to it.
 */
async function go(made, { branch, word, arrive }, pace = 1) {
  const mine = game;
  const tree = game.trees[game.round];
  const trip = game.now.trips.at(-1);
  const drawing = view;
  mine.pulling = true;
  if (!calm.matches) await wait(GIVES);
  mine.pulling = false;
  if (game !== mine || drawing.dead) return;
  await drawing.travel(trip, along(tree, {
    branch,
    word,
    ancestor(id) {
      if (id !== tree.start) sound.ancestor();
    },
    arrive,
    async stay() {
      if (!mine.queue.length) await wait(LINGER);
      if (game !== mine || drawing.dead) return;
      if (!game.now.hard) say(); // or else it says how the word was spelled
      drawClues(); // before the card, which is brought into sight: see turnTo()
      if (game.reading) wayOn();
      showCard(made);
    },
  }), pace);
  const { now } = mine;
  if (now?.phase !== 'over' || made !== now.accepted.at(-1)) return;
  await payLeaves(mine);
  if (game === mine) endRound();
}

/** The end of the round: every leaf that's left pays, one after the other, and then there's a moment to look at what they grew on. */
async function payLeaves(mine, moment = 1800) {
  const { now, round } = mine;
  if (!now.spared) return;
  say(T.paid(now.spared));
  const pause = 190;
  for (let i = 0; i < now.leaves; i++) {
    await wait(i ? pause : 2 * pause);
    if (game !== mine || mine.round !== round || !mine.playing) return; // the round is over by now, and the score is drawn
    gauge.pay(i);
    sound.word(5 + i, ['hellenic'], 0.7);
    addPoints(LEAF_POINTS);
  }
  await wait(moment);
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
  if (game.now.bonus || game.now.full) sound.finale();
  lookBack(game.round, true);
}

/** `live`: the round has only just ended, and its drawing is still there. */
function lookBack(i, live = false) {
  const tree = game.trees[i];
  if (game.mode !== 'look') keepBest(i);
  const round = outcome(tree, game.moves[i]);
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
  // The card to begin with: of the word that they were after in the bonus and didn't get, or that they found last.
  const sought = live && !round.bonus && !round.full ? round.clues.findLast(({ id }) => !round.found.has(id)) : null;
  const last = sought?.id ?? (live && round.accepted.length ? round.accepted.at(-1).id : tree.start);
  openCard(last);
  $('card-note').textContent = T.sought;
  $('card-note').hidden = !sought;
  view.unveil({ stay: [last], row: (n, finds) => sound.word(n, finds.length ? finds.map((f) => f.family) : [tree.nodes[tree.start].family], finds.length ? 0.6 : 0.25) }, live ? undefined : 1400);
  $('card-word').focus({ preventScroll: true });
}

/** The words with cards, which are the ones that can be asked about, and whatever else the player found, the rarest first. */
function drawWords() {
  const { tree, round } = back;
  const entries = round.accepted.map(({ id, targets }) => ({ id, ids: targets, points: pointsFor(tree, targets), mine: true }));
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
function chip({ id, ids, mine }) {
  const n = back.tree.nodes[id];
  const button = press(mine ? 'mine' : '', () => choose(id), bold(face(n)));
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
  view.mark(id);
  const own = n.lang === RULES.language;
  const name = T.spoken(RULES.fullName(n.lang), own ? '' : RULES.spoken(n.lang).years);
  $('card-lang').textContent = own ? name : face(n) === n.form ? name : n.form.startsWith('*') ? T.notation(name, tidy(n.form)) : T.spelled(name, tidy(n.form));
  $('card-word').textContent = tidy(face(n));
  $('card-gloss').textContent = quoted(n.gloss);
  $('card-text').textContent = n.card ? tidy(n.card) : origin(tree, n);
  const first = own ? firstUse(tree, id) : [];
  $('card-first').replaceChildren(...first);
  $('card-first').hidden = !first.length;
  $('why').textContent = T.why(tree.word);
  $('why').hidden = id === tree.start;
  $('card-away').textContent = T.distance({ away: n.steps, mine: round.found.has(id) });
  $('card-link').hidden = n.reconstructed;
  $('card-link').href = T.dictionary(n.form, own);

  // Everything that the word once was, the root first, and in which language.
  const way = route(tree, id, null, (to) => {
    const button = Object.assign(press('', () => (to.id === tree.start ? putBack() : choose(to.id)), face(to)), { dir: 'auto' });
    if (to.id === id) button.setAttribute('aria-current', 'true');
    return button;
  });
  $('trail').replaceChildren(...way.children);
  $('trail').hidden = $('trail').childElementCount < 2;
  $('card-note').hidden = true;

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
  choose.run++;
  view.trace(id, { step: (to) => sound.word(step++ % 10, [tree.nodes[to].family], 0.35) });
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
  choose.run++;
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
  $('results-day').textContent = today ? T.issue(day, allHard()) : T.later(day, allHard());
  $('results-score').focus({ preventScroll: true });
  $('chart').hidden = true;
  $('retry').hidden = true;
  $('share').textContent = SHEET ? T.send : T.copy;
  $('picture').textContent = SHEET ? T.sendPicture : T.savePicture;
  $('chart-title').textContent = T.chart(today);
  $('tomorrow').textContent = today ? T.tomorrow(firstDay(day + 1, WORDS) === day + 1) : T.unranked;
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
  const rounds = trees.map((tree, i) => outcome(tree, moves[i]));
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

/** How it went, in order: a mark for every question, right at once or not, and one for the bonus if they got it. In hard mode, one for every find. */
function marks(tree, moves) {
  const { accepted, bonus, hard } = outcome(tree, moves);
  if (hard) return accepted.map((find) => el('i', rankOf(tree, find) === GEM ? 'gem' : 'hit'));
  return accepted.map((find) => el('i', find === bonus && !find.given ? 'gem' : find.asked || find.given ? 'late' : 'hit'));
}

/** Today's game goes to the scoreboard. One of an earlier day is only held up against that day's scores. */
async function compare() {
  const mine = game;
  const { day, moves } = mine;
  const today = mine.mode === 'today';
  const again = game.met;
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
    }) : fetch(`/api/scores?lang=${lang}&day=${day}${allHard() ? '&hard' : ''}`));
    if (!res.ok) throw new Error(`status ${res.status}`);
    const reply = await res.json();
    if (!today) reply.crowd = await crowdFor(day) ?? mine.crowd ?? {};
    if (game !== mine) return; // another game has started meanwhile
    // If the other players' answers couldn't be had at the start, the server has scored with them now.
    if (JSON.stringify(reply.crowd) !== JSON.stringify(mine.crowd ?? {})) {
      mine.crowd = reply.crowd;
      applyCrowd(mine.trees, mine.crowd);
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
  const again = game.met;
  const hard = allHard();
  const { place, players, share, best, average } = standing(score, scores, today);
  drawResult(players > 1 ? words : null);
  if (players < 2) {
    $('ahead').textContent = today ? T.first(again, hard) : T.nobody(hard);
    return;
  }
  if (today && !again) game.beat = share;
  $('standing').textContent = T.standing({ place, players, today, again, hard });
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

/** The result in a few lines. Every round is a row: a green leaf for what was right at once, a brown one for what took longer, and a gem for the bonus. */
function shareText() {
  const rounds = game.trees.map((tree, i) => marks(tree, game.moves[i]).map(({ className }) => ({ hit: '🌿', late: '🍂', gem: '💎' }[className])).join('') || '🍃');
  const lines = T.share({ day: game.day, score: totalScore(), beat: game.beat || null, rounds, hard: allHard() }); // nobody wants to boast of beating 0%
  // Whoever opens an English result gets the game in the language of their own browser.
  if (location.protocol === 'https:') lines.push(location.origin + (lang === 'en' ? '' : `/${lang}`));
  return lines.filter(Boolean).join('\n');
}

/** The result as a picture, in a file. */
function shareFile() {
  const score = totalScore();
  const [, beat] = T.share({ day: game.day, score, beat: game.beat || null, rounds: [] });
  const canvas = picture({
    name: T.issue(game.day, allHard()),
    score: T.number(score),
    unit: T.total(score),
    beat: beat ?? '',
    trees: game.trees.map((tree, i) => ({ tree, round: outcome(tree, game.moves[i]) })),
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
  $('night').checked = theme === 'dark';
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue('--sky').trim();
}
setTheme(document.documentElement.dataset.theme);
function switchTheme() {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('cognillion:theme', theme);
  setTheme(theme);
  frame(); // the map has the colours of the page
}
$('theme').addEventListener('click', () => {
  switchTheme();
  if (game?.playing && !touch) $('guess').focus();
});
$('night').addEventListener('change', switchTheme);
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

// ---- The settings ----

function drawSettings() {
  $('settle').title = T.close;
  $('settle').setAttribute('aria-label', T.close);
  $('volume').value = sound.getVolume();
  $('level').textContent = `${sound.getVolume()}%`;
  $('hard').checked = wantsHard();
  // A word that has been begun goes on as it is.
  const begun = game?.playing && document.body.dataset.screen === 'play' && game.moves[game.round].length > 0;
  $('hard-later').textContent = begun && Boolean(game.now.hard) !== wantsHard() ? T.hardLater : '';
}
$('gear').addEventListener('click', () => {
  if (!T) return;
  sound.wake();
  drawSettings();
  $('settings').showModal();
});
$('volume').addEventListener('input', () => {
  sound.setVolume(Number($('volume').value));
  $('level').textContent = `${$('volume').value}%`;
  drawSound();
});
$('volume').addEventListener('change', () => sound.arrive(1)); // this is how loud it is now
$('hard').addEventListener('change', () => {
  localStorage.setItem(HARD, $('hard').checked ? '1' : '0');
  drawSettings();
});
$('settle').addEventListener('click', () => $('settings').close());
$('settings').addEventListener('pointerdown', (e) => { // beside it
  const { left, right, top, bottom } = $('settings').getBoundingClientRect();
  if (e.target === $('settings') && (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom)) $('settings').close();
});
$('settings').addEventListener('keydown', (e) => e.stopPropagation()); // no key means anything to the game behind it
$('settings').addEventListener('close', () => {
  if (!game?.playing || document.body.dataset.screen !== 'play' || game.moves[game.round].length || Boolean(game.now.hard) === wantsHard()) return;
  clear();
  game = { ...game }; // another one, so that whatever was still going on in the old one stops
  startRound();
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

// ---- How to play ----

let leaveLesson = null; // the way back to what the player was doing when they asked how to play

/** What will put the player back where they are now. A question they were thinking about keeps the time it had left. */
function wayBack() {
  const { screen } = document.body.dataset;
  if (screen === 'intro') return () => goHome();
  if (screen === 'days') return () => pastDays();
  const left = game;
  const [looked, card, chosen] = [left.trees.indexOf(back.tree), back.card, back.chosen];
  return () => {
    clear();
    game = { ...left }; // another one, so that whatever was still going on in the old one stops
    if (screen === 'results') finish();
    else if (screen === 'summary') {
      lookBack(looked);
      if (chosen !== null) choose(chosen);
      else if (card !== back.card) openCard(card);
    } else startRound();
  };
}

function drawHelp() {
  const open = document.body.dataset.screen === 'learn';
  $('help').title = open ? T.close : T.page.how;
  $('help').setAttribute('aria-label', $('help').title);
}

/** The example round, for someone who has never played, or who has forgotten. */
async function howTo() {
  if (game?.starting || !LESSON) return;
  sound.wake();
  const label = { play: T.backToGame, summary: T.backToGame, results: T.back, days: T.backToDays }[document.body.dataset.screen];
  leaveLesson = wayBack();
  if (game) save();
  const mine = ++showing; // stops the title animation
  clear();
  game = null;
  show('learn');
  scrollTo(0, 0);
  const shown = new Set(LESSON.trunk);
  draw(LESSON, { translate: (n) => translation(LESSON, n), say: (n) => n.said, veil: (n) => guessable(LESSON, n) && !shown.has(n.id) });
  if (!await teach({ view, tree: LESSON, steps: T.learn, last: label, hard: wantsHard(), stale: () => mine !== showing })) return;
  if (label) closeLesson();
  else newGame({ saved: load() });
}

function closeLesson() {
  showing++; // stops the lesson
  leaveLesson();
}
$('how').addEventListener('click', howTo);
$('help').addEventListener('click', () => (document.body.dataset.screen === 'learn' ? closeLesson() : howTo()));

// ---- Past days ----
// Every day that has opened, with the player's best game of its words. The days they missed can be played at any time.
// Words that are still to come aren't mentioned, since they will be ranked one day.

/** `at` is the day to show first. */
function pastDays(at = null) {
  if (game?.starting || !WORDS.length) return;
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
  const all = days(thisDay(), WORDS, recall(PLAYED), recall(BEGUN), TESTING);
  $('played').textContent = T.played(all.flatMap(({ best }) => best).filter(Boolean).length, all.length * ROUNDS, WORDS.length);
  const order = TESTING ? all : all.sort((a, b) => b.today - a.today || b.day - a.day);
  $('list').replaceChildren(...order.map((one) => drawDay(one, saved)));
}

/** One day: its number, the words the player knows from it, what they got for them, and what can be done with it. */
function drawDay(one, saved) {
  const { day, today, trees, best, begun } = one;
  const complete = best.every(Boolean);
  const words = el('span', 'day-words', ...trees.flatMap((tree, i) => (best[i]
    ? [Object.assign(press('', () => look(one, i), tree.word), { dir: 'auto', title: T.wordScore(tree.word, best[i].score) })]
    : TESTING ? [Object.assign(el('span', 'unseen', tree.word), { dir: 'auto' })] : [])));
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
  const [crowd, trees] = await Promise.all([Promise.race([crowdFor(day), wait(600)]), treesOf(one.day)]).catch(() => []);
  if (!trees) { // no connection
    game = null;
    return;
  }
  applyCrowd(trees, crowd ?? null); // the words are worth what they were then
  game = { ...blank(), mode: 'look', day: one.day, trees: [trees[i]], moves: [moves], old: [null], met: true, round: 1, over: true };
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
  const tree = DEMO;
  draw(tree, { translate: (n) => translation(tree, n), say: (n) => pronunciation(tree, n), labels: true, loud: 1.45 });
  if (roomy.matches) drawMap(tree); // on a phone the title is only the tree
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
    language: () => lang,
    treesOf,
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
    now: () => ({ game, view, plant, gauge }),
  });
}

// The address has done its work. Without this, a reload would undo the player's own choice.
if (location.search) history.replaceState(null, '', location.pathname);
speak(lang);
