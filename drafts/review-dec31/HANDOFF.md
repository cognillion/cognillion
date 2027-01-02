# Cognillion: handoff for a second opinion, December 31, 2026

The maker of this game wants bold ideas for improving it. Claude has given one opinion, which is in part 2. You are asked for yours:
where that opinion is wrong, and what it missed. Nothing in part 2 has been agreed to or built.

**Read part 1, play the game, and write down your own ideas before you open part 2.** Otherwise you'll mostly be editing somebody else's.

This replaces `drafts/review/HANDOFF.md`, which describes a much older version of the game (typed guesses, no multiple choice).

---

# Part 1: the brief

## Rules for this job

- **Ideas only. Don't change the game.** Write your report to `drafts/review-dec31/CODEX.md` and touch nothing else.
- `drafts/` is mostly not in git, so its contents exist nowhere else. Never run `git clean`, `reset`, `restore`, `checkout` or `stash`.
- Don't commit, push or deploy, and don't finish a round on the public site: that would put a score in the real ranking.
- Put no personal details of anybody and no local paths in anything you write, and don't send the game's name to outside services.

## What the maker asked, in their own words

> i need ideas to imrove the gane, i want everything to flow better for the user so the user gets the little dopamin hit of having your mind
> blown by an unexpected etymology of a word. right now it feels like the tree could be done with less clutter, the visual design looks like
> it was made by claude, there is no sense of accomplishment with each word (in the game farflung for instance the user travels from one biome
> to another but can only get to the end if answers are rare, in cosmillion you are flying to ever greater heights in space and see cool stuff
> around you, in krillion you are diving deeper into the ocean), also i feel like with hebrew its harder to find good words that are not too
> easy and have easy detectable multiple choices. make suggestion to any part of the game (name, visuals, gameplayloop, sound) and don't be
> afraid to call areas of the game bad and don't be afraid to suggest i should remove things. the only thing i believe to be true is that
> people like myself love to search etymoligies and listen to etymology quiz shows and podcasts to get the same dopamin hit, and games are made
> to deliver experiences, therefore there must be a way to create a game that will cleverly dispense it and also sometimes withhold for a
> bigger reward. come up with ideas but don't implement yet

## The game today

A free daily web game about word origins, in English and Hebrew. Plain JavaScript and SVG on Cloudflare's free plan. `README.md` in the
project folder has the full rules and is current.

- **A day** is three words, the same for everyone, with a ranking that closes with the day. Past days can always be played, unranked.
- **A round** is one word. The chain from its ancient root down to the word is shown at once, with meanings. Then come 3 to 5 questions:
  which of these three words grew from the same root?
- **After each answer** a glove tugs at a plant for 1.75 seconds before anything tells whether it was right. A right answer grows a branch
  and shows a card about that word. A wrong one costs one of five leaves.
- **The bonus** closes the round: type one more relative, for three times the points. Wrong guesses bring clues. "Give up" ends it.
- **Points:** 50 for a right first try, plus up to 25 for speed; 20 and 10 on later tries.
- **Hard mode:** everything is typed, and there's no clock.
- **Word lists:** 219 English and 72 Hebrew words, every tree and card written by hand.

It has not been released, so words, days and rules may all change freely.

## Seeing it

- It may already run at http://localhost:8787. If not, `npm install` and `npm run dev` (Node 22 or newer) in the project folder.
- `/?lang=en` and `/?lang=he` open the two editions. The bar at the bottom, on localhost only, jumps to any day: type a number, press "Go".
- The pictures below are English day 9 (*history*) and Hebrew day 9 (אקלים, "climate").
- Say in your report what you played and what you only inferred from code or pictures.

| In `pictures/` | What it shows |
|---|---|
| `01-phone-title.png` | Title page, while the tree of the name grows |
| `02-phone-round-starts.png` | Before the first question |
| `03-phone-glove-pulls.png` | The glove, before the answer is known |
| `04-phone-after-a-miss.png` | A wrong answer |
| `05-phone-right-answer.png` | A right answer. Its card opens with a word held back for sale |
| `06-phone-last-question.png` | After the fifth question |
| `07-phone-bonus.png` | The typed bonus |
| `08-phone-look-back.png` | After the round |
| `09-computer-title-dark.png` | Title page on a computer, dark |
| `10-computer-look-back-dark.png` | After the round on a computer, with the ages of the world at the side |
| `11-computer-hebrew.png` | A Hebrew round on a computer |

