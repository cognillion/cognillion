# Cognillion

**Play it: https://cognillion.cognillion.workers.dev**

A daily game of word origins, in English and in Hebrew. You get three words, one at a time, from *king* to *alloy*, or from
מכחול to מסירה. For each of them there are a few questions: which of these three words grew from the same root? Every right answer lights the
way down the family tree, from the ancient root to that word, with a card about how it got there. Then comes the bonus: think of
one more relative yourself, for three times the points. A wrong answer costs a leaf, and you have five.

New to it? **How to play** on the title page, or the question mark at the top of any page, is a short lesson that starts with the mouse in your *muscle*.

When a word is over, the rest of its tree shows itself, beside a list of the answers with the rarest on top. Choose any word, on the tree or in the list, to see its branch and read about it.

## Play it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

    npm install      (first time only)
    npm run dev

Then open http://localhost:8787. Scores are kept in a test database on your computer.
If it asks whether to apply a migration, answer yes: that sets up the test database.

The title page has a button for each language. The first visit takes the first of the game's languages in
the browser's list of preferred languages (English if neither is there), and after that the game remembers. `/?lang=he` and `/?lang=en` open one directly.

The gear at the top of the page has the settings: how loud the game is, hard mode, and light or dark. On a narrow phone light and dark are only there.

The house at the top of the page goes back to the title page, to change the language for instance. The game
waits where you left it.

To try things out, use the playtest bar at the bottom of the page, which appears only on localhost. "Go" pretends that it's another
day and starts its words afresh; words come back after the last of them, on day 74 in English and day 25 in Hebrew. "Fill past days" plays the days before that one at
random, and makes up twelve players for the day before, in the database on your computer only. A pretended day has records of its
own, so your real ones stay as they are. "Real day", or reloading the page, goes back to today.

## Rules

- **Three to five questions.** Each shows three words, and one of them is family. The others are false friends, or come from the root of another
  tree. The right one is worth 50 to 75 points at once, 20 after one wrong answer and 10 after two. The questions are the same for everyone, and go
  from the easier relatives to the most surprising ones. After each there's a card, with the way to go on right above it. After two wrong answers nothing is left to choose, so the right one shows itself.
- **Quick answers earn more.** On the first try the right word is worth 75 points for five seconds, which is time to read the three words, and then
  a point less every second, down to 50. There it stops: being slow costs nothing. What it's worth now stands beside the word. After a wrong answer
  there's no clock, and none in the bonus. It stands still while the page is out of sight and while the player reads about a word of the tree, and
  leaving doesn't start it again.
- **What a wrong answer is instead.** A wrong word is told apart from the family right away: where it comes from, or why it only looks like it.
- **The bonus.** The last thing in a round is the only one that is typed: any other relative of the word, for three times what it's worth. The first
  clue is there from the start. The first right word ends the round.
- **Five leaves.** A wrong answer costs one, and in the bonus it turns into the next clue. The last clue tells the first letter and how long the word
  is. Everyone gets a try at the bonus, with one leaf at least. Whoever would rather have a clue than a leaf presses Clue.
  The leaves grow on a **seedling** that's stuck in the ground. For every answer a gardener's glove takes hold and pulls, and only when something
  gives does the player know: for a right one more of the root comes out, and with the last it's free, and for a wrong one a leaf comes off in the glove. The
  tree, the colors and the sounds wait for that. With the root free there's a bud above the leaves, which opens into a blossom when the bonus is right. The drawing is Codex's. All of this happens large, in the space below the answers, as long as there's
  nothing to read there. How the round stands is always to be seen beside the word: a twig with a bud for every question, which opens into a blossom with every right answer.
- **Give up.** One press ends the bonus. Nothing falls or buzzes: the whole tree shows itself, and what was found still counts.
- **Hard mode.** A switch among the settings. There's nothing to choose from then, and no clock: the player types every word, up to five from
  each root. Each is worth what it's worth by its rarity and distance, once. A wrong guess costs a leaf and brings a clue, but the first clue has to
  be paid for too, and a word that a card keeps back is only a gap. The leaves that are left are worth points if all five were found. A word that has been
  begun goes on as it is, and the change starts with the next one. Whoever plays all three words that way is compared only with others who did, and the
  result says so.
- **What costs nothing** in the bonus, and in hard mode: repeats, misspellings, words that nobody has heard of, single letters, more than one word at a time, a word that fits a clue
  but isn't the one it's about, and one that may well
  be family but isn't on the tree. The game says what the matter is. Only a real word from another family costs a leaf, and if it's on one
  of the other trees, the game says which root it comes from.
