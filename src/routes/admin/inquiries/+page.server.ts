import type { Actions, PageServerLoad } from './$types';
import { desc, eq } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { inquiries } from '$lib/server/db/schema';

export const load: PageServerLoad = async ({ platform }) => {
	const db = await getDb(platform);
	const rows = await db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
	return { inquiries: rows };
};

export const actions: Actions = {
	updateStatus: async ({ request, platform }) => {
		const fd = await request.formData();
		const id = Number(fd.get('id'));
		const status = String(fd.get('status') ?? 'read');
		const db = await getDb(platform);
		await db.update(inquiries).set({ status }).where(eq(inquiries.id, id));
		return { updated: true };
	},

	delete: async ({ request, platform }) => {
		const fd = await request.formData();
		const id = Number(fd.get('id'));
		const db = await getDb(platform);
		await db.delete(inquiries).where(eq(inquiries.id, id));
		return { deleted: true };
	}
};
