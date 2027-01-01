import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { eq } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { adminSessions } from '$lib/server/db/schema';
import { SESSION_COOKIE_NAME } from '$lib/server/auth';

export const POST: RequestHandler = async ({ cookies, platform }) => {
	const token = cookies.get(SESSION_COOKIE_NAME);
	if (token) {
		const db = await getDb(platform);
		await db.delete(adminSessions).where(eq(adminSessions.id, token));
		cookies.delete(SESSION_COOKIE_NAME, { path: '/' });
	}
	throw redirect(303, '/admin/login');
};
