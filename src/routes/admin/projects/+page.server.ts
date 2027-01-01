import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { asc, eq } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { projects } from '$lib/server/db/schema';
import { slugify } from '$lib/validation';

export const load: PageServerLoad = async ({ platform }) => {
	const db = await getDb(platform);
	const rows = await db.select().from(projects).orderBy(asc(projects.sortOrder));
	return { projects: rows };
};

export const actions: Actions = {
	create: async ({ request, platform }) => {
		const fd = await request.formData();
		const title = String(fd.get('title') ?? '').trim();
		const clientOrOrg = String(fd.get('clientOrOrg') ?? '').trim();
		const category = String(fd.get('category') ?? 'data-bi').trim();
		const year = String(fd.get('year') ?? '2026').trim();
		const summary = String(fd.get('summary') ?? '').trim();
		const problem = String(fd.get('problem') ?? '').trim();
		const solution = String(fd.get('solution') ?? '').trim();
		const impactMetric = String(fd.get('impactMetric') ?? '').trim();
		const stackRaw = String(fd.get('stack') ?? '').trim();
		const repoUrl = String(fd.get('repoUrl') ?? '').trim() || null;
		const liveUrl = String(fd.get('liveUrl') ?? '').trim() || null;

		if (!title || !summary || !impactMetric) {
			return fail(400, { error: 'Title, summary, and impact metric are required.' });
		}

		const slug = slugify(title);
		const stack = stackRaw
			.split(',')
			.map((s) => s.trim())
			.filter(Boolean);
		const now = Date.now();

		const db = await getDb(platform);
		await db.insert(projects).values({
			slug,
			title,
			clientOrOrg: clientOrOrg || 'MoviTech',
			category,
			year,
			summary,
			problem: problem || summary,
			solution: solution || summary,
			impactMetric,
			stackJson: JSON.stringify(stack),
			repoUrl,
			liveUrl,
			imageUrl: '/images/showcase-data-grid.jpg',
			featured: 0,
			sortOrder: 99,
			published: 1,
			createdAt: now,
			updatedAt: now
		});

		return { created: true };
	},

	togglePublish: async ({ request, platform }) => {
		const fd = await request.formData();
		const id = Number(fd.get('id'));
		const current = Number(fd.get('published'));
		const db = await getDb(platform);
		await db
			.update(projects)
			.set({ published: current === 1 ? 0 : 1, updatedAt: Date.now() })
			.where(eq(projects.id, id));
		return { updated: true };
	},

	delete: async ({ request, platform }) => {
		const fd = await request.formData();
		const id = Number(fd.get('id'));
		const db = await getDb(platform);
		await db.delete(projects).where(eq(projects.id, id));
		return { deleted: true };
	}
};
