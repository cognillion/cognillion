# Cognillion

**Play it: https://cognillion.cognillion.workers.dev**

A daily game of word origins, in English and in Hebrew. You get three words, one at a time, from *king* to *alloy*, or from
מכחול to מסירה. For each of them, name words of the same language that share its root, as many as you can: an offshoot, or the unlikeliest
cousin you can think of. A right answer lights the way down the family tree, from the ancient root to the
word you guessed. A wrong one costs a leaf, and you have five.

New to it? **How to play** on the title page is a short lesson that starts with the mouse in your *muscle*.

When a word is over, the rest of its tree shows itself, beside a list of the answers with the rarest on top. Choose any word, on the tree or in the list, to see its branch and read about it.

## Play it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

    npm install      (first time only)
    npm run dev

Then open http://localhost:8787. Scores are kept in a test database on your computer.
If it asks whether to apply a migration, answer yes: that sets up the test database.

The title page has a button for each language. The first visit takes the first of the game's languages in
the browser's list of preferred languages (English if neither is there), and after that the game remembers. `/?lang=he` and `/?lang=en` open one directly.

The house at the top of the page goes back to the title page, to change the language for instance. The game
waits where you left it.

To try things out, use the playtest bar at the bottom of the page, which appears only on localhost. "Go" pretends that it's another
day and starts its words afresh; words come back after the last of them, on day 74. "Fill past days" plays the days before that one at
random, and makes up twelve players for the day before, in the database on your computer only. A pretended day has records of its
own, so your real ones stay as they are. "Real day", or reloading the page, goes back to today.

## Rules

- **As many relatives as you can.** Only wrong guesses are limited, never right ones. A round goes on until the leaves are gone, the player
  ends it, or there's nothing left to find. What was found stands on shelves in the panel, by how rare it is. There's no clock.
- **Five leaves.** They stand on the edge of the box for guesses, since they are the wrong guesses a player has left: the one nearest the
  Guess button comes off first. The last one turns gold, and the box with it. What they grow on changes from day to day, and every right guess
  does it some good. On odd days it's a **radish** stuck in the ground, and the leaves are what it's pulled by: every find pulls it farther out,
  with the fifth it's free, and each one after that pulls up a little relative. On even days it's a branch with a **nest of owls**, after a
  design by Codex: every find hatches one, and there's always one more egg. A wrong guess costs a leaf, and the leaf turns into help: it drifts over to the clues, right above the input, and becomes a new one,
  as long as the word has any left. A word that fits an open clue, but isn't the one it's about, costs nothing. Whoever would rather have a clue than a leaf presses Clue, at the other end of the edge:
  clippers cut a leaf off, and it falls into place as the clue. A wrong guess is said once, in the line above the input, and isn't kept.
- **Give up.** The button stands under the Guess button, and one press ends the round. Nothing falls or buzzes: the whole tree shows itself,
  and what was found still counts.
- **Fast players** can type on while the light is on its way. The words that are waiting show in the box, and a clue that's asked
  for meanwhile comes when it's their turn.
- **What costs nothing:** repeats, misspellings, words that nobody has heard of, single letters, more than one word at a time, and a word that may well
  be family but isn't on the tree. The game says what the matter is. Only a real word from another family costs a leaf, and if it's on one
  of the other trees, the game says which root it comes from.
- **The same help for everyone.** The root and its meaning are on the tree from the start, and nothing else: the first clue comes with the first
  leaf that is lost. Where the meaning of the root would give an answer away, a line about the root comes along with that clue. No clue, note or translation gives
  away an answer. Where the card of a find names a word that's still to be found, there's a gap until it is. Such a card is often a better
  clue than the clues, so the word on its shelf carries a small gold gap, to be pressed.
- **The last chance.** When the last leaf is gone, the player may still choose between three words. One of them is family, and the other two are
  false friends. The right one is worth 50 points and brings back one leaf. It comes once a round.
- **Rarity times distance.** A word is worth 10 to 200 points by how rare it is. That shrinks to a quarter for a word one step from the
  puzzle word (*escapism* for *escape*), and counts in full from six steps on. A word with a card of its own is worth 50 more, and every
  step on the way there 3.
