CREATE TABLE notes (
  id TEXT PRIMARY KEY,
  raw_text TEXT NOT NULL,
  summary TEXT NOT NULL,
  context_tag TEXT NOT NULL CHECK (context_tag IN ('work','life','study','side-project')),
  created_at TEXT NOT NULL
);

CREATE VIRTUAL TABLE notes_fts USING fts5(
  summary, raw_text, content='notes', content_rowid='rowid'
);
CREATE TRIGGER notes_ai AFTER INSERT ON notes BEGIN
  INSERT INTO notes_fts(rowid, summary, raw_text) VALUES (new.rowid, new.summary, new.raw_text);
END;
CREATE TRIGGER notes_ad AFTER DELETE ON notes BEGIN
  INSERT INTO notes_fts(notes_fts, rowid, summary, raw_text) VALUES ('delete', old.rowid, old.summary, old.raw_text);
END;
CREATE TRIGGER notes_au AFTER UPDATE ON notes BEGIN
  INSERT INTO notes_fts(notes_fts, rowid, summary, raw_text) VALUES ('delete', old.rowid, old.summary, old.raw_text);
  INSERT INTO notes_fts(rowid, summary, raw_text) VALUES (new.rowid, new.summary, new.raw_text);
END;

CREATE TABLE goals (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  horizon TEXT NOT NULL CHECK (horizon IN ('short_term','yearly')),
  target_date TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','paused','completed')),
  confirmed_path_id TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE goal_paths (
  id TEXT PRIMARY KEY,
  goal_id TEXT NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
  summary TEXT NOT NULL,
  steps_json TEXT NOT NULL,
  confirmed INTEGER NOT NULL DEFAULT 0 CHECK (confirmed IN (0,1)),
  created_at TEXT NOT NULL
);

CREATE TABLE ai_settings (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  provider TEXT NOT NULL CHECK (provider IN ('openai','anthropic','gemini','local_compat')),
  model TEXT NOT NULL,
  base_url TEXT,
  api_key_ref TEXT,
  updated_at TEXT NOT NULL
);

CREATE TABLE job_opportunities (
  id TEXT PRIMARY KEY,
  company TEXT NOT NULL,
  role_title TEXT NOT NULL,
  source_url TEXT,
  deadline_at TEXT,
  requirements_json TEXT NOT NULL DEFAULT '[]',
  fit_notes TEXT,
  stage TEXT NOT NULL DEFAULT 'saved' CHECK (stage IN ('saved','tailoring','applied','assessment','interview','archived')),
  created_at TEXT NOT NULL
);

CREATE TABLE action_items (
  id TEXT PRIMARY KEY,
  note_id TEXT REFERENCES notes(id) ON DELETE SET NULL,
  goal_id TEXT REFERENCES goals(id) ON DELETE SET NULL,
  job_id TEXT REFERENCES job_opportunities(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  owner TEXT,
  due_at TEXT,
  status TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo','in_progress','done')),
  priority_score REAL NOT NULL DEFAULT 0,
  estimated_minutes INTEGER NOT NULL DEFAULT 30 CHECK (estimated_minutes > 0),
  mode_affinity TEXT NOT NULL DEFAULT 'work' CHECK (mode_affinity IN ('work','life','study','side-project')),
  source_ref TEXT,
  is_staged INTEGER NOT NULL DEFAULT 1 CHECK (is_staged IN (0,1)),
  completed_at TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE reminders (
  id TEXT PRIMARY KEY,
  action_item_id TEXT REFERENCES action_items(id) ON DELETE CASCADE,
  job_id TEXT REFERENCES job_opportunities(id) ON DELETE CASCADE,
  trigger_at TEXT NOT NULL,
  channel TEXT NOT NULL DEFAULT 'in_app' CHECK (channel IN ('in_app','email','push')),
  state TEXT NOT NULL DEFAULT 'pending' CHECK (state IN ('pending','fired','snoozed','dismissed')),
  CHECK (action_item_id IS NOT NULL OR job_id IS NOT NULL)
);

CREATE TABLE calendar_blocks (
  id TEXT PRIMARY KEY,
  action_item_id TEXT REFERENCES action_items(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  starts_at TEXT NOT NULL,
  ends_at TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'local' CHECK (source IN ('local','external_sync')),
  locked INTEGER NOT NULL DEFAULT 0 CHECK (locked IN (0,1))
);

CREATE TABLE mode_profile (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  mode TEXT NOT NULL CHECK (mode IN ('procrastination','tight_schedule','priority','work','life')),
  priority_criterion TEXT NOT NULL DEFAULT 'deadline' CHECK (priority_criterion IN ('deadline','impact','unblock')),
  updated_at TEXT NOT NULL
);
