import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { asc, eq } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { projects } from '$lib/server/db/schema';
import { slugify } from '$lib/validation';

function safeHttpUrl(raw: string): string | null {
	if (!raw) return null;
	try {
		const parsed = new URL(raw);
		return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.toString() : null;
	} catch {
		return null;
	}
}

export const load: PageServerLoad = async ({ platform }) => {
	const db = await getDb(platform);
	const rows = await db.select().from(projects).orderBy(asc(projects.sortOrder));
	return { projects: rows };
};

export const actions: Actions = {
	create: async ({ request, locals, platform }) => {
		if (!locals.adminUser) return fail(401, { error: 'Unauthorized.' });

		const fd = await request.formData();
		const title = String(fd.get('title') ?? '').trim();
		const clientOrOrg = String(fd.get('clientOrOrg') ?? '').trim();
		const category = String(fd.get('category') ?? 'data-bi').trim();
		const year = String(fd.get('year') ?? '2027').trim();
		const summary = String(fd.get('summary') ?? '').trim();
		const problem = String(fd.get('problem') ?? '').trim();
		const solution = String(fd.get('solution') ?? '').trim();
		const impactMetric = String(fd.get('impactMetric') ?? '').trim();
		const stackRaw = String(fd.get('stack') ?? '').trim();
		const repoUrl = safeHttpUrl(String(fd.get('repoUrl') ?? '').trim());
		const liveUrl = safeHttpUrl(String(fd.get('liveUrl') ?? '').trim());

		if (!title || !summary || !impactMetric) {
			return fail(400, { error: 'Title, summary, and impact metric are required.' });
		}

		const slug = slugify(title);
		if (!slug) {
			return fail(400, { error: 'Title must contain letters or numbers.' });
		}

		const stack = stackRaw
			.split(',')
			.map((s) => s.trim())
			.filter(Boolean);
		const now = Date.now();

		try {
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
		} catch {
			return fail(409, { error: 'A project with this slug already exists.' });
		}
	},

	togglePublish: async ({ request, locals, platform }) => {
		if (!locals.adminUser) return fail(401, { error: 'Unauthorized.' });
		const fd = await request.formData();
		const id = Number(fd.get('id'));
		if (!Number.isInteger(id) || id <= 0) return fail(400, { error: 'Invalid project ID.' });
		const current = Number(fd.get('published'));
		const db = await getDb(platform);
		await db
			.update(projects)
			.set({ published: current === 1 ? 0 : 1, updatedAt: Date.now() })
			.where(eq(projects.id, id));
		return { updated: true };
	},

	delete: async ({ request, locals, platform }) => {
		if (!locals.adminUser) return fail(401, { error: 'Unauthorized.' });
		const fd = await request.formData();
		const id = Number(fd.get('id'));
		if (!Number.isInteger(id) || id <= 0) return fail(400, { error: 'Invalid project ID.' });
		const db = await getDb(platform);
		await db.delete(projects).where(eq(projects.id, id));
		return { deleted: true };
	}
};
