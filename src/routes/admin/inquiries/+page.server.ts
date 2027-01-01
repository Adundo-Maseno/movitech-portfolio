import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { desc, eq } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { inquiries } from '$lib/server/db/schema';

const VALID_STATUSES = new Set(['new', 'read', 'replied', 'archived']);

export const load: PageServerLoad = async ({ platform }) => {
	const db = await getDb(platform);
	const rows = await db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
	return { inquiries: rows };
};

export const actions: Actions = {
	updateStatus: async ({ request, locals, platform }) => {
		if (!locals.adminUser) return fail(401, { error: 'Unauthorized.' });
		const fd = await request.formData();
		const id = Number(fd.get('id'));
		const status = String(fd.get('status') ?? 'read');
		if (!Number.isInteger(id) || id <= 0 || !VALID_STATUSES.has(status)) {
			return fail(400, { error: 'Invalid inquiry update.' });
		}
		const db = await getDb(platform);
		await db.update(inquiries).set({ status }).where(eq(inquiries.id, id));
		return { updated: true };
	},

	delete: async ({ request, locals, platform }) => {
		if (!locals.adminUser) return fail(401, { error: 'Unauthorized.' });
		const fd = await request.formData();
		const id = Number(fd.get('id'));
		if (!Number.isInteger(id) || id <= 0) return fail(400, { error: 'Invalid inquiry ID.' });
		const db = await getDb(platform);
		await db.delete(inquiries).where(eq(inquiries.id, id));
		return { deleted: true };
	}
};
