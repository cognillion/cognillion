-- The game went from seven words a day to three, so scores from before can't be compared with scores from after.
-- The old tables are kept under another name. What people found is still true of each word, so it goes on counting.

-- The last days hadn't been added up yet. They're filed under day 0, before the first of the new days.
INSERT OR IGNORE INTO finds (lang, word, node, day, players)
SELECT r.lang, json_extract(f.value, '$[0]'), json_extract(f.value, '$[1]'), 0, COUNT(*)
FROM results r, json_each(r.finds) f
WHERE r.day > COALESCE((SELECT MAX(day) FROM finds), 0)
GROUP BY 1, 2, 3;

ALTER TABLE results RENAME TO results_seven;
ALTER TABLE tally RENAME TO tally_seven;
ALTER TABLE crowd RENAME TO crowd_seven;

-- "again" is 1 for a player who had played any of the day's words before. They know some of the answers, so they are
-- compared with one another, and what they find says nothing about how rare a word is.
CREATE TABLE results (
  lang TEXT NOT NULL,
  day INTEGER NOT NULL,
  player TEXT NOT NULL,
  again INTEGER NOT NULL,
  score INTEGER NOT NULL,
  guesses TEXT NOT NULL,
  finds TEXT NOT NULL,
  misses TEXT NOT NULL,
  PRIMARY KEY (lang, day, player)
) WITHOUT ROWID;

CREATE TABLE tally (
  lang TEXT NOT NULL,
  day INTEGER NOT NULL,
  again INTEGER NOT NULL,
  score INTEGER NOT NULL,
  players INTEGER NOT NULL,
  PRIMARY KEY (lang, day, again, score)
) WITHOUT ROWID;

CREATE TABLE crowd (
  lang TEXT NOT NULL,
  day INTEGER NOT NULL,
  data TEXT NOT NULL,
  PRIMARY KEY (lang, day)
) WITHOUT ROWID;
