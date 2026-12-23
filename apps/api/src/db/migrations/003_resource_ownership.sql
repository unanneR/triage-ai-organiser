ALTER TABLE notes ADD COLUMN user_id TEXT REFERENCES users(id) ON DELETE CASCADE;
ALTER TABLE goals ADD COLUMN user_id TEXT REFERENCES users(id) ON DELETE CASCADE;
ALTER TABLE job_opportunities ADD COLUMN user_id TEXT REFERENCES users(id) ON DELETE CASCADE;
ALTER TABLE action_items ADD COLUMN user_id TEXT REFERENCES users(id) ON DELETE CASCADE;
ALTER TABLE reminders ADD COLUMN user_id TEXT REFERENCES users(id) ON DELETE CASCADE;
ALTER TABLE calendar_blocks ADD COLUMN user_id TEXT REFERENCES users(id) ON DELETE CASCADE;

CREATE INDEX notes_user_created_idx ON notes(user_id, created_at DESC);
CREATE INDEX action_items_user_status_idx ON action_items(user_id, status, due_at);
CREATE INDEX goals_user_created_idx ON goals(user_id, created_at DESC);
CREATE INDEX jobs_user_created_idx ON job_opportunities(user_id, created_at DESC);
