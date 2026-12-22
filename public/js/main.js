// Runs the game: title, seven timed rounds, a look back after each, then the results.
// Everything it says comes from the text.js of the language being played, in en/ or he/.

import {
  parse, check, tells, journey, bonusFor, pointsFor, secondsFor, alike, replay, carded, highlights, translation, pronunciation, guessable, treesFor,
  nextHelp, helpTrips, isHelp, written, localDay, applyCrowd, nodeKey, tierOf, TIERS, ROUNDS, SECONDS, BRANCH_POINTS, WORD_POINTS, normalize,
} from './game.js';
import { meant } from './spelling.js';
import { tint } from './colours.js';
import { TreeView, thumbnail, sprig } from './view.js';
import { teach } from './learn.js';
import { toHebrew, toLatin } from './keyboard.js';
import * as sound from './sound.js';

const $ = (id) => document.getElementById(id);
const SCREENS = ['intro', 'learn', 'play', 'summary', 'results', 'browse'];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const colour = (n) => tint(n.steps);

// Playtest extras switch on only when the game runs on this computer (npm run dev), never on the public site.
const PLAYTEST = ['localhost', '127.0.0.1'].includes(location.hostname);
const HINT_BUTTON = PLAYTEST; // a button that shows the hint at once. Not in the real game: everyone would press it immediately.
const HINT_AT = 30; // seconds left when the hint appears by itself
const HELP_MISSES = 4; // wrong answers in a row before the offer to uncover the puzzle word's roots. After that,
const MORE_MISSES = 3; // this many more for each further word

let game = null;
let view = null;
let showing = 0; // goes up with each title animation or lesson, so that an older one knows to stop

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
    editions.set(code, Promise.all(['words', 'lexicon', 'rules', 'text'].map((file) => import(`./${code}/${file}.js`)))
      .then(([{ WORDS, DEMO, LEARN }, { LEXICON }, { RULES: rules }, { TEXT }]) => ({
        rules, text: TEXT, trees: parse(WORDS, rules, LEXICON), demo: parse(DEMO, rules), lesson: parse(LEARN, rules)[0],
      })));
  }
  return editions.get(code);
}

let wanted = lang; // the last one asked for, in case another is still on its way

/** Switch the whole page to a language, and start the title screen over in it. */
async function speak(code) {
  wanted = code;
  const { rules, text, trees, demo: demos, lesson } = await edition(code);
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
  const saved = load();
  $('start').textContent = !saved ? T.start : saved.over ? T.review : T.resume;
  document.body.dataset.ready = '';
  crowdFor(localDay());

  // Words are measured to lay out the tree, so wait for their typefaces.
  const faces = ['20px', '700 20px', 'italic 20px'].map((f) => [`${f} "Cognillion Words"`]);
  const ui = rules.rtl ? [['20px "Frank Ruhl Libre"', 'אב'], ['500 13px Assistant', 'אב'], ['20px "Noto Naskh Arabic"', 'كح']] : [['500 13px "Alegreya Sans"']];
  await Promise.all([...faces, ...ui].map(([font, sample]) => document.fonts.load(font, sample))).catch(() => {});
  if (!game && code === wanted && document.body.dataset.screen === 'intro') demo();
}

/** Where this language's own things are kept. English was first, so its names have no language in them. */
const keep = (name) => `cognillion:${lang === 'en' ? '' : `${lang}:`}${name}`;

function show(screen) {
  document.body.dataset.screen = screen;
  for (const s of SCREENS) $(s).hidden = s !== screen;
  $('stage').style.display = ['results', 'browse'].includes(screen) ? 'none' : '';
}

function say(...parts) {
  const line = document.createElement('span');
  line.append(...parts);
  $('status').replaceChildren(line);
}

/** A word in bold. It keeps its own direction, whichever way the line around it runs. */
const bold = (text) => Object.assign(document.createElement('b'), { textContent: text, dir: 'auto' });
const tidy = (text) => RULES.isolate(text);
/** A word as it stands on the drawing: spelled as it sounds. */
const face = (n, tree = null) => written(tree, n, tree ? pronunciation(tree, n, game.shown) : n.said).face;
const quoted = (text) => (text ? RULES.quote(tidy(text)) : '');

// ---- Saving ----
// Today's game is kept on this device, so closing the page doesn't lose it or restart it.

const SAVE = 'game:7'; // the number changes with the scoring rules

function save() {
  if (game.practice) return;
  const { day, round, left, guesses, misses, over, crowd } = game;
  localStorage.setItem(keep(SAVE), JSON.stringify({ day, round, left, guesses, misses, over, crowd }));
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(keep(SAVE)));
    return saved?.day === localDay() && saved.guesses?.length === ROUNDS && saved.misses?.length === ROUNDS ? saved : null;
  } catch {
    return null;
  }
}

// The words with cards that the player has found, over all the days they've played.

const collectionKey = (tree, id) => `${tree.word}|${nodeKey(tree.nodes[id])}`;
/** A tree's words with cards that can be found by guessing. The puzzle word itself can't. */
const collectable = (tree) => carded(tree).filter((id) => guessable(tree, tree.nodes[id]) && !tree.nodes[id].affix);

