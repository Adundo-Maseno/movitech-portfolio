import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { and, count, desc, eq, ne } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { adminSessions, adminUsers, articles, inquiries, projects, siteSettings } from '$lib/server/db/schema';
import { hashPassword, SESSION_COOKIE_NAME, verifyPassword } from '$lib/server/auth';
import { validatePasswordChange } from '$lib/validation';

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
	},

	changeCredentials: async ({ request, locals, cookies, platform }) => {
		if (!locals.adminUser) {
			return fail(401, { credError: 'Session expired. Sign in again.' });
		}

		const fd = await request.formData();
		const currentPassword = String(fd.get('current_password') ?? '');
		const newEmail = String(fd.get('new_email') ?? '')
			.trim()
			.toLowerCase();
		const newPassword = String(fd.get('new_password') ?? '');
		const confirmPassword = String(fd.get('confirm_password') ?? '');

		const check = validatePasswordChange({
			currentPassword,
			newEmail,
			newPassword,
			confirmPassword
		});
		if (!check.ok) {
			return fail(400, { credError: check.error });
		}

		const db = await getDb(platform);
		const rows = await db
			.select()
			.from(adminUsers)
			.where(eq(adminUsers.id, locals.adminUser.id))
			.limit(1);

		if (rows.length === 0) {
			return fail(404, { credError: 'Admin account not found.' });
		}

		const valid = await verifyPassword(currentPassword, rows[0].passwordHash);
		if (!valid) {
			return fail(400, { credError: 'Current password is incorrect.' });
		}

		const updates: { email?: string; passwordHash?: string } = {};
		if (newEmail && newEmail !== rows[0].email) {
			updates.email = newEmail;
		}
		if (newPassword) {
			updates.passwordHash = await hashPassword(newPassword);
		}

		if (Object.keys(updates).length > 0) {
			await db.update(adminUsers).set(updates).where(eq(adminUsers.id, locals.adminUser.id));

			// Revoke all other sessions for security when password changes
			const currentToken = cookies.get(SESSION_COOKIE_NAME);
			if (newPassword && currentToken) {
				await db
					.delete(adminSessions)
					.where(and(eq(adminSessions.userId, locals.adminUser.id), ne(adminSessions.id, currentToken)));
			}
		}

		return { credSaved: true };
	}
};
