# Cognillion: handoff for a design review

You are being asked for criticism of how this game plays. This file has what you need to know first: what the game is for, how a
round goes, what its maker has decided and why, and what is still open. `README.md` has the full rules and a list of the files.

## Before you touch anything

- **Review only. Don't change the game.** Write your report to `drafts/review/SUGGESTIONS.md` and nothing else.
- **Most of this version is not committed.** Never run `git checkout`, `restore`, `reset`, `stash` or `clean`: that would destroy work that
  exists nowhere else. Don't commit or push either.
- **Don't deploy** (`npm run deploy`), and don't send anything to the public site. The public site still runs an older version, so don't
  review that one.
- New words, puzzles and etymologies are not wanted now.

## Seeing it

- It may already be running at http://localhost:8787. If not: `npm install`, then `npm run dev` (Node 22 or newer).
- `/?lang=en` and `/?lang=he` open the two editions.
- On localhost there's a playtest bar at the bottom. "Go" jumps to any day. "Fill past days" invents earlier games and twelve rivals for the
  day before the chosen one, so that rankings can be seen. All of it stays in a database on this computer.
- If you can't run a browser, use the pictures below together with the code, and say so in the report. Don't describe as seen what you only
  inferred: motion, sound and pacing can't be judged from pictures.

| Picture in `pictures/` | What it shows |
|---|---|
| `01-title.png` | The title page, where the tree of the game's name grows once, from its root to the word |
| `02-round-starts.png` | A round before the first guess |
| `03-light-on-its-way.png` | A right answer: dusk, the light on the tree, and the wave on the map (the picture still shows the old, small map) |
| `04-after-a-miss.png` | A miss, a card with gaps, and the clues |
| `05-last-chance.png` | No leaves left: one choice of three |
| `06-look-back.png` | After the round: the whole tree, a card, and all the answers by rarity |
| `07-result.png` | The result, here without any rivals, so without the ranking and the chart |
| `08-phone.png`, `09-phone-hebrew-dark.png` | A phone, light, and dark in Hebrew |

## What the game is for

The sheer joy of finding out that a word you use every day has a history, and that its relatives are ones you would never have guessed: that
*muscle* is a little mouse, or that *Jupiter* and *diva* share a root. **Every feature should be judged by whether it brings that moment
closer.** Points, ranking and effects come second.

- **For whom:** people who enjoy Wordle, Connections and the like. They needn't know any Latin or Greek, or what a cognate is.
- **What it is:** a free, open-source daily web game in English and Hebrew, for computers and phones. No accounts, ads or payments, ever. It
  runs on Cloudflare's free plan.
- **The tone:** calm, clean and beautiful. No clutter, nothing corny.

## How a round goes

1. A day has three words, the same for everyone. The puzzle word is shown, and light comes down from its ancient root to it, through every
   form it had on the way. Each form is spelled the way it sounds, with its meaning if that doesn't give an answer away.
2. The player types other words of the same language from that root. There's no limit to how many. At the fifth, or the third or
   fourth if the family is small, every leaf that's left pays 20 points, once and for good. There's no clock.
3. **A right answer:** the page darkens, the panel fades away, and the light goes from the root down to the new word while its branch
   grows. Behind the tree lies a map, always a little out of focus. It moves into the space the panel left, and a soft wave of light
   goes over it, from the place of each form to the next, leaving its warmth behind until the whole way is traced. Then the page
   returns to normal, the panel comes back, and a card tells something surprising about the word. A key or a press brings the panel
   back at once. At rest the map is faintly colored where the whole family comes from, which is a clue of its own.
4. **A wrong answer** costs one of five leaves. The screen shakes, the leaf falls, and it lands above the input as a clue to a
   word that hasn't been found. A leaf can also be cut off with the Clue button. Other words for what an open clue describes, slips, unknown words, repeats and plausible relatives that aren't on
   the tree cost nothing.
5. **Gaps:** if a card mentions a relative that hasn't been found yet, that word is a gold gap. This is often the best clue there is, so
   the word on its shelf is marked with a small gap too. The panel shows one card at a time: the latest, until another word is pressed.
6. **Last chance:** when all leaves are gone, one choice of three words, two of them false friends. The right one gives a leaf back.
7. **Look back:** more of the tree shows itself, as much as can be read in comfort, beside a list of all the answers by rarity. Pressing a word
   plays its journey and opens its card. If it isn't on the tree yet it grows there, and an older branch falls if there's no room.
8. After three words: the score, how it compares with everyone else's that day, and the average for each word. It can be shared without
   spoilers.

