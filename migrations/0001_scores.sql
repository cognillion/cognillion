-- Each language is a game of its own, with its own words, scores and rarities: 'en' or 'he'.

-- One row per player per day. The guesses are kept so that rarity can be worked out from what people really answer.
CREATE TABLE results (
  lang TEXT NOT NULL,
  day INTEGER NOT NULL,
  player TEXT NOT NULL,
  score INTEGER NOT NULL,
  guesses TEXT NOT NULL,
  finds TEXT NOT NULL,  -- what they found, as [["night","English|nightly"], ...]. ["night",""] means they played the word
  misses TEXT NOT NULL, -- guesses that weren't accepted: a ready-made list of words to consider adding
  PRIMARY KEY (lang, day, player)
) WITHOUT ROWID;

-- How many players got each score each day.
CREATE TABLE tally (
  lang TEXT NOT NULL,
  day INTEGER NOT NULL,
  score INTEGER NOT NULL,
  players INTEGER NOT NULL,
  PRIMARY KEY (lang, day, score)
) WITHOUT ROWID;

-- Finds added up per finished day.
CREATE TABLE finds (
  lang TEXT NOT NULL,
  word TEXT NOT NULL,
  node TEXT NOT NULL,
  day INTEGER NOT NULL,
  players INTEGER NOT NULL,
  PRIMARY KEY (lang, word, node, day)
) WITHOUT ROWID;
CREATE INDEX finds_day ON finds (day);

-- What past players found, frozen for each puzzle so that everyone that day is scored alike.
CREATE TABLE crowd (
  lang TEXT NOT NULL,
  day INTEGER NOT NULL,
  data TEXT NOT NULL,
  PRIMARY KEY (lang, day)
) WITHOUT ROWID;