- **Leaves are worth points.** At the fifth find, or the third or fourth if the family is small, every leaf that's left is worth 20. That's paid once and can't
  be lost again, so going on for more is never a risk.
- **Hidden gems.** By what it's worth all told, an answer is a hidden gem (185 points and up), rare (150), uncommon (105) or familiar. A gem
  grows a leaf back.
- **Only the total is shown.** What a single word earned floats up along its branch as the light passes, and isn't written anywhere after.
- **Answers are single English words**, or Hebrew ones in the Hebrew edition. A guess is only ever taken as English: *muse* is never mistaken
  for a Danish mouse. Latin, Greek and the rest are on the tree to show how the English words hang together. They can't be copied from there.
- **Words built on another word** are easy to think of by the dozen, so they count as the word they were built on: *windmill* is *wind*. Those built
  on the puzzle word itself, and its plural, don't count at all.
- **Common prefixes and suffixes earn nothing**, and neither do words that only share one: not *uniform* for *onion*, for instance.
- **Spelling.** A single slip that can only be one word counts as that word: *vigilent* is *vigilant*. For two slips in a long word, or one
  that only sounds right (*fonetic*), the game asks "Did you mean…?". A real word is never taken for a slip. Common endings are understood
  (*autopsies*, *watched*), and accents and capitals don't matter. Letters typed with the keyboard in the other language are put right:
  `akuo` becomes שלום.
- **Twins.** Where a spelling is two words, as *light* is, the one on the tree was meant, or both if both are there.

### The tree

- **It starts small and grows.** At first there's only the puzzle word. Before the first guess the light comes down to it from its root, so
  everyone sees what the relatives have in common. Every find grows a branch of its own, and the rest of the family shows itself once the
  round is over. What's there is drawn as large as the screen allows.
- **A wrong guess shakes the tree**, and a leaf breaks off, turns to gold as it sways down, and comes to rest as a new
  clue. If there's none left to give, it flutters down across the page as a real one would: `public/js/flight.js` works out how the air
  carries it. If the device is set to reduce motion, nothing shakes or falls.
- **The tree has the page.** The root is at the top, and every word one row below the one it came from, as large as there's room for. Nothing is
  drawn between the words but the branches. Under each English word stands the year or the century it's first known from. Dictionaries
  differ on many of those, so they're a good idea of a word's age and no more.
- **The panel stands where reading starts:** left of the tree in languages written from left to right, and right of it in the others.
  From the top: the word, the box to guess in, **Give up** under the Guess button, the clues, what has been found, on shelves by how rare it
  is, and the card of one find. That's the latest, until another word is pressed, on its shelf or on the tree.
- **On a phone** the panel is below the tree, with **Give up** beside the word, away from the thumb. With the keyboard up there's no room for
  both, so the tree makes way: the box stays right above the keyboard, and the rest is for reading, with the word, its old forms and the leaves
  that are left in two lines at the top. When the light goes to a find, all of that gives way to the tree, and the box stays where it is.
  Pressing the old forms puts the keyboard away. After a round the card is short until **More** is pressed, so that the words under it can be seen.
- **The tree has one color.** Where in the world a word comes from is told by the map.
- **The map lies behind the tree, faint and a little out of focus.** From the start of a round it's faintly colored, in a red that nothing on
  the tree has, where the words of the whole family come from. That's a clue, without any names.
- **On a find the panel fades away**, and the map moves into the space it leaves, comes closer into focus and lights up as the branch
  grows. Then the panel is back, with the word's story. A key, or a press where the panel stood, brings it back at once, and with reduced
  motion it never leaves.
- **A rare find shines.** All finds have the same colors, but over a rare word goes a glint of light, on the tree and on its card, while
  small sparks light up around it, and it keeps a golden rim. A hidden gem has more of both.
- **The light always goes the way history did:** from the root down to the word, never back. While it does, dusk falls on the page,
  the branches of that journey turn gold, and a soft wave goes over the map with it, from the place of each word to the place of the
  next. The warmth it leaves behind stays, so that at the end the whole way the word came is traced on the map, and the night lasts a
  moment longer for it. The names of the languages go with the wave while the panel is away. The same light goes when a word is
  pressed after the round.
