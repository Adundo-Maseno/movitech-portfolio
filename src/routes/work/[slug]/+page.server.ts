import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { eq, and, asc } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { projects } from '$lib/server/db/schema';

export const load: PageServerLoad = async ({ params, platform }) => {
	const db = await getDb(platform);
	const rows = await db
		.select()
		.from(projects)
		.where(and(eq(projects.slug, params.slug), eq(projects.published, 1)))
		.limit(1);

	if (rows.length === 0) {
		throw error(404, 'Case study not found');
	}

	const allProjects = await db
		.select({ slug: projects.slug, title: projects.title })
		.from(projects)
		.where(eq(projects.published, 1))
		.orderBy(asc(projects.sortOrder));

	const project = rows[0];
	return {
		project: {
			...project,
			stack: JSON.parse(project.stackJson || '[]') as string[]
		},
		otherProjects: allProjects.filter((p) => p.slug !== project.slug).slice(0, 4)
	};
};