function collection() {
  try {
    return new Set(JSON.parse(localStorage.getItem(keep('collection'))) ?? []);
  } catch {
    return new Set();
  }
}

function collect(tree, ids) {
  const mine = collection();
  ids.filter((id) => tree.nodes[id].card).forEach((id) => mine.add(collectionKey(tree, id)));
  localStorage.setItem(keep('collection'), JSON.stringify([...mine]));
}

function playerId() {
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

// ---- Starting ----

/**
 * A practice game is seven random words that aren't today's, or, with `from`, the word at that place in the list
 * and the six after it. Neither is saved or compared with other players.
 */
async function newGame({ practice = false, saved = null, from = null } = {}) {
  if (game?.starting) return;
  const day = localDay();
  if (!game) game = { starting: true }; // stops the title animation
  else game.starting = true;
  const crowd = practice ? null : saved?.crowd ?? await Promise.race([crowdFor(day), wait(1200)]) ?? null;
  applyCrowd(TREES, crowd);
  const today = treesFor(day, TREES);
  const trees = from !== null ? Array.from({ length: ROUNDS }, (_, k) => TREES[(from + k) % TREES.length])
    : practice ? shuffle(TREES.filter((t) => !today.includes(t))).slice(0, ROUNDS) : today;
  game = {
    day,
    practice,
    from,
    trees,
    round: saved?.round ?? 0,
    left: saved?.left ?? SECONDS,
    guesses: saved?.guesses ?? trees.map(() => []),
    misses: saved?.misses ?? trees.map(() => []),
    crowd,
    over: saved?.over ?? false,
    found: new Set(),
    shown: new Set(), // every word on the drawing
    queue: [],
    playing: false,
    shownScore: 0,
  };
  if (game.over) finish();
  else startRound();
}

const totalScore = () => game.trees.reduce((sum, t, i) => sum + replay(t, game.guesses[i]).score, 0);

function drawScore() {
  $('score').textContent = T.number(game.shownScore);
}

function addPoints(n) {
  game.shownScore += n;
  drawScore();
}

function drawPips() {
  $('pips').replaceChildren(...game.trees.map((_, i) => {
    const li = document.createElement('li');
    li.className = i < game.round ? 'done' : i === game.round ? 'now' : '';
    return li;
  }));
  $('pips').setAttribute('aria-label', T.place(game.round + 1, ROUNDS));
}

// ---- A round ----

function startRound() {
  if (game.left <= 0) { // the page was reloaded during the look back
    game.shownScore = totalScore();
    drawScore();
    drawPips();
    lookBack(game.round);
    return;
  }
  const tree = game.trees[game.round];
  show('play');
  drawPips();

  const past = replay(tree, game.guesses[game.round]);
  game.found = past.found;
  game.shown = past.shown;
  game.earned = past.score; // in this round
  game.queue = [];
  game.skipping = false;
  game.wrong = 0; // wrong answers since the last find, or since help was last given
  game.helped = game.guesses[game.round].some(isHelp);
  game.offer = null; // a word the player may have meant
  game.meaning = new Map(); // which of two words of the same spelling the player said they meant
  game.readUntil = 0; // the clock waits while the player reads a note
  game.shownScore = totalScore();
  drawScore();
  hideHint();
  view?.destroy();
  view = new TreeView($('stage'), tree, { translate: (n) => translation(tree, n, game.shown), say: (n) => pronunciation(tree, n, game.shown), keep: true });
  view.restore(past.trips);
  drawHelp();

  $('prompt').textContent = tree.word;
  $('stage').setAttribute('aria-label', T.treeOf(tree.word));
  $('guess').value = '';
  say(game.round === 0 && !past.found.size ? T.opening : T.place(game.round + 1, ROUNDS));
  game.playing = true;
  drawClock();
  $('guess').focus();
}

/** What a word means, unless that would give away another answer. */
const hushed = (tree, n) => quoted(n.gloss && n.gloss !== tree.word && !tells(tree, game.shown, n.gloss) ? n.gloss : '');

/** The clock of each round stands still until the first right answer, so there's time to try things out. */
const started = () => game.found.size > 0;

let lastFrame = performance.now();
setInterval(() => {
  const now = performance.now();
  const passed = (now - lastFrame) / 1000;
  lastFrame = now;
  if (!game?.playing) return;
  const waiting = view.busy || game.queue.length > 0 || now < game.readUntil;
  $('play').classList.toggle('waiting', waiting);
  if (waiting) return;
  if (game.skipping) { endRound(); return; }

  if (!started()) return;
  if (game.left <= HINT_AT) showHint();
  const before = Math.ceil(game.left);
  game.left = Math.max(0, game.left - passed);
  const after = Math.ceil(game.left);
  if (after !== before) {
    save();
    if (after > 0 && after <= 5) sound.tick();
  }
  drawClock();
  if (game.left > 0) return;

  // Time's up, but a right answer already typed still counts.
  const typed = $('guess').value;
  if (judge(typed).type === 'hit') submit(typed);
  else endRound();
}, 100);

/** The hint comes by itself when 30 seconds are left. While HINT_BUTTON is on, a button also shows it at once, for playtesting. */
function showHint() {
  if (!$('hint').hidden) return;
  $('hint').replaceChildren(bold(T.hint), ' ', tidy(game.trees[game.round].hint));
  $('hint').hidden = false;
  $('show-hint').hidden = true;
}

function hideHint() {
  $('hint').hidden = true;
  $('show-hint').hidden = !HINT_BUTTON;
}

/** A player who keeps guessing wrong is offered help: the puzzle word's roots first, then one answer at a time. */
function drawHelp() {
  const next = game.wrong >= (game.helped ? MORE_MISSES : HELP_MISSES) && nextHelp(game.trees[game.round], game.shown);
  if (next && $('help').hidden) {
    const fine = Object.assign(document.createElement('span'), { textContent: `(${T.helpFine})` });
    $('help').replaceChildren(`${T.help(nextHelp(game.trees[game.round], new Set()) === next)} `, fine);
  }
  $('help').hidden = !next;
}

/** A wrong answer brings the offer of help closer. */
function countWrong() {
  game.wrong++;
  drawHelp();
}

/** Uncover what comes next, for no points and no time. */
async function uncover() {
  const tree = game.trees[game.round];
  const help = nextHelp(tree, game.shown);
  game.wrong = 0;
  game.helped = true;
  if (!help) return;
  const trips = helpTrips(tree, help);
  game.guesses[game.round].push(help);
  trips.forEach((trip) => trip.all.forEach((id) => game.shown.add(id)));
  save();
  let step = 0;
  const drawing = view;
  for (const trip of trips) {
    await drawing.travel(trip, {
      branch: () => sound.branch(step),
      cross: (into, toPast) => sound.cross(into[0].family, toPast),
      word: (ids) => sound.word(step++, ids.map((id) => tree.nodes[id].family)),
    }, 0.5);
  }
  if (drawing.dead) return; // the player went home meanwhile
  const { word } = trips[0];
  if (word === undefined) say(...T.roots(bold(tree.word), trips.length > 1));
  else say(...T.given(bold(face(tree.nodes[word], tree)), hushed(tree, tree.nodes[word])));
}

/** A right answer wins back time, the more the better it is, but never past the 60 seconds a word starts with. */
function addTime(points) {
  const won = Math.min(secondsFor(game.earned + points) - secondsFor(game.earned), SECONDS - game.left);
  game.earned += points;
  if (won <= 0) return;
  game.left += won;
  drawClock();
  if (Math.round(won) < 1) return;
  $('extra').textContent = `+${Math.round(won)}`;
  $('extra').classList.remove('on');
  void $('extra').offsetWidth; // restart its animation
  $('extra').classList.add('on');
}

function drawClock() {
  $('clock-bar').style.transform = `scaleX(${Math.min(1, game.left / SECONDS)})`;
  $('seconds').textContent = Math.ceil(game.left);
  $('play').classList.toggle('resting', !started());
  $('resting').hidden = started();
  document.querySelector('.under').classList.toggle('hurry', game.left <= 5);
}

function submit(text) {
  if (!game.playing || game.skipping || !text.trim()) return;
  $('guess').value = '';
  game.queue.push(text);
  if (game.queue.length === 1 && !view.busy) drain();
}

const HELP_ME = Symbol('help'); // in the queue, in place of a guess

/** Check a guess. One with a clear slip of the pen counts as the word that was meant, named in `text`. */
function judge(text) {
  const tree = game.trees[game.round];
  const result = { ...check(tree, game.found, text, game.shown, undefined, game.meaning.get(normalize(text)) ?? 'ask'), text };
  if (result.type !== 'miss') return result;
  const slip = meant(tree, text);
  if (!slip) return result;
  const right = { ...check(tree, game.found, slip.form, game.shown, undefined, 'tree'), text: slip.form, typed: text.trim() };
  if (right.type === 'decoy') right.text = text;
  return slip.sure || right.type !== 'hit' ? right : { type: 'offer', text, meant: slip.form };
}

/** Work through guesses in order; ones typed during an animation wait their turn. */
async function drain() {
  const mine = game;
  while (game === mine && mine.queue.length) {
    if (mine.queue[0] === HELP_ME) await uncover();
    else await answer(mine.queue[0]);
    mine.queue.shift();
  }
}

/** A guess that earns no journey gets a line in reply. */
function brushOff(tree, result, text) {
  const word = bold(text.trim());
  if (result.type === 'decoy' || result.type === 'affix') {
    if (result.type === 'decoy') say(...T.decoy(word, tidy(result.note)));
    else say(...(result.alone ? T.affix(bold(result.form)) : T.sharesAffix(word, bold(result.form))));
    sound.aside();
    game.readUntil = performance.now() + 3500;
    countWrong();
    return;
  }
  say(...T[result.type](word, RULES.fullName(result.lang ?? '')));
  if (result.ids) view.point(result.ids);
  if (['miss', 'foreign'].includes(result.type)) countWrong();
  if (result.type === 'miss' && game.misses[game.round].length < 20) {
    game.misses[game.round].push(text.trim());
    save();
  }
  sound.wrong();
  $('form').classList.remove('no');
  void $('form').offsetWidth; // restart the shake
  $('form').classList.add('no');
}

/** Not quite a word on the tree, but nearly: ask. Pressing the word, or Enter on an empty line, says yes. */
function offer(form) {
  game.offer = form;
  const button = Object.assign(document.createElement('button'), { type: 'button', dir: 'auto', textContent: form });
  button.onclick = () => { game.offer = null; submit(form); $('guess').focus(); };
  say(...T.didYouMean(button));
  sound.aside();
  game.readUntil = performance.now() + 4000;
}

/** A spelling that is two words, one of them on the tree: ask which was meant. Hebrew shows the vowel marks that tell them apart. */
function which(tree, result, text) {
  const reading = (meaning, word, mean) => {
    const button = Object.assign(document.createElement('button'), { type: 'button', dir: 'auto', textContent: `${tidy(word)} · ${tidy(mean)}` });
    button.onclick = () => {
      game.meaning.set(normalize(text), meaning);
      submit(text);
      $('guess').focus();
    };
    return button;
  };
  const nodes = result.ids.map((id) => tree.nodes[id]);
  const meanings = [...new Set(nodes.map((n) => n.gloss).filter(Boolean))];
  const choices = [reading('tree', nodes[0].form, meanings.join(' / ') || nodes[0].form), ...result.twins.map((d) => reading('other', d.word, d.mean))];
  say(...T.which(bold(text.trim()), choices));
  sound.aside();
  game.readUntil = performance.now() + 20000; // the clock waits for the answer
}

async function answer(typed) {
  const tree = game.trees[game.round];
  const result = judge(typed);
  game.offer = null;
  if (result.type === 'offer') {
    offer(result.meant);
    return;
  }
  if (result.type === 'which') {
    which(tree, result, typed);
    return;
  }
  const { text } = result;
  if (result.type !== 'hit') {
    brushOff(tree, result, text);
    return;
  }
  if (result.typed) say(...T.corrected(bold(result.typed), bold(text)));

  const { targets } = result;
  const { base, card, steps, id: scored } = bonusFor(tree, targets);
  const points = pointsFor(tree, targets);
  const tier = tierOf(points);
  const trip = { ...journey(tree, targets), targets, spelling: text };
  // A word made of two: say so when the first of its halves turns up.
  const halfway = tree.join && trip.up.length > tree.trunk.indexOf(tree.join.child) + 1
    && !tree.nodes.some((n) => n.parent >= 0 && [tree.join.child, tree.join.ghost].includes(n.id) && game.shown.has(n.parent));
  game.guesses[game.round].push(text.trim());
  targets.forEach((id) => game.found.add(id));
  trip.all.forEach((id) => game.shown.add(id));
  addTime(points);
  game.wrong = 0;
  drawHelp();
  hideHint(); // leave room for the tree; it comes back once the tree has grown, if time is short
  collect(tree, targets);
  save();

  let step = 0;
  const families = (ids) => ids.map((id) => tree.nodes[id].family);
  await view.travel(trip, {
    branch(ids) {
      sound.branch(step);
      for (const id of ids) {
        view.float(id, `+${BRANCH_POINTS}`, 'branch');
        addPoints(BRANCH_POINTS);
      }
    },
    cross: (into, toPast) => sound.cross(into[0].family, toPast),
    word(ids, isTop) {
      if (!isTop) sound.word(step, families(ids));
      step++;
      for (const id of ids) {
        view.float(id, `+${WORD_POINTS}`);
        addPoints(WORD_POINTS);
      }
    },
    ancestor(id) {
      const n = tree.nodes[id];
      if (id === tree.start) {
        say(...T.itself(bold(n.form)));
        return;
      }
      sound.ancestor();
      say(...T.meet(bold(face(n, tree)), RULES.fullName(n.lang), hushed(tree, n)));
    },
    arrive() {
      const best = tree.nodes[scored];
      const gloss = targets.length === 1 ? hushed(tree, best) : '';
      sound.arrive(tier.leaves);
      view.float(scored, `+${base + card}`, 'bonus');
      addPoints(base + card);
      say(...T.arrive({ word: bold(text.trim()), formOf: result.form && best.form, gloss, away: steps, leaves: tier.leaves, worth: points, half: halfway && tree.word }));
    },
  });
}

// ---- The look back ----
// The whole tree grows in about three seconds. Choosing a word, on the tree or in the list, opens its card
// and lights its branch until the player lets go of it.

const back = { tree: null, found: new Set(), accepted: [], chips: new Map(), card: -1, chosen: null };

function endRound() {
  game.playing = false;
  game.left = 0;
  save();
  sound.timeUp();
  lookBack(game.round);
}

function lookBack(i) {
  const tree = game.trees[i];
  markSeen(tree.word);
  const { score, found, accepted, trips } = replay(tree, game.guesses[i]);
  Object.assign(back, { tree, found, accepted, chosen: null });
  $('summary-title').textContent = T.found(accepted.length, score);
  $('whole').hidden = true;
  drawWords();
  $('next').textContent = game.over ? T.back : game.round + 1 < ROUNDS ? T.next : T.last;
  show('summary');
  $('panel').scrollTop = 0;

  view?.destroy();
  view = new TreeView($('stage'), tree, { translate: (n) => translation(tree, n), say: (n) => pronunciation(tree, n) });
  view.onTap = (id) => (id === null || id === tree.start ? putBack() : choose(id));
  for (const trip of trips) view.wear(trip); // the branches stay as thick as they grew
  view.prepare(highlights(tree, found), found);
  openCard(tree.start);
  view.unfurl({ level: (n) => sound.word(n, [tree.nodes[tree.start].family], 0.35) });
  $('summary-title').focus({ preventScroll: true });
}

/** The list: the player's finds and every other word with a card, the rarest tier first. */
function drawWords() {
  const { tree, accepted } = back;
  const entries = accepted.map(({ targets, points }) => ({ id: bonusFor(tree, targets).id, ids: targets, points, mine: true }));
  const listed = new Set(entries.flatMap((e) => e.ids));
  for (const id of collectable(tree)) {
    if (listed.has(id)) continue;
    const ids = alike(tree, id); // two words may share a spelling, and one guess would have found both
    ids.forEach((same) => listed.add(same));
    entries.push({ id, ids, points: pointsFor(tree, ids), mine: false });
  }
  entries.sort((a, b) => b.points - a.points);

  back.chips = new Map();
  $('tiers').replaceChildren(...TIERS.flatMap((tier) => {
    const here = entries.filter((e) => tierOf(e.points) === tier);
    if (!here.length) return [];
    const shelf = document.createElement('li');
    shelf.className = `tier tier-${tier.leaves}`;
    const title = document.createElement('h3');
    const from = Object.assign(document.createElement('span'), { textContent: tier.from ? T.from(tier.from) : T.under(TIERS.at(-2).from) });
    title.append(sprig(tier.leaves), T.tier(tier.leaves, 2), from);
    const words = document.createElement('ul');
    words.append(...here.map((entry) => {
      const li = document.createElement('li');
      li.append(chip(entry));
      return li;
    }));
    shelf.append(title, words);
    return [shelf];
  }));
}

function chip({ id, ids, points, mine }) {
  const n = back.tree.nodes[id];
  const button = document.createElement('button');
  button.type = 'button';
  button.className = mine ? 'mine' : '';
  button.style.setProperty('--tint', colour(n));
  const small = (text) => Object.assign(document.createElement('span'), { textContent: text });
  button.append(bold(n.form), ' ', small(points));
  button.setAttribute('aria-label', T.chip(n.form, points, mine));
  button.onclick = () => choose(id);
  ids.forEach((same) => back.chips.set(same, button));
  return button;
}

/** A word and what it means, inside a line of text. */
const named = (n) => `${tidy(face(n))}${n.gloss ? `, ${quoted(n.gloss)}` : ''}`;

/** How a word without a card of its own came about, in a few words. */
function origin(tree, n) {
  if (n.reconstructed) return T.reconstructed(n.lang);
  if (n.parent < 0) return '';
  const from = tree.nodes[n.parent];
  if (n.id === tree.join?.child) {
    return T.halves(...[from, tree.nodes[tree.join.parent]].map(named));
  }
  return T.origin(n.borrowed ? 'borrowed' : n.built ? 'built' : 'grown', RULES.fullName(from.lang), named(from));
}

function openCard(id) {
  const { tree, found } = back;
  const n = tree.nodes[id];
  back.card = id;
  $('card').style.setProperty('--tint', colour(n));
  const name = RULES.fullName(n.lang);
  $('card-lang').textContent = face(n) === n.form ? name : n.form.startsWith('*') ? T.notation(name, tidy(n.form)) : T.spelled(name, tidy(n.form));
  $('card-word').textContent = tidy(face(n));
  $('card-gloss').textContent = quoted(n.gloss);
  $('card-text').textContent = n.card ? tidy(n.card) : origin(tree, n);
  const answer = guessable(tree, n) && !n.affix;
  const worth = answer ? back.accepted.find((a) => a.targets.includes(id))?.points ?? pointsFor(tree, alike(tree, id)) : null;
  $('card-worth').textContent = T.worth({ away: n.steps, worth, mine: found.has(id) });
  $('card-link').hidden = n.reconstructed;
  $('card-link').href = T.dictionary(n.form, n.lang === RULES.language);

  // The way from the puzzle word up to the common ancestor, and down again.
  const { up, down } = journey(tree, [id]);
  const way = [...up.map((to, i) => [to, i ? '↑' : '']), ...down.flat().map((to) => [to, '↓'])];
  $('trail').replaceChildren(...way.map(([to, arrow]) => {
    const li = document.createElement('li');
    const button = Object.assign(document.createElement('button'), { type: 'button', dir: 'auto', textContent: face(tree.nodes[to]), title: RULES.fullName(tree.nodes[to].lang) });
    button.style.setProperty('--tint', colour(tree.nodes[to]));
    if (to === id) button.setAttribute('aria-current', 'true');
    button.onclick = () => (to === tree.start ? putBack() : choose(to));
    if (arrow) li.append(Object.assign(document.createElement('i'), { textContent: arrow, ariaHidden: 'true' }));
    li.append(button);
    return li;
  }));
  $('trail').hidden = way.length < 2;

  for (const button of back.chips.values()) button.classList.toggle('now', button === back.chips.get(id));
  // Restart the card's entrance.
  $('card').classList.remove('new');
  void $('card').offsetWidth;
  $('card').classList.add('new');
}

const softly = (tree) => {
  let step = 0;
  return {
    cross: (into, toPast) => sound.cross(into[0].family, toPast, 0.3),
    step: (id) => sound.word(step++ % 10, [tree.nodes[id].family], 0.35),
  };
};

/** Open a word's card, darken the tree, and light that word's branch. */
function choose(id) {
  sound.wake();
  back.chosen = id;
  $('whole').hidden = false;
  openCard(id);
  $('card').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  view.trace(id, softly(back.tree));
}

/** Light the whole tree again, and go back to the puzzle word's own card. */
function putBack() {
  if (back.card !== back.tree.start) openCard(back.tree.start);
  if (back.chosen === null) return;
  back.chosen = null;
  $('whole').hidden = true;
  view.untrace();
}

function next() {
  if (game.over) { // looking at a tree again from the results
    view?.destroy();
    view = null;
    show('results');
    $('forest').scrollIntoView({ block: 'center' });
    return;
  }
  game.round++;
  game.left = SECONDS;
  if (game.round >= ROUNDS) game.over = true;
  save();
  if (game.over) finish();
  else startRound();
}

// ---- The end ----

async function finish() {
  view?.destroy();
  view = null;
  game.playing = false;
  const { practice, day } = game;
  show('results');
  scrollTo(0, 0);
  drawResult();
  $('results-day').textContent = practice ? T.practice : T.issue(day);
  $('results-score').focus({ preventScroll: true });
  $('chart').hidden = true;
  $('retry').hidden = true;
  $('share').hidden = practice;
  $('share').textContent = T.copy;
  const more = TREES.length > ROUNDS; // are there other words than today's?
  $('tomorrow').textContent = practice ? T.notCompared : T.tomorrow(more);
  $('practice').textContent = game.from !== null ? T.nextSeven : practice ? T.again : T.random;
  $('practice').hidden = !more;
  $('list').hidden = game.from === null;
  game.beat = null;

  sound.finale();
  if (practice) $('standing').textContent = '';
  else await compare();
}

function drawResult() {
  const { trees, guesses } = game;
  const score = totalScore();
  const unit = Object.assign(document.createElement('small'), { textContent: ` ${T.total(score)}` });
  $('results-score').replaceChildren(T.number(score), unit);

  let best = null;
  const tally = new Map(TIERS.map((tier) => [tier, 0]));
  $('forest').replaceChildren(...trees.map((tree, i) => {
    const r = replay(tree, guesses[i]);
    for (const { guess, targets, points } of r.accepted) {
      const tier = tierOf(points);
      tally.set(tier, tally.get(tier) + 1);
      if (!best || points > best.points) best = { guess, start: tree.word, tier, points };
    }
    const button = Object.assign(document.createElement('button'), { type: 'button' });
    const pic = Object.assign(document.createElement('div'), { className: 'pic' });
    pic.append(thumbnail(tree, r.shown, r.found));
    const detail = document.createElement('span');
    detail.textContent = T.tree(r.accepted.length, r.score);
    button.append(pic, bold(tree.word), detail);
    button.onclick = () => lookBack(i);
    const li = document.createElement('li');
    li.append(button);
    return li;
  }));
  $('best').hidden = !best;
  if (best) $('best').replaceChildren(...T.best(bold(best.guess), best.start, best.tier.leaves, best.points));

  $('tally').hidden = !best;
  $('tally').replaceChildren(...[...tally].map(([tier, count]) => {
    const li = document.createElement('li');
    li.className = `tier-${tier.leaves}${count ? '' : ' none'}`;
    li.append(sprig(tier.leaves), bold(T.number(count)), ` ${T.count(tier.leaves, count)}`);
    return li;
  }));

  const mine = collection();
  const all = TREES.flatMap((tree) => collectable(tree).map((id) => collectionKey(tree, id)));
  $('collection').textContent = T.collection(all.filter((key) => mine.has(key)).length, all.length);
}

async function compare() {
  const mine = game;
  const { day, guesses, misses } = mine;
  $('retry').hidden = true;
  $('standing').textContent = T.comparing;
  try {
    const res = await fetch('/api/results', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ lang, day, player: playerId(), guesses, misses }),
    });
    if (!res.ok) throw new Error(`status ${res.status}`);
    const answer = await res.json();
    if (game !== mine) return; // a practice game has started meanwhile
    // If the other players' answers couldn't be had at the start, the server has scored with them now.
    if (JSON.stringify(answer.crowd) !== JSON.stringify(mine.crowd ?? {})) {
      mine.crowd = answer.crowd;
      applyCrowd(TREES, mine.crowd);
      save();
      drawResult();
    }
    drawStanding(answer);
  } catch (error) {
    console.warn('Could not compare scores:', error);
    if (game !== mine) return;
    $('standing').textContent = T.offline;
    $('retry').hidden = false;
  }
}