## What the maker has said before

These come from many rounds of playtesting. The maker has now invited ideas that overturn earlier choices, so none of it is sacred except
the first list. If you want to undo something, say so openly.

**Fixed**
- Free, open source, no accounts, no ads. Works on phones, with large readable text and 44-pixel buttons.
- Calm and uncluttered. No flashing. The player must never feel like a loser.
- Nobody should miss an etymology forever.
- Answers are single words in the language of the edition. Uncertain etymologies are hedged and sources checked.
- Animation may be made cheaper to draw, but not shorter or plainer without asking.

**Asked for or loved**
- The light that runs down from the root to the word, the title page growing the game's name, and the still, blurred map as a hidden clue.
- The glove pulling the root (your drawing, from `drafts/guess-ideas/`), and speed counting in the score, both from the last few days.
- Short quotations showing where a word first appears.
- Wrong answers that sound right and have an interesting origin of their own.
- The most unusual connections, across every language. "Not all words and trees are equal."

**Learned from outside playtesters**
- People don't know the word "cognate" and don't know what to type. That's why multiple choice came in.
- Slowness on Android phones bothered them.

**Turned down earlier**
- Challenging a friend, a personal forest that grows, an album of finds, art made by AI, a color for each rarity, and a journey across the map
  (most words pass the same countries, so it got repetitive).

**The Hebrew rule**
- A Hebrew puzzle stays only if the word, or a relative of it, was borrowed from Aramaic or Arabic. Hebrew words wear their root openly, so
  a native speaker sees plain relatives at a glance. `docs/hebrew-words.md` lists what is in.

## What was measured

Run `node drafts/review-dec31/counts.mjs` from the project folder to get these again. It only reads.

**Can the answer be told from its spelling?** Two simulated players know nothing. One picks the word spelled most like the puzzle word, the
other the one spelled least like it. Luck alone gives 33%.

| | Questions | Most alike | Least alike |
|---|---|---|---|
| English | 1,063 | 30% | 31% |
| Hebrew | 224 | **62%** | 8% |

By question, the most-alike player gets 51, 39, 29, 16 and 14% in English, and 78, 63 and 48% in Hebrew. So English turns slightly the other
way late in a round: in the fifth question the least-alike player gets 44%.

This measures spelling only. A real Hebrew speaker, who knows roots, probably does better than 62%.

**Do the cards say how the two words are related?** Of the 1,063 cards for right English answers, 34 contain the puzzle word. In Hebrew it's 13
of 224. This is a rough test, since a card can explain the link without naming the word, but reading them bears it out.

**How long does an answer take?** In the pictured rounds, 6.5 to 7.7 seconds passed between pressing a right answer and the next button
appearing. A day has up to 15 questions.

**What's written already:** 735 English notes and 286 Hebrew ones about false friends, and 576 and 296 about other tempting wrong words.

---

# Part 2: Claude's opinion

*Write down your own ideas before you read on.*

I played through screenshots of the rounds above. I didn't judge motion or hear the sound, and tried no real phone.

## What I think is wrong

1. **The game spoils its own twist.** *History* opens with "to see, to know" and every form in between: 17 lines of text on a phone before the
   first question. What's left is to pick a word, not to discover anything.
2. **The punchline is missing.** The thrill is two familiar words suddenly being one. The card for *kaleidoscope* tells of Brewster's patent
   and not what it has to do with *history*. The card for *wizard* opens with "Clue −20 points" where the word "wise" belongs.
3. **Every answer gets the same ceremony.** Suspense that always comes, at the same length, stops being suspense.
4. **Progress resets.** Dots, twig, plant, leaves, clock and points all measure something, and none of them goes anywhere.
5. **Three plants and two directions.** The tree hangs down from its root, while the plant under it grows up from one.
6. **It does look machine-made.** Cream paper, grain, a bookish serif, forest green with amber, rounded boxes in rounded boxes. The glove is
   good, but its thick cartoon outline belongs to another game.
7. **The round can end on "Give up".** The last thing a player does is the hardest and the likeliest to fail.
8. **In Hebrew the question is at fault, not the words.** "Which shares the root?" is exactly what a native speaker can see. More word research
   won't mend that.

## What I'd do

