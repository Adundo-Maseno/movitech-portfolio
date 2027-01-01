import { sqliteTable, text, integer, index } from 'drizzle-orm/sqlite-core';

export const projects = sqliteTable(
	'projects',
	{
		id: integer('id').primaryKey({ autoIncrement: true }),
		slug: text('slug').notNull().unique(),
		title: text('title').notNull(),
		clientOrOrg: text('client_or_org').notNull(),
		category: text('category').notNull(), // 'data-bi' | 'ai-automation' | 'systems-security' | 'web-apps'
		year: text('year').notNull(),
		summary: text('summary').notNull(),
		problem: text('problem').notNull(),
		solution: text('solution').notNull(),
		impactMetric: text('impact_metric').notNull(),
		stackJson: text('stack_json').notNull().default('[]'),
		repoUrl: text('repo_url'),
		liveUrl: text('live_url'),
		imageUrl: text('image_url'),
		uiFragmentType: text('ui_fragment_type'), // 'rfp-hunter' | 'uic-validator' | 'county-bi' | 'loan-pwa' | null
		featured: integer('featured').notNull().default(0),
		sortOrder: integer('sort_order').notNull().default(0),
		published: integer('published').notNull().default(1),
		createdAt: integer('created_at').notNull(),
		updatedAt: integer('updated_at').notNull()
	},
	(table) => [index('idx_projects_published_sort').on(table.published, table.sortOrder)]
);

export const articles = sqliteTable(
	'articles',
	{
		id: integer('id').primaryKey({ autoIncrement: true }),
		slug: text('slug').notNull().unique(),
		title: text('title').notNull(),
		excerpt: text('excerpt').notNull(),
		bodyMarkdown: text('body_markdown').notNull(),
		topic: text('topic').notNull(),
		readingTimeMin: integer('reading_time_min').notNull().default(4),
		published: integer('published').notNull().default(1),
		publishedAt: integer('published_at').notNull(),
		updatedAt: integer('updated_at').notNull()
	},
	(table) => [index('idx_articles_published_date').on(table.published, table.publishedAt)]
);

export const inquiries = sqliteTable(
	'inquiries',
	{
		id: integer('id').primaryKey({ autoIncrement: true }),
		name: text('name').notNull(),
		email: text('email').notNull(),
		organization: text('organization'),
		inquiryType: text('inquiry_type').notNull(), // 'consulting' | 'hiring' | 'speaking' | 'general'
		budgetOrScope: text('budget_or_scope'),
		message: text('message').notNull(),
		calculatorContextJson: text('calculator_context_json'),
		status: text('status').notNull().default('new'), // 'new' | 'read' | 'replied' | 'archived'
		createdAt: integer('created_at').notNull()
	},
	(table) => [index('idx_inquiries_status_created').on(table.status, table.createdAt)]
);

export const siteSettings = sqliteTable('site_settings', {
	key: text('key').primaryKey(),
	value: text('value').notNull(),
	updatedAt: integer('updated_at').notNull()
});

export const adminUsers = sqliteTable('admin_users', {
	id: integer('id').primaryKey({ autoIncrement: true }),
	email: text('email').notNull().unique(),
	passwordHash: text('password_hash').notNull(),
	displayName: text('display_name').notNull(),
	createdAt: integer('created_at').notNull()
});

export const adminSessions = sqliteTable(
	'admin_sessions',
	{
		id: text('id').primaryKey(),
		userId: integer('user_id')
			.notNull()
			.references(() => adminUsers.id, { onDelete: 'cascade' }),
		expiresAt: integer('expires_at').notNull(),
		createdAt: integer('created_at').notNull()
	},
	(table) => [index('idx_admin_sessions_expires').on(table.expiresAt)]
);

export type Project = typeof projects.$inferSelect;
export type NewProject = typeof projects.$inferInsert;
export type Article = typeof articles.$inferSelect;
export type NewArticle = typeof articles.$inferInsert;
export type Inquiry = typeof inquiries.$inferSelect;
export type NewInquiry = typeof inquiries.$inferInsert;