/** `scores` is a list of [score, number of players], lowest first, and includes this player. */
function drawStanding({ score, scores }) {
  const players = scores.reduce((n, [, count]) => n + count, 0);
  const others = players - 1;
  if (others < 1) {
    $('standing').textContent = T.first;
    return;
  }
  const beaten = scores.reduce((n, [s, count]) => n + (s < score ? count : 0), 0);
  const share = Math.floor((beaten / others) * 100);
  game.beat = share;
  $('standing').textContent = others === 1 ? T.oneOther(beaten > 0) : T.beat(share, others);

  // Group the scores into at most 16 bars of a round width.
  const best = scores.at(-1)[0];
  const size = [25, 50, 100, 200, 250, 500, 1000].find((s) => best / s < 16) ?? Math.ceil(best / 16);
  const bins = Array(Math.floor(best / size) + 1).fill(0);
  for (const [s, count] of scores) bins[Math.floor(s / size)] += count;
  const tallest = Math.max(...bins);
  const mine = Math.floor(score / size);
  const describe = (i) => T.bar(i * size, (i + 1) * size - 1, bins[i], i === mine);
  const rest = () => { $('bar-note').textContent = describe(mine); };
  $('bars').replaceChildren(...bins.map((count, i) => {
    const col = document.createElement('div');
    if (i === mine) col.className = 'you';
    col.setAttribute('role', 'img');
    col.setAttribute('aria-label', describe(i));
    const bar = document.createElement('i');
    bar.style.height = count ? `max(4px, ${(count / tallest) * 80}%)` : '0';
    col.append(bar);
    col.onpointerenter = () => { $('bar-note').textContent = describe(i); };
    col.onpointerleave = rest;
    return col;
  }));
  $('axis').replaceChildren(...[0, bins.length * size].map((n) => Object.assign(document.createElement('span'), { textContent: T.number(n) })));
  rest();
  $('chart').hidden = false;
}

