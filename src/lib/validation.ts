export interface InquiryInput {
	name: string;
	email: string;
	organization?: string;
	inquiryType: 'consulting' | 'hiring' | 'speaking' | 'general';
	budgetOrScope?: string;
	message: string;
	calculatorContext?: Record<string, unknown> | null;
	_website?: string; // honeypot
}

const VALID_INQUIRY_TYPES = new Set(['consulting', 'hiring', 'speaking', 'general']);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateInquiry(input: Partial<InquiryInput>): {
	ok: boolean;
	errors: Record<string, string>;
	data?: InquiryInput;
} {
	const errors: Record<string, string> = {};

	if (input._website && input._website.trim().length > 0) {
		return { ok: false, errors: { _website: 'Spam check triggered.' } };
	}

	const name = (input.name ?? '').trim();
	const email = (input.email ?? '').trim().toLowerCase();
	const organization = (input.organization ?? '').trim();
	const inquiryType = (input.inquiryType ?? 'consulting') as InquiryInput['inquiryType'];
	const budgetOrScope = (input.budgetOrScope ?? '').trim();
	const message = (input.message ?? '').trim();

	if (name.length < 2 || name.length > 120) {
		errors.name = 'Enter your name (at least 2 characters).';
	}
	if (!EMAIL_RE.test(email)) {
		errors.email = 'Enter a valid email address so Moses can reply.';
	}
	if (!VALID_INQUIRY_TYPES.has(inquiryType)) {
		errors.inquiryType = 'Select a valid inquiry type.';
	}
	if (message.length < 10 || message.length > 4000) {
		errors.message = 'Share at least a brief note (10+ characters) on what you need.';
	}

	if (Object.keys(errors).length > 0) {
		return { ok: false, errors };
	}

	return {
		ok: true,
		errors: {},
		data: {
			name,
			email,
			organization: organization || undefined,
			inquiryType,
			budgetOrScope: budgetOrScope || undefined,
			message,
			calculatorContext: input.calculatorContext ?? null
		}
	};
}

export function isValidSlug(slug: string): boolean {
	return SLUG_RE.test(slug);
}

export function slugify(text: string): string {
	return text
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export interface PasswordChangeInput {
	currentPassword: string;
	newEmail?: string;
	newPassword?: string;
	confirmPassword?: string;
}

export function validatePasswordChange(input: PasswordChangeInput): {
	ok: boolean;
	error?: string;
} {
	if (!input.currentPassword) {
		return { ok: false, error: 'Enter your current password to confirm changes.' };
	}

	const newEmail = (input.newEmail ?? '').trim().toLowerCase();
	const newPassword = input.newPassword ?? '';
	const confirmPassword = input.confirmPassword ?? '';

	if (!newEmail && !newPassword) {
		return { ok: false, error: 'Enter a new email or a new password to update.' };
	}

	if (newEmail && !EMAIL_RE.test(newEmail)) {
		return { ok: false, error: 'Enter a valid admin email address.' };
	}

	if (newPassword) {
		if (newPassword.length < 8) {
			return { ok: false, error: 'New password must be at least 8 characters long.' };
		}
		if (newPassword !== confirmPassword) {
			return { ok: false, error: 'New password and confirmation do not match.' };
		}
	}

	return { ok: true };
}

// Live Workbench Model 1: Data Cleaning & Automation ROI Estimator
// Grounded in Moses's real 65% data-cleaning time reduction across 800+ schools
export interface DataRoiInput {
	recordBatchesPerMonth: number; // e.g. 10 to 1000 schools/sheets
	hoursPerWeekManual: number; // e.g. 2 to 40
	staffCount: number; // e.g. 1 to 25
	hourlyRateUsd: number; // e.g. 10 to 120
}

export interface DataRoiResult {
	reductionPercent: number;
	annualManualHours: number;
	annualSavedHours: number;
	annualValueUsd: number;
	paybackWeeks: number;
}

export function calculateDataRoi(input: DataRoiInput): DataRoiResult {
	const batches = Math.max(1, Math.min(5000, Math.round(input.recordBatchesPerMonth)));
	const hoursWeek = Math.max(1, Math.min(80, input.hoursPerWeekManual));
	const staff = Math.max(1, Math.min(100, Math.round(input.staffCount)));
	const rate = Math.max(5, Math.min(300, input.hourlyRateUsd));

	// Benchmark grounded at 65% (Homa Bay 800+ schools UIC Validator), scaling slightly with volume (55% - 72%)
	const reductionPercent = Math.min(72, Math.max(55, Math.round(55 + Math.log10(batches + 10) * 5.2)));
	const annualManualHours = Math.round(hoursWeek * staff * 48);
	const annualSavedHours = Math.round(annualManualHours * (reductionPercent / 100));
	const annualValueUsd = Math.round(annualSavedHours * rate);
	const estimatedBuildCost = 2400; // realistic MoviTech automation engagement baseline
	const weeklySavings = (annualValueUsd / 48) || 1;
	const paybackWeeks = Math.max(1, Math.ceil(estimatedBuildCost / weeklySavings));

	return {
		reductionPercent,
		annualManualHours,
		annualSavedHours,
		annualValueUsd,
		paybackWeeks
	};
}

// Live Workbench Model 2: Grounded AI RFP Readiness Scorer (inspired by RFP-Hunter)
export interface RfpScoreInput {
	portal: 'AfDB' | 'IFAD' | 'AGRA' | 'ReliefWeb';
	sectorMatch: number; // 1-5
	regionalPresence: number; // 1-5
	complianceReady: number; // 1-5
	daysToDeadline: number; // 3-60
}

export interface RfpScoreResult {
	totalScore: number; // 0-100
	verdict: 'Strong Go' | 'Review with Lead' | 'Low Fit';
	breakdown: {
		sector: number;
		region: number;
		compliance: number;
		timeline: number;
	};
}

export function scoreRfpOpportunity(input: RfpScoreInput): RfpScoreResult {
	const sector = Math.min(5, Math.max(1, input.sectorMatch)) * 7; // max 35
	const region = Math.min(5, Math.max(1, input.regionalPresence)) * 5; // max 25
	const compliance = Math.min(5, Math.max(1, input.complianceReady)) * 5; // max 25
	const timeline = input.daysToDeadline >= 21 ? 15 : input.daysToDeadline >= 10 ? 10 : 4; // max 15

	const totalScore = sector + region + compliance + timeline;
	const verdict: RfpScoreResult['verdict'] =
		totalScore >= 76 ? 'Strong Go' : totalScore >= 54 ? 'Review with Lead' : 'Low Fit';

	return {
		totalScore,
		verdict,
		breakdown: { sector, region, compliance, timeline }
	};
}