- **Foreign words are written as they sound**: *okw-* for *h₃ekʷ-, *autopsia* for αὐτοψία. The real spelling is on the word's
  card. You can hear a relative without knowing any Greek.
- **Two fingers enlarge the tree** on a touch screen, up to four times. The mouse wheel does it on a computer.

### The day

- **Only the day itself is ranked.** Three words a day, the same for everyone, and the ranking closes when the day is over.
- **The result** is about the score: the player's place among everyone who played that day, how the scores are spread, and what the
  others got on average for each of the three words.
- **Past days.** A day that was missed can be played at any time. It shows how the player would have placed among those who were
  there, without changing that day's scores. Any word played before can be opened again with its whole tree. Words still to come are never shown.
- **Rematches.** A word comes back once all the others have been used, and any past day can be played again. The player's own
  best score for those words is then the one to beat. In the ranking of a day whose words have come back, players
  who had met them before are compared with one another, and newcomers with newcomers.
- **Yesterday's rarest find.** Once a day is over everywhere, the title page names the rarest answer that anyone found
  on it. A player who hasn't played that day sees only that it's hidden, and can go and try.
- **Sharing.** The result can be sent as text, or as a picture of the branches that were lit, without a word on it, so it spoils
  nothing. Phones open their own share menu; a computer copies the text and saves the picture.
- **Light and dark.** The page follows the device's setting until the player presses the moon or the sun at the top.

## The Hebrew edition

The rules are the same, with its own words, scores and rarities. What differs is in `public/js/he/rules.js`:

- A word counts with "the" in front of it, in the plural and in the feminine, and in full or short
  spelling (כוחל, כחל). A common word that only looks like one of those gets a plain no.
- A Hebrew root branches all at once, so its trees are broad rather than tall. A word earns its points in full from four steps on
  instead of six, and a hidden gem starts at 150 points.
- For most Hebrew words nobody can name a year, only the first books that have them. So what stands under a word is the
  Bible, the Mishnah and the Talmud, the Middle Ages or modern times, and only a modern word has its year.
- Words in other alphabets have their sound beside them in Hebrew letters.
- The page is laid out from right to left, and so is the tree. Every foreign word inside a Hebrew line
  is fenced off with invisible marks (`isolate`), so that it reads from left to right without moving the
  words and commas around it. The score chart stays left to right, like any number line.

## How rarity is measured

1. **Word statistics.** How often a word is used in its language (from wordfreq, which counts
   subtitles, books, news, Wikipedia and the web).
2. **Other players.** What share of past players found each word is blended in. After 30 players
   it counts as much as the statistics; after that, more. Each puzzle uses only days that are
   completely over, so everyone who plays a puzzle is scored alike. Players who had met one of the day's
   words before aren't counted, since they know the rare answers already.

The formula is in `public/js/game.js`.

## How the tree stays readable

During the round there's only what the player has been to, and a small tree is drawn larger.

After the round more of the tree grows, but only as much as can be read in comfort. What the player found always stays, as long as it can be
read at all, and the rarest and most surprising of the other words fill the room that's left, up to eight on a computer and six on a phone. The
list beside the tree has them all. Choosing one that isn't on the tree lets it grow there, and if the tree is too large then, others give up
their place: a branch comes away, sinks a little and fades, while the rest closes up. The first to go are those that nobody asked for, then the
ones asked for longest ago, and among equals the one without which the others have to move the least. `public/js/prune.js` does the choosing.

The tree is always on the screen, until the player enlarges it. Every answer stands on a plate of its own, and
the player's finds on one in the color of the tree. If it's a crowd, foreign words that are only a step between two others become
knots on the branch, which are words again once a word below them is chosen. If a tree is too tall, rows get flatter, and then the words
get a little smaller. Where words would touch, those of one row stand higher and lower by turns. If that isn't enough, words lose the line
below them, and at last some of them wait as a dot: foreign ones first, and the player's own finds last of all. A dot becomes a word again
where there's room, which is when the tree is enlarged or when the word is chosen in the list.

A branch gets thinner on its way down, is thicker the more hangs from it, and comes down in as wide an arc as it can without touching a
word or another branch. In a crowd all branches are thinner. `public/js/bough.js` draws them.

