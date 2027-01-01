<script lang="ts">
	let { data, form } = $props();
	let showCreate = $state(false);
</script>

<svelte:head>
	<title>Projects — MoviTech Admin</title>
</svelte:head>

<div class="head-row">
	<div>
		<h1>Projects & case studies</h1>
		<p class="sub tabular">{data.projects.length} records in D1</p>
	</div>
	<button type="button" class="btn-primary" onclick={() => (showCreate = !showCreate)}>
		{showCreate ? 'Close form' : 'New project'}
	</button>
</div>

{#if form?.error}
	<p class="alert err">{form.error}</p>
{/if}
{#if form?.created}
	<p class="alert ok">Project added to getmovitech.com.</p>
{/if}

{#if showCreate}
	<form method="POST" action="?/create" class="create-panel">
		<div class="grid-2">
			<label><span>Title</span><input name="title" required /></label>
			<label><span>Client / Organization</span><input name="clientOrOrg" required /></label>
			<label>
				<span>Category</span>
				<select name="category">
					<option value="data-bi">Data & BI</option>
					<option value="ai-automation">AI & Automation</option>
					<option value="systems-security">Systems & Security</option>
					<option value="web-apps">Web Applications</option>
				</select>
			</label>
			<label><span>Year</span><input name="year" value="2027" /></label>
		</div>
		<label><span>Measured impact</span><input name="impactMetric" required placeholder="e.g. Cut manual reporting by 50%" /></label>
		<label><span>Summary</span><textarea name="summary" rows="2" required></textarea></label>
		<div class="grid-2">
			<label><span>Problem</span><textarea name="problem" rows="3"></textarea></label>
			<label><span>Solution</span><textarea name="solution" rows="3"></textarea></label>
		</div>
		<div class="grid-3">
			<label><span>Stack (comma separated)</span><input name="stack" placeholder="Python, SQL, Power BI" /></label>
			<label><span>GitHub URL</span><input name="repoUrl" type="url" /></label>
			<label><span>Live URL</span><input name="liveUrl" type="url" /></label>
		</div>
		<button type="submit" class="btn-primary">Save project</button>
	</form>
{/if}

<div class="table-wrap">
<table class="data-table">
	<thead>
		<tr>
			<th>Project</th>
			<th>Organization</th>
			<th>Year</th>
			<th>Status</th>
			<th class="right">Actions</th>
		</tr>
	</thead>
	<tbody>
		{#each data.projects as p}
			<tr>
				<td>
					<a href="/work/{p.slug}" target="_blank" rel="noreferrer" class="row-title">{p.title}</a>
					<div class="row-sub">{p.impactMetric}</div>
				</td>
				<td>{p.clientOrOrg}</td>
				<td class="tabular">{p.year}</td>
				<td>
					<span class={p.published === 0 ? 'badge draft' : 'badge'}>
						{p.published === 1 ? 'Published' : 'Hidden'}
					</span>
				</td>
				<td class="right actions-cell">
					<form method="POST" action="?/togglePublish">
						<input type="hidden" name="id" value={p.id} />
						<input type="hidden" name="published" value={p.published} />
						<button type="submit" class="tbl-btn">{p.published === 1 ? 'Hide' : 'Publish'}</button>
					</form>
					<form
						method="POST"
						action="?/delete"
						onsubmit={(e) => {
							if (!confirm(`Delete "${p.title}" permanently?`)) e.preventDefault();
						}}
					>
						<input type="hidden" name="id" value={p.id} />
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

	.grid-2 {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.9rem;
	}

	.grid-3 {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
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
		color: var(--ink);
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
		.grid-2,
		.grid-3 {
			grid-template-columns: 1fr;
		}
	}
</style>
