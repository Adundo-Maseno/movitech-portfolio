CREATE TABLE IF NOT EXISTS projects (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	slug TEXT NOT NULL UNIQUE,
	title TEXT NOT NULL,
	client_or_org TEXT NOT NULL,
	category TEXT NOT NULL,
	year TEXT NOT NULL,
	summary TEXT NOT NULL,
	problem TEXT NOT NULL,
	solution TEXT NOT NULL,
	impact_metric TEXT NOT NULL,
	stack_json TEXT NOT NULL DEFAULT '[]',
	repo_url TEXT,
	live_url TEXT,
	image_url TEXT,
	ui_fragment_type TEXT,
	featured INTEGER NOT NULL DEFAULT 0,
	sort_order INTEGER NOT NULL DEFAULT 0,
	published INTEGER NOT NULL DEFAULT 1,
	created_at INTEGER NOT NULL,
	updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_projects_published_sort ON projects(published, sort_order);

CREATE TABLE IF NOT EXISTS articles (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	slug TEXT NOT NULL UNIQUE,
	title TEXT NOT NULL,
	excerpt TEXT NOT NULL,
	body_markdown TEXT NOT NULL,
	topic TEXT NOT NULL,
	reading_time_min INTEGER NOT NULL DEFAULT 4,
	published INTEGER NOT NULL DEFAULT 1,
	published_at INTEGER NOT NULL,
	updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_articles_published_date ON articles(published, published_at);

CREATE TABLE IF NOT EXISTS inquiries (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	name TEXT NOT NULL,
	email TEXT NOT NULL,
	organization TEXT,
	inquiry_type TEXT NOT NULL,
	budget_or_scope TEXT,
	message TEXT NOT NULL,
	calculator_context_json TEXT,
	status TEXT NOT NULL DEFAULT 'new',
	created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_inquiries_status_created ON inquiries(status, created_at);

CREATE TABLE IF NOT EXISTS site_settings (
	key TEXT PRIMARY KEY,
	value TEXT NOT NULL,
	updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS admin_users (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	email TEXT NOT NULL UNIQUE,
	password_hash TEXT NOT NULL,
	display_name TEXT NOT NULL,
	created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS admin_sessions (
	id TEXT PRIMARY KEY,
	user_id INTEGER NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
	expires_at INTEGER NOT NULL,
	created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_admin_sessions_expires ON admin_sessions(expires_at);
