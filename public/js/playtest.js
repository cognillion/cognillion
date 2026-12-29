// Tools for trying the game out, on this computer only (npm run dev): go to any day, fill the days before it as if they had been
// played, and come back to the real one. What is played this way is kept apart from the player's own games.

import { answers, questionsFor, replay } from './game.js';

const shuffle = (list) => list.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);

/** What a made-up player does with a word: right and wrong answers, and then the bonus, or not. */
function madeUp(tree) {
  const moves = [];
  const skill = 0.3 + 0.6 * Math.random();
  const known = shuffle(answers(tree)).map((id) => tree.nodes[id].form);
  const traps = shuffle(tree.decoys.filter((d) => !d.mean)).map((d) => d.word);
  for (;;) {
    const round = replay(tree, moves);
    if (round.phase === 'over') return moves;
    if (round.phase === 'ask') {
      const { form, wrong } = questionsFor(tree)[round.question];
      const [other] = shuffle(wrong.filter((word) => !round.tried.includes(word)));
      moves.push(other && Math.random() > skill ? `=!${other}` : `=${form}@${Math.floor(3 + 30 * Math.random() ** 1.5)}`);
    } else if (known.length && Math.random() < skill) moves.push(known.pop());
    else moves.push(Math.random() < 0.3 ? '>' : traps.length ? `!${traps.pop()}` : '?');
  }
}

/** The bar at the bottom of the page. `on` is what main.js lets it do. */
export function playtest(on) {
  const make = (tag, props, ...parts) => {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...parts);
    return el;
  };
  const day = make('input', { type: 'number', min: 1, value: on.today(), ariaLabel: 'Day number' });
  const button = (textContent, onclick) => make('button', { type: 'button', textContent, onclick });
  const pretend = (n) => {
    if (!on.pretend(n)) return false;
    day.value = on.thisDay();
    real.hidden = !n;
    return true;
  };
  const chosen = () => Math.max(1, Math.floor(Number(day.value)) || 1);
  const jump = () => { if (pretend(chosen())) on.newGame(); };
  const real = button('Real day', () => { if (pretend(null)) on.goHome(); });
  real.hidden = true;

  /** Twelve players who never were, and what they did the day before. The server on this computer believes in them. */
  const crowdBefore = async (n) => {
    const lang = on.language();
    const trees = await on.treesOf(n - 1);
    return Promise.all(Array.from({ length: 12 }, () => fetch('/api/results', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ lang, day: n - 1, player: crypto.randomUUID(), moves: trees.map(madeUp) }),
    })));
  };
  /** Every day before this one is played, but for one in five, and other players have played the day before. */
  const fill = async () => {
    if (!pretend(chosen())) return;
    if (on.thisDay() > 1) crowdBefore(on.thisDay()).then(on.refresh);
    const played = {};
    for (const past of on.allDays()) {
      if (past.today || past.day % 5 === 3) continue;
      for (const tree of await on.treesOf(past.day)) {
        const moves = madeUp(tree);
        played[tree.word] = { day: past.day, score: replay(tree, moves).score, moves };
      }
    }
    on.fill(played);
    on.pastDays();
  };
  window.cognillion = on.now; // for looking into a game from the browser's console
  day.addEventListener('keydown', (e) => { if (e.key === 'Enter') jump(); });
  document.body.append(make('div', { id: 'playtest', dir: 'ltr', lang: 'en' }, make('label', {}, 'Playtest: day ', day), button('Go', jump), real, button('Fill past days', fill)));
}
