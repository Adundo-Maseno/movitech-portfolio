<script lang="ts">
	import { ArrowLeft, ArrowUpRight, Github, Globe } from 'lucide-svelte';
	import Workbench from '$lib/components/Workbench.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>{data.project.title} — Moses Adundo | MoviTech</title>
	<meta name="description" content={data.project.summary} />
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

<main id="main-content" class="case-main frame">
	<a href="/#work" class="back-link">
		<ArrowLeft size={16} aria-hidden="true" />
		<span>All selected work</span>
	</a>

	<div class="case-header">
		<h1>{data.project.title}</h1>
		<p class="case-summary">{data.project.summary}</p>
	</div>

	<dl class="case-facts">
		<div>
			<dt>Organization</dt>
			<dd>{data.project.clientOrOrg}</dd>
		</div>
		<div>
			<dt>Timeline</dt>
			<dd class="tabular">{data.project.year}</dd>
		</div>
		<div>
			<dt>Measured impact</dt>
			<dd>{data.project.impactMetric}</dd>
		</div>
		<div>
			<dt>Stack</dt>
			<dd>{data.project.stack.join(', ')}</dd>
		</div>
	</dl>

	{#if data.project.imageUrl}
		<figure class="case-hero-media">
			<picture>
				<source srcset={data.project.imageUrl.replace(/\.jpg$/, '.avif')} type="image/avif" />
				<source srcset={data.project.imageUrl.replace(/\.jpg$/, '.webp')} type="image/webp" />
				<img
					src={data.project.imageUrl}
					alt={data.project.title}
					width="1344"
					height="756"
					fetchpriority="high"
				/>
			</picture>
		</figure>
	{/if}

	<div class="case-body">
		<section class="case-block">
			<h2>The operational problem</h2>
			<p>{data.project.problem}</p>
		</section>

		<section class="case-block">
			<h2>System architecture and delivery</h2>
			<p>{data.project.solution}</p>
		</section>
	</div>

	{#if data.project.repoUrl || data.project.liveUrl}
		<div class="case-links">
			{#if data.project.liveUrl}
				<a href={data.project.liveUrl} target="_blank" rel="noreferrer" class="btn-primary">
					<Globe size={16} aria-hidden="true" />
					<span>Open live system</span>
					<ArrowUpRight size={15} aria-hidden="true" />
				</a>
			{/if}
			{#if data.project.repoUrl}
				<a href={data.project.repoUrl} target="_blank" rel="noreferrer" class="repo-link">
					<Github size={16} aria-hidden="true" />
					<span>Inspect repository on GitHub</span>
					<ArrowUpRight size={15} aria-hidden="true" />
				</a>
			{/if}
		</div>
	{/if}

	{#if data.project.uiFragmentType === 'rfp-hunter' || data.project.uiFragmentType === 'uic-validator'}
		<section class="case-workbench" aria-labelledby="live-model-heading">
			<h2 id="live-model-heading">Interactive operational model</h2>
			<Workbench initialTab={data.project.uiFragmentType === 'rfp-hunter' ? 'rfp' : 'roi'} />
		</section>
	{/if}

	{#if data.otherProjects.length > 0}
		<section class="more-work" aria-labelledby="more-work-heading">
			<h2 id="more-work-heading">More case studies</h2>
			<div class="more-links">
				{#each data.otherProjects as other}
					<a href="/work/{other.slug}">{other.title}</a>
				{/each}
			</div>
		</section>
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

	.case-main {
		padding-top: 2rem;
		padding-bottom: 6rem;
		max-width: 1120px;
	}

	.back-link {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		font-size: var(--step-small);
		color: var(--muted);
		text-decoration: none;
		margin-bottom: 2rem;
	}

	.back-link:hover {
		color: var(--ink);
	}

	.case-header h1 {
		font-size: clamp(2.2rem, 5.2vw, 4.2rem);
		max-width: 18ch;
		margin-bottom: 1.15rem;
	}

	.case-summary {
		font-size: var(--step-lead);
		color: var(--muted);
		max-width: 58ch;
		line-height: 1.45;
	}

	.case-facts {
		margin-top: 2.5rem;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1.5rem;
		padding: 1.5rem;
		background: var(--surface);
	}

	.case-facts dt {
		font-size: var(--step-small);
		color: var(--muted);
		margin-bottom: 0.3rem;
	}

	.case-facts dd {
		font-size: 0.98rem;
		font-weight: 500;
		color: var(--ink);
	}

	.case-hero-media {
		margin-top: 2.5rem;
		aspect-ratio: 16 / 8;
		overflow: hidden;
		background: var(--surface);
	}

	.case-hero-media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.case-body {
		margin-top: 3.5rem;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: clamp(2rem, 5vw, 4.5rem);
	}

	.case-block h2 {
		font-size: 1.75rem;
		margin-bottom: 0.9rem;
	}

	.case-block p {
		font-size: var(--step-body);
		color: var(--muted);
		line-height: 1.65;
	}

	.case-links {
		margin-top: 2.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1.25rem;
	}

	.repo-link {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		color: var(--ink);
		font-weight: 500;
		min-height: 44px;
	}

	.case-workbench {
		margin-top: 4.5rem;
	}

	.case-workbench h2 {
		font-size: 1.9rem;
		margin-bottom: 1.5rem;
	}

	.more-work {
		margin-top: 5rem;
		background: var(--surface);
		padding: 2rem;
	}

	.more-work h2 {
		font-size: 1.5rem;
		margin-bottom: 1.25rem;
	}

	.more-links {
		display: flex;
		flex-wrap: wrap;
		gap: 1.25rem 2rem;
	}

	.more-links a {
		font-family: var(--font-display);
		font-size: 1.35rem;
		text-decoration: none;
		color: var(--ink);
	}

	.more-links a:hover {
		color: var(--accent);
	}

	@media (max-width: 820px) {
		.case-facts {
			grid-template-columns: repeat(2, 1fr);
		}
		.case-body {
			grid-template-columns: 1fr;
		}
	}
</style>
