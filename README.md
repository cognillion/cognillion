# Cognillion

**Play it: https://cognillion.cognillion.workers.dev**

A daily game of word origins, in English and in Hebrew. You get seven words, one at a time, from *king* to
*courage*, or from מכחול to לחמנייה. Name any word of the same language that shares its roots: an offshoot, or the unlikeliest cousin you
can think of. Each right answer travels up the family tree to the closest common ancestor, pauses, and
comes back down to the word you guessed. The roads you travel often grow thick, like old branches, and
the journeys along them get quicker.

New to it? **How to play** on the title page is a short lesson that starts with the mouse in your *muscle*.

After each word the whole tree of answers grows in about three seconds, beside a list of the answers
with the rarest on top. Choose any word, on the tree or in the list, to see its branch and read about it.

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

To start today's game again, open the browser console and run `localStorage.clear()`.

## Rules

- **The clock starts with your first right answer**, for each word. Until then you can try anything:
  a miss costs nothing and starts nothing.
- Then you have 60 seconds, and one more for every 20 points you earn, so it takes many easy answers to
  win as much time as one good one. The clock never goes past 60: time won only refills what was used. The clock stops while the tree is moving, and while you read a note.
- **Answers are English words**, or Hebrew words in the Hebrew edition. A guess is only ever taken as English: *muse* is never mistaken for a
  Danish mouse. Latin, Greek and the rest are on the tree, in purple, to show how the English words hang together,
  each with a short translation. During a round, a translation that would give away an answer is left
  out until you find that answer.
- A word that's already on the tree earns nothing, neither points nor time. The game says so and
  points to it.
- With 30 seconds left on a word, its hint appears by itself, so asking for it can never be the best move. It never contains an answer.
- **Help.** After four wrong answers in a row, a button offers to uncover the puzzle word's own line, up to
  its oldest roots. After three more, it offers one of the answers, an easy one on a branch that isn't up yet, and
  so on. Whatever is uncovered earns no points and no time.
- **Spelling.** A single slip that can only be one word counts as that word: *vigilent* is *vigilant*. For
  two slips in a long word, or one that only sounds right (*fonetic*), the game asks "Did you mean…?".
  A real word is never taken for a slip, so nobody is handed an answer they weren't after.
- **Foreign words are written as they sound**: *okw-* for *h₃ekʷ-, *autopsia* for αὐτοψία. The real spelling stands
  beside it where there's room, and on the word's card. You can hear a relative without knowing any Greek.
- **Two fingers enlarge the tree** on a touch screen, up to four times. The mouse wheel does it on a computer.
- **Color is distance.** Teal words are a few steps from the puzzle word, rust-colored ones far away.
  The game leaves that for the player to work out.
- **Rarity times distance.** A word is worth 10 to 200 points by how rare it is. That shrinks to a
  quarter for a word one step from the puzzle word (*escapism* for *escape*), and counts in full from six steps on.
  Plurals of the puzzle word earn nothing.
- **Words built on another word** (*windmill* on *wind*) are easy to think of by the dozen, so they
  count as one step away, however far they are.
- **Common prefixes and suffixes earn nothing**, and neither do words that only share one: not
  *uniform* for *onion*, for instance. The game says so.
- **Cards.** A word with a card of its own is worth 50 more, and joins your collection.
- **Tiers.** By what it's worth all told, an answer is a hidden gem (185 points and up), rare (150),
  uncommon (105) or familiar. Leaves on the tree show the same, from four down to one.
- Tempting wrong answers get an explanation instead of a plain no.
- Common endings are understood (*autopsies*, *watched*). Accents and capitals don't matter.
- Letters typed with the keyboard in the other language are put right: `akuo` becomes שלום.

## The Hebrew edition

The rules are the same, with its own words, scores and rarities. What differs is in `public/js/he/rules.js`:

- A word counts with "the" in front of it, in the plural and in the feminine, and in full or short
  spelling (כוחל, כחל). A common word that only looks like one of those gets a plain no.
- A Hebrew root branches all at once, so its trees are broad rather than tall, and a word earns its
  points in full from four steps on instead of six.
- Words in other alphabets have their sound beside them in Hebrew letters.
- The page is laid out from right to left, and so is the tree. Every foreign word inside a Hebrew line
  is fenced off with invisible marks (`isolate`), so that it reads from left to right without moving the
  words and commas around it. The score chart stays left to right, like any number line.

It has seven words so far, so they come back every day until more are added.

## How rarity is measured

1. **Word statistics.** How often a word is used in its language (from wordfreq, which counts
   subtitles, books, news, Wikipedia and the web).
2. **Other players.** What share of past players found each word is blended in. After 30 players
   it counts as much as the statistics; after that, more. Each puzzle uses only days that are
   completely over, so everyone who plays a puzzle is scored alike.