- **The same help for everyone.** The root, its language and its meaning are on the tree from the start. Where the meaning would give an answer
  away, a line about the root comes along with the first clue. No clue, note or translation gives
  away an answer. Where the card of a find names a word that's still to be found, it's kept back.
- **A word that a card keeps back is a clue.** It says Clue and what it costs: 20 points. Pressing it shows the word, which can then be typed in the
  bonus, for what it's worth once rather than three times. It waits among the clues until then. If one of the next questions is about the word, it says
  "soon" and can't be pressed.
- **Rarity times distance.** In the bonus a word is worth 10 to 200 points by how rare it is. That shrinks to a quarter for a word one step from the
  puzzle word (*escapism* for *escape*), and counts in full from six steps on. A word with a card of its own is worth 50 more, and every
  step on the way there 3. All of that is then taken three times.
- **Leaves are worth points.** At the end every leaf that's left is worth 20.
- **Hidden gems.** By what it's worth all told, before it's tripled, an answer is a hidden gem (185 points and up), rare (150), uncommon (105) or familiar.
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

- **It starts small and grows.** At first there's only the puzzle word. Before the first question the light comes down to it from its root, so
  everyone sees what the relatives have in common. Every find grows a branch of its own, and the rest of the family shows itself once the
  round is over. What's there is drawn as large as the screen allows.
- **A wrong answer shakes the tree**, and a leaf breaks off, turns to gold as it sways down, and in the bonus comes to rest as a new
  clue. If there's none left to give, it flutters down across the page as a real one would: `public/js/flight.js` works out how the air
  carries it. If the device is set to reduce motion, nothing shakes or falls.
- **The tree has the page.** The root is at the top, and every word below the one it came from, as large as there's room for. Nothing is
  drawn between the words but the branches. Under each English word stands the year or the century it's first known from. Dictionaries
  differ on many of those, so they're a good idea of a word's age and no more.
- **The card and the tree belong together.** The word that the card is about has a frame around it on the tree, during a round and after it.
- **Any word can be pressed at any time**, dots too, to read about it. During a round its card keeps back what would give an answer away, and says so.
  Pressing the word again puts the card away. Until somebody has done it once, rings on the tree show that it can be done.
- **Words on a phone don't get smaller than 16 pixels**, except on a few of the most crowded trees. Rather than shrink, a tree folds up: the old words
  that tell the least become dots on their branch, never those on the way to the word that's being read about. Pressing a dot unfolds it.
- **On a computer the ages of the world lie behind the tree**, the oldest at the top, each in a colour of its own and with its name and years at the
  side. Every word stands in its own age, so a word from the Bible is higher up than one from the Middle Ages, even if both came straight
  from the root. A phone or a tablet has no room to spare for that: there every word is one row below the one it came from.
- **The panel stands where reading starts:** left of the tree in languages written from left to right, and right of it in the others.
  From the top: the question, with the clock and the small twig beside the word, the three words or the box to type in, and below them the seedling, the card of the latest find, or the clues.
- **Every word says how old it is.** Its card tells since when it's known, and for many of them has a few words from an old book: a verse of
  the Bible, a line of the Mishnah or the Talmud, or one of Chaucer, Malory, Shakespeare or Pepys. In Hebrew that is the first book that
  has the word; in English it's an early use and seldom the very first, so the year stands beside it.
- **On a phone** the panel is below the tree. With the keyboard up there's no room for
  both, so the tree makes way: the box stays right above the keyboard, and the rest is for reading, with the word, its old forms and the leaves
  that are left in two lines at the top. **Guess** puts the keyboard away, so
  that the whole tree is there to see what became of it, and a tap in the box brings it back.
  Pressing the old forms puts the keyboard away. After a round the card is short until **More** is pressed, so that the words under it can be seen.
- **The tree has one color.** Where in the world a word comes from is told by the map.
- **The map lies behind the tree, faint and a little out of focus.** From the start of a round it's faintly colored, in a red that nothing on
  the tree has, where the words of the whole family come from. That's a clue for whoever pays attention, without any names. It keeps still.
- **A rare find shines.** All finds have the same colors, but over a rare word goes a glint of light, on the tree and on its card, while
  small sparks light up around it, and it keeps a golden rim. A hidden gem has more of both.
- **The light always goes the way history did:** from the root down to the word, never back, and the branches of that journey turn gold.
  The same light goes when a word is pressed after the round.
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
- A Hebrew root is easy to see in a word, so a native speaker would find its relatives at a glance. That's why every puzzle, or
  one of its relatives, was borrowed from Aramaic or Arabic: בסטה is a cousin of פשיטה, and סולטן of שלטון. The questions ask about
  those, and only about as many plain Hebrew relatives as it takes to make three. [docs/hebrew-words.md](docs/hebrew-words.md) lists
  which words are in, which are out, and why.
