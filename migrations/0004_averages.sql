-- What a day's players got for each of its three words, added up as results come in, so that a player can see which word
-- they did well on. One row a day for each language, and one more for players who had met the words before.
CREATE TABLE averages (
  lang TEXT NOT NULL,
  day INTEGER NOT NULL,
  again INTEGER NOT NULL, -- as in results
  players INTEGER NOT NULL,
  word1 INTEGER NOT NULL, -- points
  word2 INTEGER NOT NULL,
  word3 INTEGER NOT NULL,
  PRIMARY KEY (lang, day, again)
) WITHOUT ROWID;
