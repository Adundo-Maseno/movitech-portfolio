<script lang="ts">
	import { ArrowLeft } from 'lucide-svelte';

	let { data } = $props();

	function formatDate(ts: number): string {
		return new Date(ts).toLocaleDateString('en-KE', {
			year: 'numeric',
			month: 'short',
			day: 'numeric'
		});
	}
</script>

<svelte:head>
	<title>Technical Writing — Moses Adundo | MoviTech</title>
	<meta
		name="description"
		content="Notes from Moses Adundo on Python data reconciliation, grounded AI RFP triage, Power BI systems, and offline-first field tools."
	/>
</svelte:head>

<header class="sub-nav frame">
	<a href="/" class="brand-mark">MoviTech</a>
	<nav class="sub-links" aria-label="Primary navigation">
		<a href="/#work">Work</a>
		<a href="/workbench">Workbench</a>
		<a href="/writing">Writing</a>
		<a href="/#contact">Contact</a>
	</nav>
</header>

<main id="main-content" class="writing-main frame">
	<a href="/" class="back-link">
		<ArrowLeft size={16} aria-hidden="true" />
		<span>Back to portfolio</span>
	</a>

	<h1>Technical writing</h1>
	<p class="lead">
		Operational essays on data reconciliation, grounded AI workflows, and resilient ICT systems from field deployments across Kenya.
	</p>

	{#if data.articles.length === 0}
		<p class="empty">No articles published yet.</p>
	{:else}
		<ul class="article-list">
			{#each data.articles as article}
				<li>
					<a href="/writing/{article.slug}" class="article-row">
						<div>
							<h2>{article.title}</h2>
							<p>{article.excerpt}</p>
						</div>
						<div class="article-meta tabular">
							<span>{article.topic}</span>
							<span>{formatDate(article.publishedAt)} · {article.readingTimeMin} min read</span>
						</div>
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</main>

<style>
	.sub-nav {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-top: 1.5rem;
		padding-bottom: 1.5rem;
	}

	.brand-mark {
		font-family: var(--font-display);
		font-size: 1.35rem;
		font-weight: 500;
		text-decoration: none;
		color: var(--ink);
	}

	.sub-links {
		display: flex;
		gap: 1.5rem;
		font-size: 0.95rem;
	}

	.sub-links a {
		text-decoration: none;
		color: var(--muted);
	}

	.sub-links a:hover {
		color: var(--ink);
	}

	.writing-main {
		max-width: 960px;
		padding-top: 2rem;
		padding-bottom: 6rem;
	}

	.back-link {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		font-size: var(--step-small);
		color: var(--muted);
		text-decoration: none;
		margin-bottom: 1.75rem;
	}

	h1 {
		font-size: clamp(2.4rem, 5vw, 4rem);
		margin-bottom: 1rem;
	}

	.lead {
		font-size: var(--step-lead);
		color: var(--muted);
		max-width: 56ch;
		margin-bottom: 3rem;
	}

	.article-list {
		list-style: none;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.article-row {
		display: grid;
		grid-template-columns: 1fr auto;
		gap: 1.5rem;
		align-items: baseline;
		padding: 1.5rem;
		background: var(--surface);
		text-decoration: none;
		transition: background-color 180ms ease;
	}

	.article-row:hover {
		background: var(--surface-strong);
	}

	.article-row h2 {
		font-size: 1.65rem;
		margin-bottom: 0.5rem;
		color: var(--ink);
	}

	.article-row p {
		color: var(--muted);
		font-size: 0.98rem;
		max-width: 60ch;
	}

	.article-meta {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 0.25rem;
		font-size: var(--step-small);
		color: var(--muted);
		white-space: nowrap;
	}

	@media (max-width: 720px) {
		.article-row {
			grid-template-columns: 1fr;
		}
		.article-meta {
			align-items: flex-start;
		}
	}
</style>