- A Hebrew root branches all at once, so its trees are broad rather than tall. A word earns its points in full from four steps on
  instead of six, and a hidden gem starts at 150 points.
- For most Hebrew words nobody can name a year, only the first books that have them. So what stands under a word is the
  Bible, the Mishnah and the Talmud, the Middle Ages or modern times, and only a modern word has its year. The card names the verse or the page.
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

Under a foreign word are its language and a short translation. Where there's no room for both the translation goes first, and the language stays
as long as it can. Every word's card has both in full, and the way the word came with the language of every step. The numbers are at the top of `public/js/view.js`.

## Add or fix words

`public/js/en/words.js` and `public/js/he/words.js` have the main branches of each tree, with the cards, clues and tempting wrong
answers. The format is explained at the top of the English one. The main points:

- In a hint, each clue is marked with its answer, as in `{an eye in a wall = window}`. Other words that fit it just as well follow
  after a `~`, as in `{a metal that runs like water = quicksilver ~ mercury}`: they cost no leaf while that clue is open. They open in that order, the first with the bonus and one more for each leaf
  that is lost in it.
- To accept another answer, add a line such as `+ oculus | English | ocular, oculist` under a tree. To rule out a common prefix, add
  one such as `/ uni- | ūnus | universe*`, with the words that count all the same at the end.
- A tempting wrong answer gets a line like `! coin = money | A nudge towards the right idea.` With `!!` in place of `!` it's a *false friend*,
  which the questions offer as a wrong answer. Its note has to make sense by itself; a nudge
  that's only for the round can follow after ` // `. Every puzzle needs at least two false friends.
- A word spelled like one on the tree but meaning something else (a *twin*, such as *light* in *lunatic*) gets a line like
  `! light = lights | not heavy | Plain English light, the opposite of heavy: another word.` Both of two words on the tree count at once,
  and in Hebrew you can write the vowel marks on the forms that need them, as in `אֶלֶף` and `אָלֶף`.
- Every puzzle has one root. A word made of two, like
  *window*, needs two trees, and they crowd the screen.
- Every English word on a tree needs its year or century in `en/dates.js`, and every Hebrew one the first books that have it in `he/dates.js`.
- The questions of a round are in `questions.js`: which relatives are asked about, the most surprising last, and two wrong answers for each.
  `node tools/build_questions.mjs en` (or `he`) adds the ones that are missing. Read what it chose.
- A few words from an old book go into `firsts.js`, one line for each word. They're not needed.

The page doesn't read these files, but small ones for each day in `public/data`, so that a phone has little to fetch. `npm run dev` and
`npm run deploy` make them. After a change while the game is running, run `npm run build`. Then run `npm test`: it names the line if something is
wrong. If it says that a letter is missing from the typefaces, run `tools/build_fonts.py`; the top of that file says how.
On Windows the development server sometimes stops when a file changes; just run `npm run dev` again.

`public/js/en/lexicon.js` holds the other 54,000 or so answers and all the frequencies, and
`public/js/en/plain.js` the common English words that only look like an answer or a misspelled one. They're made by a
tool, which you need to run after adding a tree, or changing a tree's indented lines:

    python -m venv .venv
    .venv\Scripts\pip install wordfreq
    .venv\Scripts\python tools\build_lexicon.py etymology.csv.gz

For a new English tree, also run `node tools/build_apart.mjs glove-wiki-gigaword-50.gz`, which measures how far apart in meaning its words
are: the game uses it to pick the most surprising words for clues and for questions. The top of that file says where to download the
data. Without it, the choice only goes by the other measures.

`etymology.csv.gz` (140 MB) is at https://github.com/droher/etymology-db/releases. If the tool
picks up a wrong word, add it to `tools/blocked.json` and run it again.

The Hebrew edition has no such database to draw on, so all its answers are written out in `words.js`.
Its tool only measures how common they are, and lists what the spelling rules let in, for checking:

    .venv\Scripts\python tools\build_lexicon_he.py --report review.txt

That takes a few minutes. While you're still writing, `--quick` measures the answers only, in a second.

Wrong guesses are saved, so you can see what players expected to count:

    npx wrangler d1 execute SCORES --remote --command "SELECT lang, misses FROM results"

Words are used three a day, in order, and start over when they run out. Once people play, add new ones at the end only, so that every
past day keeps its words. Hebrew trees that aren't puzzles are in `RESERVE`, at the end of `he/words.js`: they only tell where wrong answers come from. Keep the total a multiple of three; leftovers are never shown.