function shareText() {
  const gems = game.trees.flatMap((t, i) => replay(t, game.guesses[i]).accepted).filter((a) => tierOf(a.points) === TIERS[0]).length;
  // One plant per word: bare ground, seedling, herb, tree.
  const trees = game.trees.map((t, i) => {
    const n = replay(t, game.guesses[i]).accepted.length;
    return n === 0 ? '🟫' : n < 3 ? '🌱' : n < 6 ? '🌿' : '🌳';
  }).join('');
  const lines = T.share({ day: game.day, score: totalScore(), beat: game.beat, gems, trees });
  // Whoever opens an English result gets the game in the language of their own browser.
  if (location.protocol === 'https:') lines.push(location.origin + (lang === 'en' ? '' : `/?lang=${lang}`));
  return lines.filter(Boolean).join('\n');
}

// ---- Buttons ----

$('form').addEventListener('submit', (e) => {
  e.preventDefault();
  sound.wake();
  submit($('guess').value.trim() || game.offer || '');
  $('guess').focus();
});
$('help').addEventListener('click', () => {
  sound.wake();
  $('help').hidden = true;
  if (!game.playing || game.skipping) return;
  game.queue.push(HELP_ME);
  if (game.queue.length === 1 && !view.busy) drain();
  $('guess').focus();
});
$('show-hint').addEventListener('click', () => {
  sound.wake();
  showHint();
  $('guess').focus();
});
$('skip').addEventListener('click', () => {
  sound.wake();
  game.skipping = true; // the round ends as soon as any journey under way has finished
});
$('next').addEventListener('click', next);
$('whole').addEventListener('click', putBack);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.dataset.screen === 'summary') putBack();
});
$('start').addEventListener('click', () => {
  sound.wake();
  newGame({ saved: load() });
});
$('practice').addEventListener('click', () => {
  sound.wake();
  const from = game?.from ?? null;
  newGame({ practice: true, from: from === null ? null : (from + ROUNDS) % TREES.length });
});
$('retry').addEventListener('click', compare);
$('share').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(shareText());
    $('share').textContent = T.copied;
  } catch {
    $('share').textContent = T.notCopied;
  }
  setTimeout(() => { $('share').textContent = T.copy; }, 2000);
});

