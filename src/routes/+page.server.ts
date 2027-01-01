import type { PageServerLoad } from './$types';
import { asc, desc, eq } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { articles, projects, siteSettings } from '$lib/server/db/schema';

export const load: PageServerLoad = async ({ platform }) => {
	const db = await getDb(platform);

	const [projectRows, articleRows, settingsRows] = await Promise.all([
		db.select().from(projects).where(eq(projects.published, 1)).orderBy(asc(projects.sortOrder)),
		db
			.select()
			.from(articles)
			.where(eq(articles.published, 1))
			.orderBy(desc(articles.publishedAt))
			.limit(4),
		db.select().from(siteSettings)
	]);

	const settings = Object.fromEntries(settingsRows.map((s) => [s.key, s.value]));

	return {
		projects: projectRows.map((p) => ({
			...p,
			stack: JSON.parse(p.stackJson || '[]') as string[]
		})),
		articles: articleRows,
		settings
	};
};
