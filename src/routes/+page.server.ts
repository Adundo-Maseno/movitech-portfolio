import type { PageServerLoad } from './$types';
import { asc, desc, eq } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { articles, projects, siteSettings } from '$lib/server/db/schema';

export const load: PageServerLoad = async ({ platform, setHeaders }) => {
	const db = await getDb(platform);

	const [projectRows, articleRows, settingsRows] = await Promise.all([
		db
			.select({
				slug: projects.slug,
				title: projects.title,
				clientOrOrg: projects.clientOrOrg,
				category: projects.category,
				year: projects.year,
				impactMetric: projects.impactMetric,
				stackJson: projects.stackJson,
				liveUrl: projects.liveUrl,
				imageUrl: projects.imageUrl,
				featured: projects.featured
			})
			.from(projects)
			.where(eq(projects.published, 1))
			.orderBy(asc(projects.sortOrder)),
		db
			.select({
				slug: articles.slug,
				title: articles.title,
				topic: articles.topic,
				readingTimeMin: articles.readingTimeMin,
				publishedAt: articles.publishedAt
			})
			.from(articles)
			.where(eq(articles.published, 1))
			.orderBy(desc(articles.publishedAt))
			.limit(4),
		db.select().from(siteSettings)
	]);

	setHeaders({
		'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=3600'
	});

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