**The main idea: one fall through time a day.** All three words are one descent, from today's street past gramophones, ships, a medieval well,
a Roman floor and a Greek trap to a campfire before writing. The score is a date: "I got back to 3,200 BC." The root is at the bottom, where
roots are. Before a question the player may choose a near cousin (short drop) or a far one (long drop, harder and stranger).

**One word, in about a minute**
1. *Hook.* Only the word: "*Scandal*. In ancient Greece you could set one. What was it?" It was the trigger of a trap.
2. *Two quick picks*, with instant feedback and no animation.
3. *The far cousin.* Everything goes quiet, and light runs up from the root to *escalator*, with one line: "A scandal springs up at you. An
   escalator climbs. Same root: to jump, to climb."

During play the tree is two words and the point where they meet. The whole tree comes afterward, for whoever wants it.

**Holding back for a bigger reward**
- *The overnight question.* The day ends with a guess that's answered tomorrow. My favorite.
- *The secret day.* Rarely, and unannounced, all three words turn out to share one root. *Oxygen*, *kindergarten* and *puny* already do.
- *The fib.* Now and then one of the stories is a famous myth, and the player has to catch it.

**Hebrew**
- Ask what a word first meant: a סגן in the Bible was a governor to be feared. The spelling says nothing about it.
- Ask for the stranger among three words that all look related.
- Ask why: is חמסין named for heat, for fifty days, or for a place? For fifty days.
- Loosen the Aramaic and Arabic rule. Greek, Persian and Akkadian words often have no visible root. The tree of קנה, with קנולי on it, is written
  and waits in `RESERVE` in `public/js/he/words.js`.

**Visuals.** One full-screen world without panels, each age in its own strong colors. Lettering that ages with the word: neon, newspaper,
blackletter, Roman capitals, and no letters at all for a root that nobody wrote down. Photographs of real objects from museums with open
collections, such as the Metropolitan Museum's 12th-century chess set for *chess*.

**Sound.** A voice says both cousins and then their root, so that the likeness can be heard. Each right answer adds a note to a melody that
resolves only at the root. It gets quieter with depth.

**Name.** Something other than Cognillion: playtesters don't know "cognate", and "-illion" sounds like a copy of Krillion. My suggestions are
*Underword* in English and קרובים רחוקים ("distant relatives") in Hebrew.

**What I'd remove.** The glove and plant, the twig, the leaves, buying clues, the clock, the blurred map, and the typed bonus outside hard
mode. That undoes several things the maker asked for or loves.

**What I'd keep.** The stories, the quotations, the wrong answers, three words a day and the past days.

**Where I'd start.** A mock-up of two words, *scandal* and סגן, apart from the game. If that minute doesn't make people say "no way", the
descent won't save it.

## Where I'm least sure

- **Is the descent too close to Krillion?** It's another fall into depth. It may also get as repetitive as the map journey did.
- **Can anyone reason without the root?** Hiding it saves the twist, but may turn the questions into blind guesses.
- **Does choosing the risk work** with only three answers to choose from, where a third of guesses land by luck?
- **What becomes of ranking and rarity** if the score is a date and nothing is typed?
- **How much writing is this?** One line joining two words, for over a thousand English answers, plus new Hebrew questions and scenes for each age.
- **Can this be drawn** without AI art, and still run smoothly on a cheap phone?
- **Does the voice work?** Nobody knows how a reconstructed root sounded, and a recorded voice could give the maker away.

## What I didn't check

- I found nothing about Farflung and very little about Cosmillion, so I relied on the maker's description. What I know of Krillion comes from guides.
- For *Underword* I did a single search, which found no game by that name. Domains and trademarks are unchecked.
- The museum's page for the chess set says its public-domain images are free to use. I checked no other object.
- The etymologies come from the game's own word lists. I didn't look them up again.

---

# What to put in your report

Write to `drafts/review-dec31/CODEX.md`, for the maker, in plain words and as short as it can be.

1. **What you played**, and your first impressions from before part 2.
2. **Your own best idea** for delivering that moment, and for sometimes holding it back.
3. **Where Claude is wrong.** Above all: is the descent the right idea, or is there a better one? Is hiding the root a mistake?
4. **Your answers to "Where I'm least sure".**
5. **Hebrew:** which kinds of question would you use? Give three worked examples from words already in the lists.
6. **What you'd remove, and what you'd fight to keep**, the glove included, though it's yours.
7. **The one thing to try first**, small enough to test on a few people.
