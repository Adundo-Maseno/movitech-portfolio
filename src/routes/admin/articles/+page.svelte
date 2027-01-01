<script lang="ts">
	let { data, form } = $props();
	let showCreate = $state(false);
</script>

<svelte:head>
	<title>Writing — MoviTech Admin</title>
</svelte:head>

<div class="head-row">
	<div>
		<h1>Technical writing</h1>
		<p class="sub tabular">{data.articles.length} articles in D1</p>
	</div>
	<button type="button" class="btn-primary" onclick={() => (showCreate = !showCreate)}>
		{showCreate ? 'Close editor' : 'New article'}
	</button>
</div>

{#if form?.error}<p class="alert err">{form.error}</p>{/if}
{#if form?.created}<p class="alert ok">Article published to getmovitech.com/writing.</p>{/if}

{#if showCreate}
	<form method="POST" action="?/create" class="create-panel">
		<div class="grid-3">
			<label><span>Title</span><input name="title" required /></label>
			<label>
				<span>Topic</span>
				<select name="topic">
					<option>Data Operations</option>
					<option>Automation</option>
					<option>Information Security</option>
					<option>Systems</option>
				</select>
			</label>
			<label><span>Reading time (min)</span><input name="readingTimeMin" type="number" value="4" min="1" /></label>
		</div>
		<label><span>Excerpt</span><textarea name="excerpt" rows="2" required></textarea></label>
		<label><span>Body (plain paragraphs, ### headings, - lists)</span><textarea name="bodyMarkdown" rows="8" required></textarea></label>
		<button type="submit" class="btn-primary">Publish article</button>
	</form>
{/if}

<div class="table-wrap">
<table class="data-table">
	<thead>
		<tr>
			<th>Title</th>
			<th>Topic</th>
			<th>Status</th>
			<th class="right">Actions</th>
		</tr>
	</thead>
	<tbody>
		{#each data.articles as a}
			<tr>
				<td>
					<a href="/writing/{a.slug}" target="_blank" rel="noreferrer" class="row-title">{a.title}</a>
					<div class="row-sub">{a.excerpt}</div>
				</td>
				<td>{a.topic}</td>
				<td>
					<span class={a.published === 0 ? 'badge draft' : 'badge'}>
						{a.published === 1 ? 'Published' : 'Draft'}
					</span>
				</td>
				<td class="right actions-cell">
					<form method="POST" action="?/togglePublish">
						<input type="hidden" name="id" value={a.id} />
						<input type="hidden" name="published" value={a.published} />
						<button type="submit" class="tbl-btn">{a.published === 1 ? 'Unpublish' : 'Publish'}</button>
					</form>
					<form
						method="POST"
						action="?/delete"
						onsubmit={(e) => {
							if (!confirm(`Delete article "${a.title}" permanently?`)) e.preventDefault();
						}}
					>
						<input type="hidden" name="id" value={a.id} />
						<button type="submit" class="tbl-btn danger">Delete</button>
					</form>
				</td>
			</tr>
		{/each}
	</tbody>
</table>
</div>

<style>
	.head-row {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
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
	.alert {
		padding: 0.7rem 1rem;
		margin-bottom: 1rem;
		font-size: 0.9rem;
	}
	.alert.ok {
		background: var(--accent-tint-100);
	}
	.alert.err {
		background: var(--danger-tint);
		color: var(--danger);
	}
	.create-panel {
		background: var(--ui-surface);
		border: 1px solid var(--ui-border);
		padding: 1.25rem;
		margin-bottom: 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}
	.grid-3 {
		display: grid;
		grid-template-columns: 2fr 1fr 140px;
		gap: 0.9rem;
	}
	.create-panel label {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		font-size: 0.84rem;
		font-weight: 500;
	}
	.create-panel input,
	.create-panel select,
	.create-panel textarea {
		border: 1px solid var(--ui-border);
		padding: 0.55rem 0.7rem;
		background: var(--ui-surface);
	}
	.data-table {
		width: 100%;
		border-collapse: collapse;
		background: var(--ui-surface);
		border: 1px solid var(--ui-border);
		font-size: 0.9rem;
	}
	.data-table th,
	.data-table td {
		padding: 0.85rem 1rem;
		text-align: left;
		border-bottom: 1px solid var(--ui-border);
	}
	.data-table th {
		font-size: 0.8rem;
		color: var(--muted);
		font-weight: 500;
	}
	.row-title {
		font-weight: 500;
		text-decoration: none;
	}
	.row-sub {
		font-size: 0.8rem;
		color: var(--muted);
	}
	.badge {
		padding: 0.18rem 0.55rem;
		font-size: 0.78rem;
		background: var(--accent-tint-100);
	}
	.badge.draft {
		background: var(--surface);
		color: var(--muted);
	}
	.right {
		text-align: right;
	}
	.actions-cell {
		display: flex;
		justify-content: flex-end;
		gap: 0.45rem;
	}
	.table-wrap {
		width: 100%;
		overflow-x: auto;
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
	@media (max-width: 760px) {
		.grid-3 {
			grid-template-columns: 1fr;
		}
	}
</style>
