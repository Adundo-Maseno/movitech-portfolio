import type { Handle } from '@sveltejs/kit';
import { eq, gt, and } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { adminSessions, adminUsers } from '$lib/server/db/schema';
import { SESSION_COOKIE_NAME } from '$lib/server/auth';

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.adminUser = null;

	const token = event.cookies.get(SESSION_COOKIE_NAME);
	if (token) {
		try {
			const db = await getDb(event.platform);
			const now = Date.now();
			const rows = await db
				.select({
					sessionId: adminSessions.id,
					userId: adminUsers.id,
					email: adminUsers.email,
					displayName: adminUsers.displayName
				})
				.from(adminSessions)
				.innerJoin(adminUsers, eq(adminSessions.userId, adminUsers.id))
				.where(and(eq(adminSessions.id, token), gt(adminSessions.expiresAt, now)))
				.limit(1);

			if (rows.length > 0) {
				event.locals.adminUser = {
					id: rows[0].userId,
					email: rows[0].email,
					displayName: rows[0].displayName
				};
			} else {
				event.cookies.delete(SESSION_COOKIE_NAME, { path: '/' });
			}
		} catch {
			// Leave adminUser null if session check fails
		}
	}

	const response = await resolve(event);
	response.headers.set('X-Content-Type-Options', 'nosniff');
	response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
	return response;
};
