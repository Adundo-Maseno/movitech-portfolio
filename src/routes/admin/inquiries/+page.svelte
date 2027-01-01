<script lang="ts">
	let { data } = $props();
	let filter = $state<'all' | 'new' | 'read' | 'replied' | 'archived'>('all');

	let filtered = $derived(
		filter === 'all' ? data.inquiries : data.inquiries.filter((i) => i.status === filter)
	);

	function formatJson(raw: string): string {
		try {
			return JSON.stringify(JSON.parse(raw), null, 2);
		} catch {
			return raw;
		}
	}

	function fmtDate(ts: number): string {
		return new Date(ts).toLocaleString('en-KE', {
			month: 'short',
			day: 'numeric',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		});
	}
</script>

<svelte:head>
	<title>Inquiries — MoviTech Admin</title>
</svelte:head>

<div class="head-row">
	<div>
		<h1>Inquiries inbox</h1>
		<p class="sub tabular">{filtered.length} shown of {data.inquiries.length} total</p>
	</div>
	<div class="tabs" role="group" aria-label="Filter inquiries by status">
		{#each ['all', 'new', 'read', 'replied', 'archived'] as const as tab}
			<button
				type="button"
				aria-pressed={filter === tab}
				class={filter === tab ? 'active' : ''}
				onclick={() => (filter = tab)}
			>
				{tab}
			</button>
		{/each}
	</div>
</div>

{#if filtered.length === 0}
	<div class="empty-box">No inquiries match this filter yet.</div>
{:else}
	<div class="inq-list">
		{#each filtered as item}
			<article class="inq-card">
				<header class="inq-head">
					<div>
						<strong>{item.name}</strong>
						{#if item.organization}<span class="muted"> ({item.organization})</span>{/if}
						<div class="muted">
							<a href="mailto:{item.email}">{item.email}</a> · {item.inquiryType} · {fmtDate(item.createdAt)}
						</div>
					</div>
					<span class="badge">{item.status}</span>
				</header>

				<p class="inq-msg">{item.message}</p>

				{#if item.calculatorContextJson}
					<details class="calc-details">
						<summary>Attached workbench estimate JSON</summary>
						<pre>{formatJson(item.calculatorContextJson)}</pre>
					</details>
				{/if}

				<footer class="inq-actions">
					<form method="POST" action="?/updateStatus">
						<input type="hidden" name="id" value={item.id} />
						<select name="status" value={item.status} aria-label="Inquiry status">
							<option value="new">new</option>
							<option value="read">read</option>
							<option value="replied">replied</option>
							<option value="archived">archived</option>
						</select>
						<button type="submit" class="tbl-btn">Update status</button>
					</form>
					<form
						method="POST"
						action="?/delete"
						onsubmit={(e) => {
							if (!confirm(`Delete inquiry from "${item.name}" permanently?`)) e.preventDefault();
						}}
					>
						<input type="hidden" name="id" value={item.id} />
						<button type="submit" class="tbl-btn danger">Delete</button>
					</form>
				</footer>
			</article>
		{/each}
	</div>
{/if}

<style>
	.head-row {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-end;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}
	h1 {
		font-family: var(--font-body);
		font-size: 1.45rem;
		font-weight: 600;
	}
	.sub {
		font-size: 0.88rem;
		color: var(--muted);
	}
	.tabs {
		display: flex;
		gap: 0.35rem;
	}
	.tabs button {
		padding: 0.4rem 0.75rem;
		border: 1px solid var(--ui-border);
		background: var(--ui-surface);
		text-transform: capitalize;
		font-size: 0.85rem;
		cursor: pointer;
	}
	.tabs button.active {
		background: var(--accent-tint-100);
		border-color: var(--accent);
		font-weight: 500;
	}
	.empty-box {
		background: var(--ui-surface);
		border: 1px solid var(--ui-border);
		padding: 2rem;
		color: var(--muted);
	}
	.inq-list {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	.inq-card {
		background: var(--ui-surface);
		border: 1px solid var(--ui-border);
		padding: 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}
	.inq-head {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 1rem;
	}
	.muted {
		font-size: 0.84rem;
		color: var(--muted);
	}
	.badge {
		padding: 0.18rem 0.55rem;
		font-size: 0.78rem;
		background: var(--accent-tint-100);
	}
	.inq-msg {
		white-space: pre-wrap;
		font-size: 0.95rem;
		line-height: 1.55;
	}
	.calc-details {
		font-size: 0.82rem;
		background: var(--ui-ground);
		padding: 0.65rem 0.85rem;
	}
	.calc-details pre {
		margin-top: 0.5rem;
		overflow-x: auto;
		font-family: var(--font-mono);
		font-size: 0.78rem;
	}
	.inq-actions {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.75rem;
		padding-top: 0.75rem;
		border-top: 1px solid var(--ui-border);
	}
	.inq-actions form {
		display: flex;
		gap: 0.45rem;
	}
	.inq-actions select {
		border: 1px solid var(--ui-border);
		padding: 0.3rem 0.5rem;
	}
	.tbl-btn {
		min-height: 38px;
		padding: 0.4rem 0.75rem;
		border: 1px solid var(--ui-border);
		background: var(--ui-surface);
		font-size: 0.84rem;
		cursor: pointer;
	}
	.tbl-btn.danger {
		color: var(--danger);
	}
</style>