function drawSound() {
  $('sound').textContent = T.sound(!sound.isMuted());
  $('sound').setAttribute('aria-pressed', String(!sound.isMuted()));
}
$('sound').addEventListener('click', () => {
  sound.wake();
  sound.setMuted(!sound.isMuted());
  drawSound();
  if (game?.playing) $('guess').focus();
});

for (const button of $('language').children) {
  button.addEventListener('click', () => { if (button.lang !== wanted) speak(button.lang); });
}

/** Back to the title from anywhere. Today's game is saved, and can be gone on with from there, in either language. */
function goHome(code = lang) {
  if (game?.starting) return;
  if (game) save();
  showing++; // stops a lesson
  view?.destroy();
  [game, view] = [null, null];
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
  view?.destroy();
  show('learn');
  view = new TreeView($('stage'), LESSON, { translate: (n) => translation(LESSON, n), say: (n) => n.said });
  if (await teach({ view, tree: LESSON, steps: T.learn, stale: () => mine !== showing })) newGame({ saved: load() });
});

// ---- Every word ----
// While the game is being tested, every puzzle is open: the list shows them all, in the order the days serve them.
// The words whose trees the player has seen are marked, so that they can go through them all.

function seen() {
  try {
    return new Set(JSON.parse(localStorage.getItem(keep('seen'))) ?? []);
  } catch {
    return new Set();
  }
}

