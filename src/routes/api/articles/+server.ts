import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { desc, eq } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { articles } from '$lib/server/db/schema';

export const GET: RequestHandler = async ({ platform }) => {
	const db = await getDb(platform);
	const rows = await db
		.select()
		.from(articles)
		.where(eq(articles.published, 1))
		.orderBy(desc(articles.publishedAt));

	return json(rows);
};
