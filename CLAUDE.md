# Cognillion

A daily game of word origins, in English and Hebrew: two words with nothing in common turn out to be one family. Plain JavaScript, SVG and WebGL,
without a framework. A Cloudflare Worker with a D1 database keeps the scores. Free and open source.

**There are two games here, and the work is about the new one.**

| | Files | Explained in | Online |
| --- | --- | --- | --- |
| The published game | `public/`, `worker/` | `README.md` | https://cognillion.cognillion.workers.dev |
| **The new game** | `drafts/strangers-modes/` | its `HANDOFF.md`: how it's played, why, what's in which file, doubts, sources | the same address with `/new/` |

The user plays the new game by opening `drafts/strangers-modes/index.html` from the disk. It has to keep working that way: classic scripts that share
one scope, no server, nothing fetched from elsewhere.

## Run, test, look

- `npm ci` once. `npm run dev` shows both games on http://localhost:8787 (the new one at `/new/`). Scores go to a test database on the same computer.
- `npm test` takes half a minute. It knows the word lists, the rules, the typefaces, what an iPhone with iOS 15 can read, and whether every pair of
  words in the new game is complete.
- `npm run build` makes `public/data/` and `public/new/`, which aren't in git. `dev` and `deploy` do it by themselves.
- **Look at what you changed.** `tools/browser/` plays the new game in Chrome or Edge, takes pictures and checks distances, contrast, speed and random
  presses. Its `README.md` says how. Look on a phone and on a computer, in both languages, light and dark, and after every change of the layout run `gaps.mjs`.
- A computer without a graphics card, as in the cloud, shows the flat drawing. `slow&level=2` in the address turns the light on all the same, slowly.

## What the game should be

- **The point is the joy of learning that two words are one family.** Judge everything by whether it brings that moment closer.
- Simple and calm. One mystery at a time, and one question on the screen.
- Nothing is ever held back until tomorrow. A bonus for the next day may only be a gift.
- Nobody should feel like a loser. A wrong answer has a root of its own and teaches something; a nearly right one is no mistake.
- Nothing nearly touches anything else. Large text, strong contrast, buttons of 44 pixels and more, no flashing.
- Effects are rare, happen by themselves and have a reason. They have to run on old phones. Make them lighter, never shorter, and ask before one goes.
- It shouldn't look as if an AI had made it. Everything is drawn by the program; no generated pictures.
- The full family tree is for whoever asks. But it's all there, down to the oldest root.
- Declined, so don't propose it again: a challenge between friends, a forest of finished words, an album, a color for each rarity, written counts
  like "3 of 5", light on the pointer all the time.

## Texts and words

- Short and natural, in American spelling. Don't say in words what the drawing shows. No jokes tacked on at the end, and never the word "story" (סיפור).
- The word that's looked for is "the hidden word", or just a question mark. Nobody understood "stranger".
- A clue, a note or a translation never gives an answer away.
- Dictionaries often disagree. Check at least two, write "perhaps" or "probably" where they do, and add the source to `HANDOFF.md`.
- The Hebrew game has words of its own and runs from right to left. Its pairs need a word borrowed from Aramaic or Arabic: speakers see a Hebrew root
  at a glance. Roots that Hebrew shares with other languages are welcome. `docs/hebrew-words.md` has the list for the published game.
- **The four example pairs stay as they are** (focus/curfew, grammar/graffiti, מכחול/אלכוהול, מג׳נון/ג׳ין) until the user says that the rest is settled.

## Working with the user

- Decide questions of design yourself, and list afterwards what you decided. Say so when you disagree, and why.
- Answer briefly and in plain words, without jargon: what changed, what it's like now, what you couldn't check.
- Say honestly what wasn't tested. You can't hear the sounds or hold a phone.

## Git and the site

- **The repository is public, and so is everything in it.** No personal details of anybody in files, commits, branches, issues or pull requests: no
  names, places, mail addresses, accounts or folders of somebody's computer. The same goes for requests to other services.
- Commits are made as `cognillion`, with its no-reply address, and with times in UTC. `.claude/start.mjs` sets that up when a session starts. Check
  the line that it prints before the first commit.
- The site follows `main`. If the repository is connected to Cloudflare (Workers & Pages → cognillion → Settings → Builds), every push to `main` goes
  online by itself. If not, somebody has to run `npm run deploy` on a computer that's signed in to Cloudflare. A new file in `migrations/` always
  needs that.
- Never finish a round of the published game on the live site: its score would be in the ranking. Play on localhost.
- Codex, another assistant, reviews the game. Its files are its own, so don't change them: every `CODEX.md`, `drafts/review/SUGGESTIONS.md` and the folders that end in `-codex`.
- Not in the repository: the dictionary data and notes for finding new words. They're on the user's own computer.

## Where things stand

Update this at the end of a session, so that the next one knows, on whatever computer.

- **January 2, 2027.** The new game is a whole playable day in each language: a title, two pairs of words, an evening, "Dig deeper" as an extra, and a
  month later. It's online at `/new/` and not connected to the scores.
- Still to do before it can replace the published game: about 70 pairs of words (four exist), the server's part with the day's words and results, past days.
- Undecided: whether a pair returns after a month, as "A month later" in the evening shows.