Under a foreign word are its language and a short translation, and a phone shows only the translation. Every word's card has both in
full. The numbers are at the top of `public/js/view.js`.

## Add or fix words

`public/js/en/words.js` and `public/js/he/words.js` have the main branches of each tree, with the cards, clues and tempting wrong
answers. The format is explained at the top of the English one. The main points:

- In a hint, each clue is marked with its answer, as in `{an eye in a wall = window}`. Other words that fit it just as well follow
  after a `~`, as in `{a metal that runs like water = quicksilver ~ mercury}`: they cost no leaf while that clue is open. They open in that order, one for each leaf
  that is lost.
- To accept another answer, add a line such as `+ oculus | English | ocular, oculist` under a tree. To rule out a common prefix, add
  one such as `/ uni- | ūnus | universe*`, with the words that count all the same at the end.
- A tempting wrong answer gets a line like `! coin = money | A nudge towards the right idea.` With `!!` in place of `!` it's a *false friend*,
  which the last chance offers as a wrong answer and the end of the round explains. Its note has to make sense by itself; a nudge
  that's only for the round can follow after ` // `. Every puzzle needs at least two false friends.
- A word spelled like one on the tree but meaning something else (a *twin*, such as *light* in *lunatic*) gets a line like
  `! light = lights | not heavy | Plain English light, the opposite of heavy: another word.` Both of two words on the tree count at once,
  and in Hebrew you can write the vowel marks on the forms that need them, as in `אֶלֶף` and `אָלֶף`.
- Every puzzle has one root. In Hebrew that should be a Semitic one, with borrowed words only as offshoots. A word made of two, like
  *window*, needs two trees, and they crowd the screen.
- Every English word on a tree needs its year or century in `en/dates.js`, and every Hebrew one the first books that have it in `he/dates.js`.

A change works right away. Run `npm test` afterwards: it names the line if something is wrong.
On Windows the development server sometimes stops when a file changes; just run `npm run dev` again.

`public/js/en/lexicon.js` holds the other 54,000 or so answers and all the frequencies, and
`public/js/en/plain.js` the common English words that only look like an answer or a misspelled one. They're made by a
tool, which you need to run after adding a tree, or changing a tree's indented lines:

    python -m venv .venv
    .venv\Scripts\pip install wordfreq
    .venv\Scripts\python tools\build_lexicon.py etymology.csv.gz

For a new English tree, also run `node tools/build_apart.mjs glove-wiki-gigaword-50.gz`, which measures how far apart in meaning its words
are: the game uses it to pick the most surprising words for clues and for the last chance. The top of that file says where to download the
data. Without it, the choice only goes by the other measures.

`etymology.csv.gz` (140 MB) is at https://github.com/droher/etymology-db/releases. If the tool
picks up a wrong word, add it to `tools/blocked.json` and run it again.

The Hebrew edition has no such database to draw on, so all its answers are written out in `words.js`.
Its tool only measures how common they are, and lists what the spelling rules let in, for checking:

    .venv\Scripts\python tools\build_lexicon_he.py --report review.txt

That takes a few minutes. While you're still writing, `--quick` measures the answers only, in a second.

Wrong guesses are saved, so you can see what players expected to count:

    npx wrangler d1 execute SCORES --remote --command "SELECT lang, misses FROM results"

Words are used three a day, in order, and start over when they run out. Add new ones at the end only, so that every
past day keeps its words. Keep the total a multiple of three; leftovers are never shown.

## Put it online, for free

Everything here fits Cloudflare's free plan: 100,000 server requests a day, where one finished game
uses two, and the pages themselves don't count. Past the daily limit the scoreboard stops until
midnight UTC; nothing is charged unless you choose a paid plan yourself. The game doesn't use any
other service, account or key.

