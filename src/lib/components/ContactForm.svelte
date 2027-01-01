<script lang="ts">
	import { tick } from 'svelte';
	import { Send, CheckCircle2, AlertCircle } from 'lucide-svelte';

	interface Props {
		prefilledMessage?: string;
		prefillVersion?: number;
		calculatorContext?: Record<string, unknown> | null;
	}

	let { prefilledMessage = '', prefillVersion = 0, calculatorContext = null }: Props = $props();

	let name = $state('');
	let email = $state('');
	let organization = $state('');
	let inquiryType = $state<'consulting' | 'hiring' | 'speaking' | 'general'>('consulting');
	let message = $state('');
	let honeypot = $state('');

	let submitting = $state(false);
	let submitted = $state(false);
	let serverError = $state('');
	let fieldErrors = $state<Record<string, string>>({});
	let lastVersion = 0;

	let statusBoxEl = $state<HTMLDivElement | null>(null);
	let errorBoxEl = $state<HTMLDivElement | null>(null);

	$effect(() => {
		if (prefilledMessage && prefillVersion !== lastVersion) {
			lastVersion = prefillVersion;
			submitted = false;
			message = prefilledMessage;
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
				await tick();
				if (fieldErrors.name) document.getElementById('cf-name')?.focus();
				else if (fieldErrors.email) document.getElementById('cf-email')?.focus();
				else if (fieldErrors.message) document.getElementById('cf-message')?.focus();
				else errorBoxEl?.focus();
			} else {
				submitted = true;
				name = '';
				email = '';
				organization = '';
				message = '';
				await tick();
				statusBoxEl?.focus();
			}
		} catch {
			serverError = 'Network error while sending. Email moses.ochieng.adundo@gmail.com directly.';
			await tick();
			errorBoxEl?.focus();
		} finally {
			submitting = false;
		}
	}
</script>

<div class="contact-form-shell">
	<div class="sr-only" role="status" aria-live="polite">
		{#if submitted}Inquiry sent. I will reply from Nairobi within one business day.{/if}
	</div>

	{#if submitted}
		<div class="status-box success" tabindex="-1" bind:this={statusBoxEl}>
			<CheckCircle2 size={20} aria-hidden="true" />
			<div>
				<strong>Inquiry sent.</strong>
				<p>I will review your note and reply from Nairobi within one business day.</p>
				<button type="button" class="reset-btn" onclick={() => (submitted = false)}>
					Send another inquiry
				</button>
			</div>
		</div>
	{:else}
		<form class="contact-form" onsubmit={handleSubmit} novalidate>
			{#if serverError}
				<div class="status-box error" role="alert" tabindex="-1" bind:this={errorBoxEl}>
					<AlertCircle size={18} aria-hidden="true" />
					<span>{serverError}</span>
				</div>
			{/if}

			<div class="hp" aria-hidden="true">
				<label for="cf-hp">
					Website
					<input id="cf-hp" name="website" type="text" tabindex="-1" autocomplete="off" bind:value={honeypot} />
				</label>
			</div>

			<div class="form-row">
				<div class="field">
					<label for="cf-name">Your name *</label>
					<input
						id="cf-name"
						name="name"
						type="text"
						required
						autocomplete="name"
						aria-invalid={Boolean(fieldErrors.name)}
						aria-describedby={fieldErrors.name ? 'cf-name-err' : undefined}
						bind:value={name}
						placeholder="Full name"
					/>
					{#if fieldErrors.name}<small id="cf-name-err" class="err">{fieldErrors.name}</small>{/if}
				</div>

				<div class="field">
					<label for="cf-email">Email address *</label>
					<input
						id="cf-email"
						name="email"
						type="email"
						required
						autocomplete="email"
						aria-invalid={Boolean(fieldErrors.email)}
						aria-describedby={fieldErrors.email ? 'cf-email-err' : undefined}
						bind:value={email}
						placeholder="name@organization.org"
					/>
					{#if fieldErrors.email}<small id="cf-email-err" class="err">{fieldErrors.email}</small>{/if}
				</div>
			</div>

			<div class="form-row">
				<div class="field">
					<label for="cf-org">Organization (optional)</label>
					<input
						id="cf-org"
						name="organization"
						type="text"
						autocomplete="organization"
						bind:value={organization}
						placeholder="Company, NGO, or County"
					/>
				</div>

				<div class="field">
					<label for="cf-type">Engagement type</label>
					<select id="cf-type" name="inquiryType" bind:value={inquiryType}>
						<option value="consulting">MoviTech Consulting / Automation</option>
						<option value="hiring">Full-Time IT, Data & Systems Role</option>
						<option value="speaking">Training / Staff Workshop</option>
						<option value="general">General Inquiry</option>
					</select>
				</div>
			</div>

			<div class="field">
				<label for="cf-message">Project brief or role details *</label>
				<textarea
					id="cf-message"
					name="message"
					rows="4"
					required
					aria-invalid={Boolean(fieldErrors.message)}
					aria-describedby={fieldErrors.message ? 'cf-message-err' : undefined}
					bind:value={message}
					placeholder="Describe the system, data pipeline, dashboard, or role you are hiring for."
				></textarea>
				{#if fieldErrors.message}<small id="cf-message-err" class="err">{fieldErrors.message}</small>{/if}
			</div>

			<div class="form-actions">
				<button type="submit" class="btn-inverse" disabled={submitting}>
					<Send size={15} aria-hidden="true" />
					<span>{submitting ? 'Sending inquiry…' : 'Send inquiry'}</span>
				</button>
				<span class="form-note">Replies from Nairobi within one business day.</span>
			</div>
		</form>
	{/if}
</div>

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
		gap: 1.15rem;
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
		gap: 0.45rem;
		font-size: var(--step-small);
		color: var(--inverse-ink);
	}

	.field input,
	.field select,
	.field textarea {
		background: var(--inverse-surface);
		color: var(--inverse-ink);
		border: 1px solid var(--inverse-border);
		padding: 0.72rem 0.9rem;
		min-height: 44px;
		font-size: var(--step-body);
		border-radius: var(--radius);
	}

	.field input:focus-visible,
	.field select:focus-visible,
	.field textarea:focus-visible {
		outline: 2px solid #ffffff;
		outline-offset: 2px;
		border-color: #ffffff;
	}

	.field textarea {
		resize: vertical;
		min-height: 120px;
	}

	.field input::placeholder,
	.field textarea::placeholder {
		color: #9ba69e;
	}

	.err {
		color: #fca5a5;
		font-size: 0.85rem;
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
		padding: 1.25rem;
		font-size: var(--step-body);
	}

	.status-box.success {
		background: var(--accent);
		color: var(--accent-ink);
		max-width: 580px;
	}

	.status-box.success p {
		margin-top: 0.3rem;
		font-size: var(--step-small);
		opacity: 0.95;
	}

	.reset-btn {
		margin-top: 0.9rem;
		background: transparent;
		border: 1px solid rgba(255, 255, 255, 0.7);
		color: #ffffff;
		padding: 0.45rem 0.9rem;
		min-height: 40px;
		font-size: var(--step-small);
		cursor: pointer;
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