**Scoring:** rarity times distance. A word is worth 10 to 200 by how rare it is, less if it's close to the puzzle word; plus 50 for a word
with a card, 3 for every step from the puzzle word, and 20 for each leaf left. Four tiers: familiar, uncommon, rare and hidden gem. A gem
grows a leaf back.

## Some numbers

| | English | Hebrew |
|---|---|---|
| Puzzles (three a day) | 219 | 219 |
| Answers with a card, per puzzle: median (range) | 9 (4–24) | 8 (4–16) |
| All accepted answers per puzzle, other forms and dictionary words included: median | about 250 | about 10 |
| Steps from the root to an answer: median (most) | 3 (6) | 2 (6) |
| Cards that have a gap when found first | 32% | 27% |

Timed on a computer with one English puzzle (*nirvana*): the panel is away for about 7 seconds on a find five steps from the root
(*weather*), and about 5 on a shorter one. Players can type during all of this; guesses wait in line.

**There is no player data for this version.** So far only its maker has tried it, on a computer and not yet on a real phone. Difficulty,
the number of leaves and the length of a session are guesses.

## Decisions, and why

These came out of many rounds of playtesting by the maker. Don't propose them again by accident. If you think one of them really hurts the
game, say so in the section for that, with your reason.

**Rules**
- No clock and no time pressure. There was one, and it was removed.
- Tries are limited, but nothing literal from hangman: no gallows, no dashes, no letters filling in.
- Failing should help: every leaf lost gives a clue.
- A round starts without any clue. The player wants to guess unaided first.
- Help is the same for everyone and nothing optional gives an advantage, because the scores are compared.
- Clues point to relatives, never to the puzzle word itself, and never give an answer away.
- Only single words of the edition's own language count. No phrases, no names of several words.
- The game never asks which of two words with the same spelling was meant.
- The player can always end a round with "Give up", under the Guess button. The maker chose those words. Nothing falls for it: nobody
  should feel like a loser. One press does it, and opens the whole tree.
- Three words a day. There were seven once.

**The look**
- The tree starts small and is shown in full only at the end. It's never larger than the screen.
- It has one color, with smooth, bold branches. A tree in many colors was "way too distracting".
- No icons or plants on the tree or the map.
- The map has one highlight color, and no arrows or lines on it.
- The root is at the top and every word one row below the one it came from. The date stands under the word. (The ages used to lie behind the tree as winding layers; they were dropped on Dec 24, 2026, since they made the words small.)
- The light only goes the way history did, from the root down. The way back up was less satisfying.
- No flashing and no harsh contrast. It must be readable with poor eyesight.
- A miss must be felt, and the slowly falling leaf is part of that.
- What counts is large: right or wrong, and what there is to know. Remarks on the player's actions are small.
- Don't say in words what the drawing already shows.

**Tried or considered, and dropped**
- A forest or album of finished trees, and a collection of false friends.
- Challenges between friends.
- A list of "impostors" at the end of a round. It only took up space.
- A line such as "You found 2 of 5".
- AI-made art, for now.
- The word "story" anywhere in the game.

The end screen is about the score and how it compares, on the assumption that players care about little else there.

## What is still open

Read these only after you've formed your own first impression. They are doubts, not conclusions.

- Is thinking up relatives of a word fun for someone without any background, or is it a blank page? Nothing but the root and its
  meaning helps at the start.
- How do players get from "I have no idea" to a first right answer? Is losing a leaf on purpose the only way in?
- Is a session of three words with as many answers as they can think of too long for a daily game?
- After ten rounds, do the opening and the journeys still please, or do they hold the player up? In light mode the page turns dark
  and light again at every right answer.
- Cards and lists no longer show what each word earned, only how rare it was. Is that enough to make players aim for rarer words?
- Do finds, misses, clues, gaps, leaves, places, points, map and layers add up to one clear picture, or is it too much at once?
- On a phone with the keyboard open the tree makes way for clues and cards, and comes back while the light goes to a find. Is that clear?
- What brings someone back tomorrow, and what makes them send it to a friend?
- Is the Hebrew edition, with broad, shallow trees and few accepted answers, really the same game?

## Where to look in the code

| File | For |
|---|---|
| `public/js/game.js` | Rules, scoring, clues, and what a round is |
| `public/js/judge.js`, `chance.js` | What becomes of a guess, and the last chance |
| `public/js/main.js` | The course of the game from title to result |
| `public/js/view.js`, `ground.js` | The tree and its animation, and the map behind it |
| `public/js/en/text.js`, `he/text.js` | Everything the page says, the lesson included |
| `public/js/learn.js` | "How to play" |
| `public/style.css`, `public/index.html` | Layout, colors, and the phone version |
| `public/js/en/words.js`, `he/words.js` | The puzzles. Very long: read the top and a few entries |
