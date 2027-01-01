import type { Actions, PageServerLoad } from './$types';
import { count, desc, eq } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { articles, inquiries, projects, siteSettings } from '$lib/server/db/schema';

export const load: PageServerLoad = async ({ platform }) => {
	const db = await getDb(platform);

	const [
		[{ value: totalProjects }],
		[{ value: totalArticles }],
		[{ value: totalInquiries }],
		[{ value: newInquiries }],
		recentInquiries,
		settingsRows
	] = await Promise.all([
		db.select({ value: count() }).from(projects),
		db.select({ value: count() }).from(articles),
		db.select({ value: count() }).from(inquiries),
		db.select({ value: count() }).from(inquiries).where(eq(inquiries.status, 'new')),
		db.select().from(inquiries).orderBy(desc(inquiries.createdAt)).limit(5),
		db.select().from(siteSettings)
	]);

	const settings = Object.fromEntries(settingsRows.map((s) => [s.key, s.value]));

	return {
		stats: {
			totalProjects,
			totalArticles,
			totalInquiries,
			newInquiries
		},
		recentInquiries,
		settings
	};
};

export const actions: Actions = {
	updateAvailability: async ({ request, platform }) => {
		const fd = await request.formData();
		const statusText = String(fd.get('availability_status') ?? '').trim();
		const location = String(fd.get('location') ?? '').trim();
		const db = await getDb(platform);
		const now = Date.now();

		if (statusText) {
			await db
				.insert(siteSettings)
				.values({ key: 'availability_status', value: statusText, updatedAt: now })
				.onConflictDoUpdate({
					target: siteSettings.key,
					set: { value: statusText, updatedAt: now }
				});
		}
		if (location) {
			await db
				.insert(siteSettings)
				.values({ key: 'location', value: location, updatedAt: now })
				.onConflictDoUpdate({
					target: siteSettings.key,
					set: { value: location, updatedAt: now }
				});
		}
		return { saved: true };
	}
};
