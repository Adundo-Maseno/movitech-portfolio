import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { desc, eq } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { articles } from '$lib/server/db/schema';
import { slugify } from '$lib/validation';

export const load: PageServerLoad = async ({ platform }) => {
	const db = await getDb(platform);
	const rows = await db.select().from(articles).orderBy(desc(articles.publishedAt));
	return { articles: rows };
};

export const actions: Actions = {
	create: async ({ request, locals, platform }) => {
		if (!locals.adminUser) return fail(401, { error: 'Unauthorized.' });
		const fd = await request.formData();
		const title = String(fd.get('title') ?? '').trim();
		const topic = String(fd.get('topic') ?? 'Systems').trim();
		const excerpt = String(fd.get('excerpt') ?? '').trim();
		const bodyMarkdown = String(fd.get('bodyMarkdown') ?? '').trim();
		const readingTimeMin = Math.max(1, Number(fd.get('readingTimeMin') ?? 4));

		if (!title || !excerpt || !bodyMarkdown) {
			return fail(400, { error: 'Title, excerpt, and article body are required.' });
		}

		const slug = slugify(title);
		if (!slug) {
			return fail(400, { error: 'Title must contain letters or numbers.' });
		}

		const now = Date.now();
		try {
			const db = await getDb(platform);
			await db.insert(articles).values({
				slug,
				title,
				topic,
				excerpt,
				bodyMarkdown,
				readingTimeMin,
				published: 1,
				publishedAt: now,
				updatedAt: now
			});
			return { created: true };
		} catch {
			return fail(409, { error: 'An article with this slug already exists.' });
		}
	},

	togglePublish: async ({ request, locals, platform }) => {
		if (!locals.adminUser) return fail(401, { error: 'Unauthorized.' });
		const fd = await request.formData();
		const id = Number(fd.get('id'));
		if (!Number.isInteger(id) || id <= 0) return fail(400, { error: 'Invalid article ID.' });
		const current = Number(fd.get('published'));
		const db = await getDb(platform);
		await db
			.update(articles)
			.set({ published: current === 1 ? 0 : 1, updatedAt: Date.now() })
			.where(eq(articles.id, id));
		return { updated: true };
	},

	delete: async ({ request, locals, platform }) => {
		if (!locals.adminUser) return fail(401, { error: 'Unauthorized.' });
		const fd = await request.formData();
		const id = Number(fd.get('id'));
		if (!Number.isInteger(id) || id <= 0) return fail(400, { error: 'Invalid article ID.' });
		const db = await getDb(platform);
		await db.delete(articles).where(eq(articles.id, id));
		return { deleted: true };
	}
};
