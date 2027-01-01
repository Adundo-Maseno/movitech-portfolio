<script lang="ts">
	let { data, form } = $props();

	function fmtDate(ts: number): string {
		return new Date(ts).toLocaleDateString('en-KE', {
			month: 'short',
			day: 'numeric',
			year: 'numeric'
		});
	}
</script>

<svelte:head>
	<title>Overview — MoviTech Admin</title>
</svelte:head>

<div class="page-head">
	<div>
		<h1>Overview</h1>
		<p class="sub">Live Drizzle / D1 summary for getmovitech.com</p>
	</div>
	<a href="/admin/projects" class="btn-primary">Manage projects</a>
</div>

<section class="kpi-strip" aria-label="Database counts">
	<div class="kpi-cell">
		<span class="kpi-label">Case studies</span>
		<span class="kpi-value tabular">{data.stats.totalProjects}</span>
		<span class="kpi-cap">Stored in D1</span>
	</div>
	<div class="kpi-cell">
		<span class="kpi-label">Articles</span>
		<span class="kpi-value tabular">{data.stats.totalArticles}</span>
		<span class="kpi-cap">Technical writing</span>
	</div>
	<div class="kpi-cell">
		<span class="kpi-label">New inquiries</span>
		<span class="kpi-value tabular">{data.stats.newInquiries}</span>
		<span class="kpi-cap">Awaiting review</span>
	</div>
	<div class="kpi-cell">
		<span class="kpi-label">Total inquiries</span>
		<span class="kpi-value tabular">{data.stats.totalInquiries}</span>
		<span class="kpi-cap">All time</span>
	</div>
</section>

<div class="overview-grid">
	<section class="panel-card">
		<div class="card-head">
			<h2>Recent inquiries</h2>
			<a href="/admin/inquiries" class="view-all">View all</a>
		</div>

		{#if data.recentInquiries.length === 0}
			<p class="empty">No inquiries submitted yet. Test the contact form on getmovitech.com to see entries here.</p>
		{:else}
			<ul class="recent-list">
				{#each data.recentInquiries as item}
					<li>
						<div>
							<strong>{item.name}</strong>
							<span class="muted"> · {item.email}</span>
							<p class="msg-preview">{item.message.slice(0, 110)}{item.message.length > 110 ? '…' : ''}</p>
						</div>
						<div class="recent-meta">
							<span class="pill" data-status={item.status}>{item.status}</span>
							<span class="muted tabular">{fmtDate(item.createdAt)}</span>
						</div>
					</li>
				{/each}
			</ul>
		{/if}
	</section>

	<div class="right-rail">
		<section class="panel-card">
			<h2>Availability & site settings</h2>
			{#if form?.saved}
				<p class="saved-banner">Settings updated on getmovitech.com.</p>
			{/if}
			<form method="POST" action="?/updateAvailability" class="settings-form">
				<label>
					<span>Public availability line</span>
					<input
						type="text"
						name="availability_status"
						value={data.settings.availability_status ?? ''}
						required
					/>
				</label>
				<label>
					<span>Location</span>
					<input type="text" name="location" value={data.settings.location ?? 'Nairobi, Kenya'} required />
				</label>
				<button type="submit" class="btn-primary">Save settings</button>
			</form>
		</section>

		<section class="panel-card">
			<h2>Admin account & password</h2>
			<p class="sub">Update your login email or rotate your password. Changing your password signs out other devices.</p>
			{#if form?.credError}
				<p class="error-banner" role="alert">{form.credError}</p>
			{/if}
			{#if form?.credSaved}
				<p class="saved-banner" role="status">Admin credentials updated in Cloudflare D1.</p>
			{/if}
			<form method="POST" action="?/changeCredentials" class="settings-form">
				<label>
					<span>Admin email</span>
					<input
						type="email"
						name="new_email"
						value={data.adminUser?.email ?? 'moses@getmovitech.com'}
						required
					/>
				</label>
				<label>
					<span>Current password</span>
					<input type="password" name="current_password" required autocomplete="current-password" />
				</label>
				<label>
					<span>New password (min 8 chars)</span>
					<input type="password" name="new_password" minlength="8" autocomplete="new-password" placeholder="Leave blank to keep current" />
				</label>
				<label>
					<span>Confirm new password</span>
					<input type="password" name="confirm_password" minlength="8" autocomplete="new-password" />
				</label>
				<button type="submit" class="btn-primary">Update credentials</button>
			</form>
		</section>
	</div>
</div>

<style>
	.page-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-end;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	h1 {
		font-family: var(--font-body);
		font-size: 1.5rem;
		font-weight: 600;
		letter-spacing: -0.01em;
	}

	.sub {
		font-size: 0.9rem;
		color: var(--muted);
		margin-top: 0.25rem;
	}

	.kpi-strip {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		background: var(--ui-surface);
		border: 1px solid var(--ui-border);
		margin-bottom: 1.5rem;
	}

	.kpi-cell {
		padding: 1.15rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		border-right: 1px solid var(--ui-border);
	}

	.kpi-cell:last-child {
		border-right: none;
	}

	.kpi-label {
		font-size: 0.85rem;
		color: var(--muted);
	}

	.kpi-value {
		font-size: 1.65rem;
		font-weight: 600;
		color: var(--ink);
	}

	.kpi-cap {
		font-size: 0.78rem;
		color: var(--muted);
	}

	.overview-grid {
		display: grid;
		grid-template-columns: 1fr 380px;
		gap: 1.5rem;
		align-items: start;
	}

	.panel-card {
		background: var(--ui-surface);
		border: 1px solid var(--ui-border);
		padding: 1.25rem;
	}

	.card-head {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 1rem;
	}

	h2 {
		font-family: var(--font-body);
		font-size: 1rem;
		font-weight: 600;
		letter-spacing: 0;
	}

	.view-all {
		font-size: 0.85rem;
		color: var(--accent);
		text-decoration: none;
		font-weight: 500;
	}

	.empty {
		font-size: 0.9rem;
		color: var(--muted);
	}

	.recent-list {
		list-style: none;
		padding: 0;
		display: flex;
		flex-direction: column;
	}

	.recent-list li {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.85rem 0;
		border-top: 1px solid var(--ui-border);
		font-size: 0.9rem;
	}

	.msg-preview {
		font-size: 0.84rem;
		color: var(--muted);
		margin-top: 0.25rem;
	}

	.recent-meta {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 0.3rem;
		white-space: nowrap;
	}

	.pill {
		font-size: 0.76rem;
		padding: 0.15rem 0.5rem;
		background: var(--accent-tint-100);
		color: var(--ink);
		font-weight: 500;
	}

	.muted {
		color: var(--muted);
		font-size: 0.82rem;
	}

	.right-rail {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.saved-banner {
		margin-top: 0.75rem;
		padding: 0.6rem 0.85rem;
		background: var(--accent-tint-100);
		font-size: 0.85rem;
	}

	.error-banner {
		margin-top: 0.75rem;
		padding: 0.6rem 0.85rem;
		background: var(--danger-tint);
		color: var(--danger);
		font-size: 0.85rem;
	}

	.settings-form {
		margin-top: 1rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.settings-form label {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		font-size: 0.85rem;
		font-weight: 500;
	}

	.settings-form input {
		height: 40px;
		padding: 0 0.75rem;
		border: 1px solid var(--ui-border);
		background: var(--ui-surface);
	}

	@media (max-width: 960px) {
		.kpi-strip {
			grid-template-columns: repeat(2, 1fr);
		}
		.overview-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