function markSeen(word) {
  const mine = seen();
  if (mine.has(word)) return;
  mine.add(word);
  localStorage.setItem(keep('seen'), JSON.stringify([...mine]));
}

function browse() {
  if (game || !TREES.length) return;
  sound.wake();
  showing++; // stops the title animation
  view?.destroy();
  view = null;
  show('browse');
  scrollTo(0, 0);
  const mine = seen();
  const today = treesFor(localDay(), TREES)[0];
  $('checked').textContent = T.checked(TREES.filter((t) => mine.has(t.word)).length, TREES.length);
  $('days').replaceChildren(...Array.from({ length: Math.ceil(TREES.length / ROUNDS) }, (_, d) => {
    const trees = TREES.slice(d * ROUNDS, (d + 1) * ROUNDS);
    const li = document.createElement('li');
    if (trees.includes(today)) li.className = 'today';
    const words = document.createElement('ul');
    words.append(...trees.map((tree) => {
      const button = Object.assign(document.createElement('button'), { type: 'button', dir: 'auto', textContent: tree.word });
      if (mine.has(tree.word)) {
        button.className = 'seen';
        button.setAttribute('aria-label', T.seenWord(tree.word));
      }
      button.onclick = () => newGame({ practice: true, from: TREES.indexOf(tree) });
      const item = document.createElement('li');
      item.append(button);
      return item;
    }));
    li.append(Object.assign(document.createElement('h3'), { textContent: T.set(d + 1, trees.includes(today)) }), words);
    return li;
  }));
  $('days').querySelector('button')?.focus({ preventScroll: true });
}
$('all').addEventListener('click', browse);
$('list').addEventListener('click', () => {
  if (game?.starting) return;
  showing++;
  view?.destroy();
  [game, view] = [null, null]; // a game from the list is practice, and isn't kept
  browse();
});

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