## Put it online, for free

Everything here fits Cloudflare's free plan: 100,000 server requests a day, where one finished game
uses two, and the pages themselves don't count. Past the daily limit the scoreboard stops until
midnight UTC; nothing is charged unless you choose a paid plan yourself. The game doesn't use any
other service, account or key.

1. Create a free [Cloudflare account](https://dash.cloudflare.com/sign-up).
2. In `wrangler.jsonc`, take out `database_id`: that one belongs to the original game.
3. Run `npm run deploy`. It opens a browser to sign in, publishes the game, creates the
   database, and prints the game's address.
4. Optional: in the Cloudflare dashboard, connect the Worker to the GitHub repository, with
   `npm run build` as the build command and `npx wrangler deploy` as the deploy command. After that, every push to `main` updates the game.
   Only a change to the database, a new file in `migrations/`, still needs `npm run deploy` from a computer.

## What's where

| File | What it does |
|---|---|
| `public/js/en/`, `public/js/he/` | One folder for each language of the game, with these files: |
| `… words.js` | The word trees, edited by hand |
| `… dates.js` | When each word of that language is first known from |
| `… questions.js` | The questions of each round and their wrong answers |
| `… firsts.js` | A few words from an old book for each word, for its card |
| `… text.js` | Everything the page says |
| `… rules.js` | The languages, their families and ages, and how words of this language are put together |
| `… places.js` | Where each language was spoken, for the map |
| `… lexicon.js` | Word frequencies, and more answers, made by the tool |
| `… plain.js` | Common words that get a plain no, made by the tool |
| `… lists.js` | Reads the two below, once somebody types |
| `… known.js` | Which words exist at all, so that a slip of the finger costs nothing; made by `tools/build_known.py` |
| `en/apart.js` | How far apart in meaning the English words are, made by `tools/build_apart.mjs` |
| `en/say.js` | Writes foreign words as they sound |
| `public/data/` | What the page fetches for a day, made by `tools/split.mjs` and not kept in git |
| `public/new/` | The new game, put together from `drafts/strangers-modes/` by `tools/build_new.mjs` and not kept in git |
| `public/_headers` | How long browsers may keep each kind of file |
| `public/js/game.js` | Rules and scoring, used by both the page and the server |
| `public/js/judge.js` | Says what becomes of a guess: what a wrong one costs, and what can be said about it |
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
| `public/js/leaves.js` | The player's five leaves, wherever they grow |
| `public/js/seedling.js` | The large scene below the answers: the seedling in the ground, and the glove that pulls it |
| `public/js/gauge.js` | The small twig beside the word, whose blossoms show how the round stands |
| `public/js/fall.js`, `flight.js` | The leaves that fall across the page, and how the air carries them |
| `public/js/picture.js` | The picture of a result, for sharing |
| `public/js/sound.js` | Makes the sounds |
| `public/js/playtest.js` | The playtest bar, on localhost only |
| `public/preview.png`, `preview-he.png` | What messaging apps show beside a link, made with `tools/preview.html` |
| `public/he.html` | The address Hebrew results are shared with; it goes straight on to the game |
| `worker/index.js` | Records finished games, returns the day's scores and averages, what past players found, and the rarest find of a day that's over |
| `tools/` | Makes the files above that say so. `tools/browser/` plays the new game, takes pictures and checks it |
| `CLAUDE.md`, `.claude/` | What an assistant has to know to work on the game, from any computer |
| `migrations/` | The database tables. The ones ending in `_seven` are from when a day had seven words |
| `drafts/` | Things that were tried, and the new game that's being made: `drafts/strangers-modes/`, online at `/new/` |

The server works out each score from the moves, so a made-up score is refused. The answers
are still in the page, so someone determined could look them up, and how long an answer took is what the page says.

## Licences

The code is under the MIT License (see `LICENSE`): free to use, change and share.

Fonts: Literata, Source Sans 3 and Noto Serif (both cut down and renamed), and for Hebrew and Arabic
Frank Ruhl Libre, Heebo and Noto Naskh Arabic, all under the SIL Open Font License, included in `public/fonts`.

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

The quotations in `en/firsts.js` are from Project Gutenberg's texts of Chaucer, Malory, Shakespeare, Milton, Pepys, the King James Bible and others, which are in
the public domain, and some from Wiktionary. Those in `he/firsts.js` are from the [Open Scriptures Hebrew Bible](https://github.com/openscriptures/morphhb)
(the text of the Westminster Leningrad Codex; the word list used for looking up verses is under CC BY 4.0), and from the Mishnah and the Talmud as found through
[Sefaria](https://www.sefaria.org), without vowel marks.
