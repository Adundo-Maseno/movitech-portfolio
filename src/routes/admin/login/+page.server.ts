import { fail, redirect } from '@sveltejs/kit';
import type { Actions } from './$types';
import { eq } from 'drizzle-orm';
import { getDb } from '$lib/server/db';
import { adminSessions, adminUsers } from '$lib/server/db/schema';
import {
	generateSessionToken,
	SESSION_COOKIE_NAME,
	SESSION_DURATION_MS,
	verifyPassword
} from '$lib/server/auth';

export const actions: Actions = {
	default: async ({ request, cookies, platform, url }) => {
		const formData = await request.formData();
		const email = String(formData.get('email') ?? '')
			.trim()
			.toLowerCase();
		const password = String(formData.get('password') ?? '');

		if (!email || !password) {
			return fail(400, { error: 'Enter both email and password.', email });
		}

		const db = await getDb(platform);
		const users = await db
			.select()
			.from(adminUsers)
			.where(eq(adminUsers.email, email))
			.limit(1);

		if (users.length === 0) {
			return fail(401, { error: 'Invalid email or password.', email });
		}

		const valid = await verifyPassword(password, users[0].passwordHash);
		if (!valid) {
			return fail(401, { error: 'Invalid email or password.', email });
		}

		const token = generateSessionToken();
		const now = Date.now();
		await db.insert(adminSessions).values({
			id: token,
			userId: users[0].id,
			expiresAt: now + SESSION_DURATION_MS,
			createdAt: now
		});

		cookies.set(SESSION_COOKIE_NAME, token, {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			secure: url.protocol === 'https:',
			maxAge: Math.floor(SESSION_DURATION_MS / 1000)
		});

		throw redirect(303, '/admin');
	}
};
