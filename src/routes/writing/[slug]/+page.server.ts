import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { and, eq } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { articles } from '$lib/server/db/schema';

export const load: PageServerLoad = async ({ params, platform }) => {
	const db = await getDb(platform);
	const rows = await db
		.select()
		.from(articles)
		.where(and(eq(articles.slug, params.slug), eq(articles.published, 1)))
		.limit(1);

	if (rows.length === 0) {
		throw error(404, 'Article not found');
	}

	return { article: rows[0] };
};
