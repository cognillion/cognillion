// "How to play": a short round with a word of its own, played by pressing instead of typing. What it says is in
// the text.js of each language, under `learn`, and its tree is LEARN in words.js.

import { check, descent, origins } from './game.js';
import * as sound from './sound.js';

const $ = (id) => document.getElementById(id);

/** A line of text with the _words_ in it made bold. */
const rich = (text) => text.split(/_([^_]+)_/).map((part, i) => (i % 2 ? Object.assign(document.createElement('b'), { textContent: part, dir: 'auto' }) : part));

/** Wait for one of these buttons to be pressed, and return it. */
const pressed = (buttons) => new Promise((resolve) => { for (const button of buttons) button.onclick = () => resolve(button); });

/**
 * Go through the lesson on `view`, a drawing of `tree`. `stale()` says that the player has left.
 * `last` is what the last button says, if not that they can play now, and `hard` is for whoever plays in hard mode. Resolves to true once they press it.
 */
export async function teach({ view, tree, steps, last, hard, stale }) {
  const [line, choices, tips, button] = ['lesson', 'choices', 'tips', 'go'].map($);
  const say = (text) => line.replaceChildren(...rich(text));
  const draw = async (word) => {
    const { targets } = check(tree, new Set(), word);
    await go({ ...descent(tree, targets), targets, spelling: word });
  };
  const go = async (trip) => {
    let step = 0;
    await view.travel(trip, {
      branch: () => sound.branch(step),
      cross: (into, toPast) => sound.cross(into[0].family, toPast),
      word: (ids) => sound.word(step++, ids.map((id) => tree.nodes[id].family)),
      ancestor: () => sound.ancestor(),
      arrive: () => { if (trip.targets.length) sound.arrive(2); },
    }, 0.8);
  };

  for (const { text, show, ask, right, wrong, list, next } of steps) {
    tips.hidden = true;
    button.hidden = true;
    choices.hidden = true;
    say(text);
    if (ask) {
      choices.replaceChildren(...ask.map((word) => Object.assign(document.createElement('button'), { type: 'button', textContent: word })));
      choices.hidden = false;
      let chosen;
      while (chosen?.textContent !== right.word) {
        chosen = await pressed(choices.children);
        if (stale()) return false;
        sound.wake();
        if (chosen.textContent === right.word) break;
        sound.fall();
        view.shiver();
        chosen.disabled = true;
        say(wrong[chosen.textContent]);
      }
      choices.hidden = true;
      say(right.text);
      await draw(right.word);
    } else if (show) {
      await draw(show);
    } else if (!list) {
      for (const trip of origins(tree)) await go(trip); // to begin with, only the puzzle word's own line
    }
    if (stale()) return false;
    if (list) {
      tips.replaceChildren(...list(matchMedia('(pointer: coarse)').matches, hard).map((tip) => {
        const li = document.createElement('li');
        li.append(...rich(tip));
        return li;
      }));
      tips.hidden = false;
    }
    button.textContent = list && last ? last : next;
    button.hidden = false;
    button.focus({ preventScroll: true });
    await pressed([button]);
    if (stale()) return false;
    sound.wake();
  }
  return true;
}
