import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getDb } from '$lib/server/db';
import { inquiries } from '$lib/server/db/schema';
import { validateInquiry } from '$lib/validation';

export const POST: RequestHandler = async ({ request, platform }) => {
	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return json({ error: 'Invalid JSON request body.' }, { status: 400 });
	}

	const result = validateInquiry((body ?? {}) as Record<string, unknown>);
	if (!result.ok || !result.data) {
		return json(
			{
				error: 'Please check the highlighted fields and try again.',
				fields: result.errors
			},
			{ status: 400 }
		);
	}

	try {
		const db = await getDb(platform);
		const now = Date.now();
		const inserted = await db
			.insert(inquiries)
			.values({
				name: result.data.name,
				email: result.data.email,
				organization: result.data.organization ?? null,
				inquiryType: result.data.inquiryType,
				budgetOrScope: result.data.budgetOrScope ?? null,
				message: result.data.message,
				calculatorContextJson: result.data.calculatorContext
					? JSON.stringify(result.data.calculatorContext)
					: null,
				status: 'new',
				createdAt: now
			})
			.returning({ id: inquiries.id, status: inquiries.status });

		return json(inserted[0] ?? { id: 0, status: 'new' }, { status: 201 });
	} catch {
		return json(
			{ error: 'Unable to save your inquiry right now. Please email moses.ochieng.adundo@gmail.com directly.' },
			{ status: 500 }
		);
	}
};
