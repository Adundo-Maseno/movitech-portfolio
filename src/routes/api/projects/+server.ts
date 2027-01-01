import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { asc, eq } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { projects } from '$lib/server/db/schema';

export const GET: RequestHandler = async ({ platform }) => {
	const db = await getDb(platform);
	const rows = await db
		.select()
		.from(projects)
		.where(eq(projects.published, 1))
		.orderBy(asc(projects.sortOrder));

	return json(
		rows.map((p) => ({
			...p,
			stack: JSON.parse(p.stackJson || '[]') as string[]
		}))
	);
};