// Phone keyboards cover the page on iOS; shrink the game to the part still visible.
window.visualViewport?.addEventListener('resize', () => {
  if (visualViewport.scale > 1.01) return; // the player has enlarged the page with two fingers: let them
  document.documentElement.style.setProperty('--screen', `${visualViewport.height}px`);
  scrollTo(0, 0);
});

// ---- Title screen ----

// A different tree each time, with different words in a different order.

const shuffle = (list) => list.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);

/** Demo trees in random order, never opening with the one seen last time. */
function* demoTrees() {
  let last = localStorage.getItem(keep('title'));
  while (true) {
    const order = shuffle(DEMO_TREES);
    if (order[0].word === last) order.push(order.shift());
    for (const tree of order) {
      last = tree.word;
      localStorage.setItem(keep('title'), last);
      yield tree;
    }
  }
}

/** Words for the title animation: one from each branch of the family first, so the tree spreads out. */
function demoWords(tree) {
  const branchOf = (id) => { let n = id; while (tree.nodes[n].parent > 0) n = tree.nodes[n].parent; return n; };
  const tips = shuffle(tree.nodes.filter((n) => !n.kids.length && n.id !== tree.start).map((n) => n.id));
  const picked = [];
  for (const fresh of [true, false]) {
    for (const id of tips) {
      if (picked.length < 5 && !picked.includes(id) && (!fresh || !picked.some((p) => branchOf(p) === branchOf(id)))) picked.push(id);
    }
  }
  return shuffle(picked);
}

async function demo() {
  const mine = ++showing;
  const stale = () => game || mine !== showing;
  view?.destroy();
  for (const tree of demoTrees()) {
    const drawing = new TreeView($('stage'), tree, { translate: (n) => translation(tree, n), say: (n) => pronunciation(tree, n), labels: true });
    view = drawing;
    await wait(900);
    for (const id of demoWords(tree)) {
      if (stale()) return;
      await drawing.travel({ ...journey(tree, [id]), targets: [id] });
      await wait(600);
    }
    await wait(3000);
    if (stale()) return;
    drawing.destroy();
  }
}

// The address has done its work. Without this, a reload would undo the player's own choice.
if (location.search) history.replaceState(null, '', location.pathname);
speak(lang);
