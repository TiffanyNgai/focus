-- Added for moods, satisfaction ratings and reactions. Existing rows keep their values and get NULL here.
ALTER TABLE sessions ADD COLUMN mood TEXT;
ALTER TABLE sessions ADD COLUMN rating TEXT;
ALTER TABLE messages ADD COLUMN reacted INTEGER NOT NULL DEFAULT 0;
