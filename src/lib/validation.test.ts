import { describe, it, expect } from 'vitest';
import {
	validateInquiry,
	validatePasswordChange,
	isValidSlug,
	slugify,
	calculateDataRoi,
	scoreRfpOpportunity
} from './validation';
import { hashPassword, verifyPassword, generateSessionToken } from './server/auth';

describe('validateInquiry', () => {
	it('accepts a valid consulting inquiry', () => {
		const res = validateInquiry({
			name: 'Jane Wanjiku',
			email: 'jane@example.org',
			organization: 'East Africa Agri Lab',
			inquiryType: 'consulting',
			message: 'We need a Power BI dashboard and automated Python data cleaning for 400 co-ops.'
		});
		expect(res.ok).toBe(true);
		expect(res.data?.email).toBe('jane@example.org');
	});

	it('rejects missing fields and honeypot triggers', () => {
		const bad = validateInquiry({ name: 'A', email: 'not-an-email', message: 'Hi' });
		expect(bad.ok).toBe(false);
		expect(bad.errors.name).toBeDefined();
		expect(bad.errors.email).toBeDefined();
		expect(bad.errors.message).toBeDefined();

		const spam = validateInquiry({
			name: 'Bot',
			email: 'bot@spam.test',
			message: 'Buy links now please click here',
			_website: 'http://spam.example'
		});
		expect(spam.ok).toBe(false);
	});
});

describe('slug helpers', () => {
	it('validates and creates clean slugs', () => {
		expect(isValidSlug('rfp-hunter-ai')).toBe(true);
		expect(isValidSlug('Bad Slug!')).toBe(false);
		expect(slugify('Python UIC Data Validator 800+')).toBe('python-uic-data-validator-800');
	});
});

describe('live workbench calculators', () => {
	it('computes grounded data cleaning ROI', () => {
		const roi = calculateDataRoi({
			recordBatchesPerMonth: 800,
			hoursPerWeekManual: 12,
			staffCount: 3,
			hourlyRateUsd: 25
		});
		expect(roi.reductionPercent).toBeGreaterThanOrEqual(65);
		expect(roi.annualSavedHours).toBeGreaterThan(1000);
		expect(roi.annualValueUsd).toBe(roi.annualSavedHours * 25);
		expect(roi.paybackWeeks).toBeGreaterThanOrEqual(1);
	});

	it('scores RFP opportunities accurately', () => {
		const strong = scoreRfpOpportunity({
			portal: 'AfDB',
			sectorMatch: 5,
			regionalPresence: 5,
			complianceReady: 4,
			daysToDeadline: 24
		});
		expect(strong.totalScore).toBe(95);
		expect(strong.verdict).toBe('Strong Go');

		const low = scoreRfpOpportunity({
			portal: 'ReliefWeb',
			sectorMatch: 2,
			regionalPresence: 1,
			complianceReady: 2,
			daysToDeadline: 5
		});
		expect(low.verdict).toBe('Low Fit');
	});
});

describe('Web Crypto PBKDF2 auth', () => {
	it('hashes and verifies passwords and rejects wrong passwords', async () => {
		const hash = await hashPassword('MoviTech2027!');
		expect(hash.startsWith('pbkdf2$')).toBe(true);
		expect(await verifyPassword('MoviTech2027!', hash)).toBe(true);
		expect(await verifyPassword('WrongPassword', hash)).toBe(false);
	});

	it('generates 64-char hex session tokens', () => {
		const token = generateSessionToken();
		expect(token).toMatch(/^[0-9a-f]{64}$/);
	});

	it('validates admin credential changes', () => {
		expect(
			validatePasswordChange({
				currentPassword: 'old',
				newPassword: 'short',
				confirmPassword: 'short'
			}).ok
		).toBe(false);
		expect(
			validatePasswordChange({
				currentPassword: 'old',
				newPassword: 'StrongPassword2027!',
				confirmPassword: 'MismatchPassword!'
			}).ok
		).toBe(false);
		expect(
			validatePasswordChange({
				currentPassword: 'old',
				newEmail: 'moses@getmovitech.com',
				newPassword: 'StrongPassword2027!',
				confirmPassword: 'StrongPassword2027!'
			}).ok
		).toBe(true);
	});
});