The formula is in `public/js/game.js`.

## How the tree of answers stays readable

It shows the player's own finds first, then as many of the other words with cards as fit at once without
drawing the tree smaller than 76% (words about 15 pixels high), or 64% on a phone. The rest are in the
list. Choosing one adds it to the tree, and the least rare words make room if they have to. "Back to the
whole tree" puts everything back.

Under a foreign word are its language and a short translation. Words you could answer with have neither, and a
phone shows only the translation. Every word's card has both in full. The numbers are at the top of
`public/js/view.js`.

## Add or fix words

`public/js/en/words.js` and `public/js/he/words.js` have the main branches of each tree, with the cards, hints and tempting wrong
answers; the format is explained at the top of the English one. To accept another answer, add a line such as
`+ oculus | English | ocular, oculist` under a tree. To rule out a common prefix, add one such as
`/ uni- | ūnus | universe*`, with the words that count all the same at the end. `drafts/words-v2.js` has the old word list, for ideas.
A word spelled like one on the tree but meaning something else (a *twin*, such as *light* in *lunatic*) gets a line like
`! light = lights | not heavy | Plain English light, the opposite of heavy: another word.` The game then asks which was meant. Both of two
words on the tree count at once, and in Hebrew you can write the vowel marks on the forms that need them, as in `אֶלֶף` and `אָלֶף`.
Give every puzzle one root: a word made of two, like *window*, needs two trees, and they crowd the screen. It works right away. Run `npm test` afterwards: it names the line if something is wrong.
On Windows the development server sometimes stops when a file changes; just run `npm run dev` again.

`public/js/en/lexicon.js` holds the other 22,000 or so answers and all the frequencies, and
`public/js/en/plain.js` the common English words that only look like an answer or a misspelled one. They're made by a
tool, which you need to run after adding a tree, or changing a tree's indented lines:

    python -m venv .venv
    .venv\Scripts\pip install wordfreq
    .venv\Scripts\python tools\build_lexicon.py etymology.csv.gz

`etymology.csv.gz` (140 MB) is at https://github.com/droher/etymology-db/releases. If the tool
picks up a wrong word, add it to `tools/blocked.json` and run it again.

The Hebrew edition has no such database to draw on, so all its answers are written out in `words.js`.
Its tool only measures how common they are, and lists what the spelling rules let in, for checking:

    .venv\Scripts\python tools\build_lexicon_he.py --report review.txt

Wrong guesses are saved, so you can see what players expected to count:

    npx wrangler d1 execute SCORES --remote --command "SELECT lang, misses FROM results"

Words are used seven a day, in order, and start over when they run out. Keep the total a
multiple of seven; leftovers are never shown.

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
| `… text.js` | Everything the page says |
| `… rules.js` | Every language's family, which decides its sound, and how words of this language are put together |
| `… lexicon.js` | Word frequencies, and more answers, made by the tool |
| `… plain.js` | Common words that get a plain no, made by the tool |
| `public/js/en/say.js` | Writes foreign words as they sound, for the English edition |
| `public/js/spelling.js` | Finds the word a misspelled guess was meant to be |
| `public/js/keyboard.js` | Puts letters right that were typed with the keyboard in the other language |
| `public/js/colours.js` | The colors that show distance |
| `public/js/game.js` | Rules and scoring, used by both the page and the server |
| `public/js/view.js` | Draws and animates the tree |
| `public/js/sound.js` | Makes the sounds |
| `public/js/learn.js` | Runs the "How to play" lesson; its words are in `text.js` and `LEARN` in `words.js` |
| `public/js/main.js` | Runs the game from title to results |
| `worker/index.js` | Records finished games, returns the day's scores and what past players found |
| `tools/` | Builds each `lexicon.js` and `plain.js` |
| `migrations/` | The database tables |

The server works out each score from the guesses, so a made-up score is refused. The answers
are still in the page, so someone determined could look them up.

## Licences

The code is under the MIT License (see `LICENSE`): free to use, change and share.

Fonts: Gentium Plus (cut down and renamed, as its licence asks), Alegreya Sans, and for Hebrew and Arabic
Frank Ruhl Libre, Assistant and Noto Naskh Arabic, all under the SIL Open Font License, included in `public/fonts`.

Word data: families adapted from [Wiktionary](https://en.wiktionary.org) through
[etymology-db](https://github.com/droher/etymology-db), and frequencies from
[wordfreq](https://github.com/rspeer/wordfreq). Both are under Creative Commons Attribution-ShareAlike,
so `lexicon.js` and `plain.js` are too, and the credit on the results page has to stay. The cards in `words.js` were
written for this game and checked against Wiktionary and other dictionaries; they say so when
scholars aren't sure. The Hebrew ones were checked against Klein's etymological dictionary, the Hebrew and
English Wiktionary, Jastrow and Balashon.
