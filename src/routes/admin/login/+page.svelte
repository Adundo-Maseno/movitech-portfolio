<script lang="ts">
	import { Lock } from 'lucide-svelte';

	let { form } = $props();
</script>

<svelte:head>
	<title>Sign in — MoviTech Admin</title>
</svelte:head>

<main id="main-content" class="login-wrap">
	<div class="login-box">
		<div class="login-head">
			<Lock size={20} aria-hidden="true" />
			<h1>MoviTech Admin</h1>
		</div>
		<p class="login-sub">Sign in to manage projects, writing, and client inquiries for getmovitech.com.</p>

		{#if form?.error}
			<p class="login-error" role="alert">{form.error}</p>
		{/if}

		<form method="POST" class="login-form">
			<label>
				<span>Email</span>
				<input
					type="email"
					name="email"
					required
					value={form?.email ?? ''}
					placeholder="admin@getmovitech.com"
					autocomplete="username"
				/>
			</label>

			<label>
				<span>Password</span>
				<input type="password" name="password" required autocomplete="current-password" />
			</label>

			<button type="submit" class="btn-primary">Sign in</button>
		</form>

		<a href="/" class="back">Return to getmovitech.com</a>
	</div>
</main>

<style>
	.login-wrap {
		min-height: 100svh;
		display: grid;
		place-items: center;
		padding: 1.5rem;
		background: var(--ui-ground);
	}

	.login-box {
		width: 100%;
		max-width: 420px;
		background: var(--ui-surface);
		border: 1px solid var(--ui-border);
		padding: 2rem;
	}

	.login-head {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		margin-bottom: 0.5rem;
		color: var(--accent);
	}

	.login-head h1 {
		font-size: 1.75rem;
		color: var(--ink);
	}

	.login-sub {
		font-size: 0.92rem;
		color: var(--muted);
		margin-bottom: 1.5rem;
	}

	.login-error {
		background: var(--danger-tint);
		color: var(--danger);
		padding: 0.7rem 0.9rem;
		font-size: 0.88rem;
		margin-bottom: 1rem;
	}

	.login-form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.login-form label {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		font-size: 0.88rem;
		font-weight: 500;
	}

	.login-form input {
		height: 42px;
		padding: 0 0.8rem;
		border: 1px solid var(--ui-border);
		background: var(--ui-surface);
	}

	.back {
		display: inline-block;
		margin-top: 1.5rem;
		font-size: 0.88rem;
		color: var(--muted);
	}
</style>
