-- Words are played for leaves now, no longer against a clock, so scores from before can't be compared with scores from after.
-- What people found goes on counting: it's in "finds", which stays as it is.
DELETE FROM results;
DELETE FROM tally;
DELETE FROM averages;
DELETE FROM rarest;
DELETE FROM crowd;
