<script lang="ts">
	import { Send, CheckCircle2, AlertCircle } from 'lucide-svelte';

	interface Props {
		prefilledMessage?: string;
		calculatorContext?: Record<string, unknown> | null;
	}

	let { prefilledMessage = '', calculatorContext = null }: Props = $props();

	let name = $state('');
	let email = $state('');
	let organization = $state('');
	let inquiryType = $state<'consulting' | 'hiring' | 'speaking' | 'general'>('consulting');
	let budgetOrScope = $state('');
	let message = $state('');
	let honeypot = $state('');

	let submitting = $state(false);
	let submitted = $state(false);
	let serverError = $state('');
	let fieldErrors = $state<Record<string, string>>({});

	$effect(() => {
		if (prefilledMessage && !message.includes(prefilledMessage)) {
			message = message ? `${message}\n\n${prefilledMessage}` : prefilledMessage;
		}
	});

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		submitting = true;
		serverError = '';
		fieldErrors = {};

		try {
			const res = await fetch('/api/inquiries', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name,
					email,
					organization,
					inquiryType,
					budgetOrScope,
					message,
					calculatorContext,
					_website: honeypot
				})
			});
			const data = (await res.json()) as {
				error?: string;
				fields?: Record<string, string>;
			};
			if (!res.ok) {
				serverError = data.error || 'Could not send inquiry. Please check your details.';
				fieldErrors = data.fields || {};
			} else {
				submitted = true;
				name = '';
				email = '';
				organization = '';
				budgetOrScope = '';
				message = '';
			}
		} catch {
			serverError = 'Network error while sending. Email moses.ochieng.adundo@gmail.com directly.';
		} finally {
			submitting = false;
		}
	}
</script>

{#if submitted}
	<div class="status-box success" role="status">
		<CheckCircle2 size={20} aria-hidden="true" />
		<div>
			<strong>Inquiry received.</strong>
			<p>Moses will review your note and respond from Nairobi within one business day.</p>
		</div>
	</div>
{:else}
	<form class="contact-form" onsubmit={handleSubmit} novalidate>
		{#if serverError}
			<div class="status-box error" role="alert">
				<AlertCircle size={18} aria-hidden="true" />
				<span>{serverError}</span>
			</div>
		{/if}

		<!-- Honeypot -->
		<div class="hp" aria-hidden="true">
			<label>
				Website
				<input type="text" tabindex="-1" autocomplete="off" bind:value={honeypot} />
			</label>
		</div>

		<div class="form-row">
			<label class="field">
				<span>Your name</span>
				<input type="text" required bind:value={name} placeholder="Full name" />
				{#if fieldErrors.name}<small class="err">{fieldErrors.name}</small>{/if}
			</label>

			<label class="field">
				<span>Email address</span>
				<input type="email" required bind:value={email} placeholder="name@organization.org" />
				{#if fieldErrors.email}<small class="err">{fieldErrors.email}</small>{/if}
			</label>
		</div>

		<div class="form-row">
			<label class="field">
				<span>Organization (optional)</span>
				<input type="text" bind:value={organization} placeholder="Company, NGO, or County" />
			</label>

			<label class="field">
				<span>Engagement type</span>
				<select bind:value={inquiryType}>
					<option value="consulting">MoviTech Consulting / Automation</option>
					<option value="hiring">Full-Time IT, Data & Systems Role</option>
					<option value="speaking">Training / Staff Workshop</option>
					<option value="general">General Inquiry</option>
				</select>
			</label>
		</div>

		<label class="field">
			<span>Project brief or role details</span>
			<textarea
				rows="4"
				required
				bind:value={message}
				placeholder="Tell Moses about the system, data workflow, dashboard, or role you are hiring for."
			></textarea>
			{#if fieldErrors.message}<small class="err">{fieldErrors.message}</small>{/if}
		</label>

		<div class="form-actions">
			<button type="submit" class="btn-inverse" disabled={submitting}>
				<Send size={15} aria-hidden="true" />
				<span>{submitting ? 'Sending inquiry…' : 'Send inquiry'}</span>
			</button>
			<span class="form-note">Replies from Nairobi within one business day.</span>
		</div>
	</form>
{/if}

<style>
	.hp {
		position: absolute;
		left: -9999px;
		opacity: 0;
		pointer-events: none;
	}

	.contact-form {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		max-width: 640px;
	}

	.form-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1rem;
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		font-size: var(--step-small);
		color: var(--inverse-muted);
	}

	.field input,
	.field select,
	.field textarea {
		background: var(--inverse-surface);
		color: var(--inverse-ink);
		border: 1px solid #513e34;
		padding: 0.72rem 0.9rem;
		min-height: 44px;
		font-size: var(--step-body);
		border-radius: 0;
	}

	.field textarea {
		resize: vertical;
		min-height: 112px;
	}

	.field input::placeholder,
	.field textarea::placeholder {
		color: #9e8f82;
	}

	.err {
		color: #f3a69c;
		font-size: 0.82rem;
	}

	.form-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem;
		margin-top: 0.25rem;
	}

	.form-note {
		font-size: var(--step-small);
		color: var(--inverse-muted);
	}

	.status-box {
		display: flex;
		align-items: flex-start;
		gap: 0.75rem;
		padding: 1rem 1.25rem;
		font-size: 0.95rem;
	}

	.status-box.success {
		background: var(--accent);
		color: var(--accent-ink);
		max-width: 580px;
	}

	.status-box.success p {
		margin-top: 0.25rem;
		font-size: 0.9rem;
		opacity: 0.95;
	}

	.status-box.error {
		background: #4e1f1a;
		color: #fde8e6;
	}

	@media (max-width: 640px) {
		.form-row {
			grid-template-columns: 1fr;
		}
	}
</style>
