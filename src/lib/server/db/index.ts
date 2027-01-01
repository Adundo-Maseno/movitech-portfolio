import { drizzle as drizzleD1 } from 'drizzle-orm/d1';
import type { BaseSQLiteDatabase } from 'drizzle-orm/sqlite-core';
import { count } from 'drizzle-orm';
import * as schema from './schema';
import { SEED_ARTICLES, SEED_PROJECTS, SEED_SETTINGS } from './seed-data';
import { hashPassword } from '../auth';

export type AppDatabase = BaseSQLiteDatabase<'sync' | 'async', unknown, typeof schema>;

const DDL_STATEMENTS = [
	`CREATE TABLE IF NOT EXISTS projects (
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
	);`,
	`CREATE INDEX IF NOT EXISTS idx_projects_published_sort ON projects(published, sort_order);`,
	`CREATE TABLE IF NOT EXISTS articles (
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
	);`,
	`CREATE INDEX IF NOT EXISTS idx_articles_published_date ON articles(published, published_at);`,
	`CREATE TABLE IF NOT EXISTS inquiries (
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
	);`,
	`CREATE INDEX IF NOT EXISTS idx_inquiries_status_created ON inquiries(status, created_at);`,
	`CREATE TABLE IF NOT EXISTS site_settings (
		key TEXT PRIMARY KEY,
		value TEXT NOT NULL,
		updated_at INTEGER NOT NULL
	);`,
	`CREATE TABLE IF NOT EXISTS admin_users (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		email TEXT NOT NULL UNIQUE,
		password_hash TEXT NOT NULL,
		display_name TEXT NOT NULL,
		created_at INTEGER NOT NULL
	);`,
	`CREATE TABLE IF NOT EXISTS admin_sessions (
		id TEXT PRIMARY KEY,
		user_id INTEGER NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
		expires_at INTEGER NOT NULL,
		created_at INTEGER NOT NULL
	);`,
	`CREATE INDEX IF NOT EXISTS idx_admin_sessions_expires ON admin_sessions(expires_at);`
];

let localDbPromise: Promise<AppDatabase> | null = null;
let d1Seeded = false;

async function ensureSeeded(db: AppDatabase, adminEmail?: string, adminPassword?: string) {
	// Upsert core seed projects by slug so newly added portfolio entries sync cleanly
	for (const project of SEED_PROJECTS) {
		await db
			.insert(schema.projects)
			.values(project)
			.onConflictDoUpdate({
				target: schema.projects.slug,
				set: {
					title: project.title,
					clientOrOrg: project.clientOrOrg,
					summary: project.summary,
					impactMetric: project.impactMetric,
					stackJson: project.stackJson,
					liveUrl: project.liveUrl,
					featured: project.featured,
					sortOrder: project.sortOrder
				}
			});
	}

	const [{ value: articleCount }] = await db.select({ value: count() }).from(schema.articles);
	if (articleCount === 0) {
		for (const article of SEED_ARTICLES) {
			await db.insert(schema.articles).values(article).onConflictDoNothing();
		}
	}

	const [{ value: settingsCount }] = await db.select({ value: count() }).from(schema.siteSettings);
	if (settingsCount === 0) {
		const now = Date.now();
		for (const s of SEED_SETTINGS) {
			await db
				.insert(schema.siteSettings)
				.values({ ...s, updatedAt: now })
				.onConflictDoNothing();
		}
	}

	const [{ value: adminCount }] = await db.select({ value: count() }).from(schema.adminUsers);
	if (adminCount === 0) {
		const email = adminEmail || 'moses@getmovitech.com';
		const password = adminPassword || 'MoviTech2027!';
		const passwordHash = await hashPassword(password);
		await db
			.insert(schema.adminUsers)
			.values({
				email,
				passwordHash,
				displayName: 'Moses Adundo',
				createdAt: Date.now()
			})
			.onConflictDoNothing();
	}
}

async function getLocalSqliteDb(adminEmail?: string, adminPassword?: string): Promise<AppDatabase> {
	if (!localDbPromise) {
		localDbPromise = (async () => {
			const [{ default: Database }, { drizzle }, fs, path] = await Promise.all([
				import('better-sqlite3'),
				import('drizzle-orm/better-sqlite3'),
				import('node:fs'),
				import('node:path')
			]);
			const dataDir = path.resolve(process.cwd(), '.data');
			fs.mkdirSync(dataDir, { recursive: true });
			const sqlite = new Database(path.join(dataDir, 'movitech.sqlite'));
			sqlite.pragma('journal_mode = WAL');
			sqlite.pragma('foreign_keys = ON');
			for (const stmt of DDL_STATEMENTS) {
				sqlite.exec(stmt);
			}
			const db = drizzle(sqlite, { schema }) as unknown as AppDatabase;
			await ensureSeeded(db, adminEmail, adminPassword);
			return db;
		})();
	}
	return localDbPromise;
}

export async function getDb(platform?: App.Platform): Promise<AppDatabase> {
	if (platform?.env?.DB) {
		const d1 = platform.env.DB;
		const db = drizzleD1(d1, { schema }) as unknown as AppDatabase;
		if (!d1Seeded) {
			for (const stmt of DDL_STATEMENTS) {
				await d1.prepare(stmt).run();
			}
			await ensureSeeded(db, platform.env.ADMIN_EMAIL, platform.env.ADMIN_PASSWORD);
			d1Seeded = true;
		}
		return db;
	}
	return getLocalSqliteDb(platform?.env?.ADMIN_EMAIL, platform?.env?.ADMIN_PASSWORD);
}
