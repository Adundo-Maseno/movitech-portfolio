<script lang="ts">
	import { Lock, Eye, EyeOff, ArrowLeft } from 'lucide-svelte';

	let { form } = $props();
	let showPassword = $state(false);
</script>

<svelte:head>
	<title>Sign in | MoviTech Console</title>
</svelte:head>

<main id="main-content" class="login-wrap">
	<div class="login-box">
		<div class="login-brand">
			<span class="brand-word">MoviTech</span>
			<span class="brand-pill mono">Console</span>
		</div>

		<div class="login-head">
			<Lock size={18} aria-hidden="true" />
			<h1>Sign in</h1>
		</div>
		<p class="login-sub">Manage case studies, technical writing, and incoming inquiries for getmovitech.com.</p>

		{#if form?.error}
			<p class="login-error" role="alert">{form.error}</p>
		{/if}

		<form method="POST" class="login-form">
			<div class="field">
				<label for="admin-email">Email</label>
				<input
					id="admin-email"
					type="email"
					name="email"
					required
					value={form?.email ?? ''}
					placeholder="moses@getmovitech.com"
					autocomplete="username"
				/>
			</div>

			<div class="field">
				<label for="admin-password">Password</label>
				<div class="pw-wrap">
					<input
						id="admin-password"
						type={showPassword ? 'text' : 'password'}
						name="password"
						required
						autocomplete="current-password"
					/>
					<button
						type="button"
						class="pw-toggle"
						aria-label={showPassword ? 'Hide password' : 'Show password'}
						onclick={() => (showPassword = !showPassword)}
					>
						{#if showPassword}
							<EyeOff size={16} aria-hidden="true" />
						{:else}
							<Eye size={16} aria-hidden="true" />
						{/if}
					</button>
				</div>
			</div>

			<button type="submit" class="btn-primary submit-btn">
				<span class="roll-wrap">
					<span>Sign in to console</span>
					<span aria-hidden="true">Sign in to console</span>
				</span>
			</button>
		</form>

		<a href="/" class="back">
			<ArrowLeft size={14} aria-hidden="true" />
			<span>Return to getmovitech.com</span>
		</a>
	</div>
</main>

<style>
	.login-wrap {
		min-height: 100svh;
		display: grid;
		place-items: center;
		padding: 1.5rem;
		background: var(--dark-bg);
	}

	.login-box {
		width: 100%;
		max-width: 440px;
		background: var(--ui-surface);
		color: var(--ink);
		padding: 2.25rem;
	}

	.login-brand {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		margin-bottom: 1.75rem;
		padding-bottom: 1.25rem;
		border-bottom: 1px solid var(--ui-border);
	}

	.brand-word {
		font-family: var(--font-display);
		font-size: 1.25rem;
		font-weight: 700;
		letter-spacing: -0.025em;
	}

	.brand-pill {
		font-size: 0.72rem;
		padding: 0.14rem 0.5rem;
		background: var(--accent-tint-100);
		color: var(--accent);
	}

	.login-head {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		margin-bottom: 0.45rem;
		color: var(--accent);
	}

	.login-head h1 {
		font-size: 1.65rem;
		color: var(--ink);
	}

	.login-sub {
		font-size: var(--step-small);
		color: var(--muted);
		margin-bottom: 1.5rem;
		line-height: 1.5;
	}

	.login-error {
		background: var(--danger-tint);
		color: var(--danger);
		padding: 0.75rem 0.95rem;
		font-size: var(--step-small);
		margin-bottom: 1.15rem;
	}

	.login-form {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		font-size: var(--step-small);
		font-weight: 500;
	}

	.field input {
		width: 100%;
		height: 44px;
		padding: 0 0.85rem;
		border: 1px solid var(--ui-border);
		background: var(--ui-surface);
		font-size: var(--step-body);
		border-radius: var(--radius);
	}

	.pw-wrap {
		position: relative;
		display: flex;
		align-items: center;
	}

	.pw-wrap input {
		padding-right: 3rem;
	}

	.pw-toggle {
		position: absolute;
		right: 0.25rem;
		width: 40px;
		height: 40px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		background: transparent;
		border: none;
		color: var(--muted);
		cursor: pointer;
	}

	.pw-toggle:hover {
		color: var(--ink);
	}

	.submit-btn {
		width: 100%;
		margin-top: 0.25rem;
	}

	.back {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		margin-top: 1.5rem;
		font-size: var(--step-small);
		color: var(--muted);
		text-decoration: none;
	}

	.back:hover {
		color: var(--ink);
	}
</style>
