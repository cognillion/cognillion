-- The rarest thing anyone found each day, kept up to date as results come in, so that showing it costs one row.
-- Each player counts once, with the best answer they had: `players` is how many of them had this one.
CREATE TABLE rarest (
  lang TEXT NOT NULL,
  day INTEGER NOT NULL,
  word TEXT NOT NULL,    -- the puzzle word
  node TEXT NOT NULL,    -- what they found, as in results.finds
  points INTEGER NOT NULL,
  players INTEGER NOT NULL,
  PRIMARY KEY (lang, day)
) WITHOUT ROWID;