1. Create a free [Cloudflare account](https://dash.cloudflare.com/sign-up).
2. In `wrangler.jsonc`, take out `database_id`: that one belongs to the original game.
3. Run `npm run deploy`. It opens a browser to sign in, publishes the game, creates the
   database, and prints the game's address.
4. Optional: in the Cloudflare dashboard, connect the Worker to the GitHub repository with
   `npm run deploy` as the deploy command. After that, every push updates the game.

## What's where

| File | What it does |
|---|---|
| `public/js/en/`, `public/js/he/` | One folder for each language of the game, with these files: |
| `… words.js` | The word trees, edited by hand |
| `… dates.js` | When each word of that language is first known from |
| `… text.js` | Everything the page says |
| `… rules.js` | The languages, their families and ages, and how words of this language are put together |
| `… places.js` | Where each language was spoken, for the map |
| `… lexicon.js` | Word frequencies, and more answers, made by the tool |
| `… plain.js` | Common words that get a plain no, made by the tool |
| `… known.js` | Which words exist at all, so that a slip of the finger costs nothing; made by `tools/build_known.py` |
| `en/apart.js` | How far apart in meaning the English words are, made by `tools/build_apart.mjs` |
| `en/say.js` | Writes foreign words as they sound |
| `public/js/game.js` | Rules and scoring, used by both the page and the server |
| `public/js/judge.js` | Says what becomes of a guess: what a wrong one costs, and what can be said about it |
| `public/js/chance.js` | Chooses the three words of the last chance |
| `public/js/spelling.js` | Finds the word a misspelled guess was meant to be |
| `public/js/keyboard.js` | Puts letters right that were typed with the keyboard in the other language |
| `public/js/days.js` | Works out which days the player missed, what they got for the others, how they placed, and rematches |
| `public/js/main.js` | Runs the game from title to results |
| `public/js/learn.js` | Runs the "How to play" lesson; its words are in `text.js` and `LEARN` in `words.js` |
| `public/js/view.js` | Draws and animates the tree |
| `public/js/bough.js` | The shape of a branch |
| `public/js/prune.js` | Which words stand on the tree after a round, and which make room for another |
| `public/js/ages.js` | Works out how old each word is, and which row of the drawing it stands in |
| `public/js/ground.js`, `atlas.js`, `land.js` | The map behind the tree, with the heat of the places the words come from. The outlines were made with `tools/build_map.mjs` |
| `public/js/leaves.js` | The player's five leaves, and which of the two they grow on today |
| `public/js/radish.js`, `owls.js` | The radish of odd days, and the nest of owls of even ones |
| `public/js/fall.js`, `flight.js` | The leaves that fall across the page, and how the air carries them |
| `public/js/picture.js` | The picture of a result, for sharing |
| `public/js/sound.js` | Makes the sounds |
| `public/js/playtest.js` | The playtest bar, on localhost only |
| `public/preview.png`, `preview-he.png` | What messaging apps show beside a link, made with `tools/preview.html` |
| `public/he.html` | The address Hebrew results are shared with; it goes straight on to the game |
| `worker/index.js` | Records finished games, returns the day's scores and averages, what past players found, and the rarest find of a day that's over |
| `tools/` | Makes the files above that say so |
| `migrations/` | The database tables. The ones ending in `_seven` are from when a day had seven words |
| `drafts/` | Things that were tried and aren't in the game |

The server works out each score from the moves, so a made-up score is refused. The answers
are still in the page, so someone determined could look them up.

## Licences

The code is under the MIT License (see `LICENSE`): free to use, change and share.

Fonts: Gentium Plus (cut down and renamed, as its licence asks), Alegreya Sans, and for Hebrew and Arabic
Frank Ruhl Libre, Assistant and Noto Naskh Arabic, all under the SIL Open Font License, included in `public/fonts`.

The outlines on the map are from [Natural Earth](https://www.naturalearthdata.com), which is in the public domain.

The distances in meaning in `en/apart.js` were worked out from [GloVe](https://nlp.stanford.edu/projects/glove/) word vectors (Pennington,
Socher and Manning), which are in the public domain.

Word data: families adapted from [Wiktionary](https://en.wiktionary.org) through
[etymology-db](https://github.com/droher/etymology-db), and frequencies from
[wordfreq](https://github.com/rspeer/wordfreq). Both are under Creative Commons Attribution-ShareAlike,
so `lexicon.js`, `plain.js` and `known.js` are too, and the credit on the results page has to stay. The cards in `words.js` were
written for this game and checked against Wiktionary and other dictionaries; they say so when
scholars aren't sure. The Hebrew ones were checked against Klein's etymological dictionary, the Hebrew and
English Wiktionary, Jastrow and Balashon.
