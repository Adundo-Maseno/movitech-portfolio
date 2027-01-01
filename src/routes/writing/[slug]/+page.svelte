<script lang="ts">
	import { ArrowLeft } from 'lucide-svelte';

	let { data } = $props();

	const blocks = $derived(
		data.article.bodyMarkdown
			.split(/\n\n+/)
			.map((b) => b.trim())
			.filter(Boolean)
	);

	function parseInline(text: string): Array<{ text: string; bold: boolean }> {
		const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
		return parts.map((part) =>
			part.startsWith('**') && part.endsWith('**')
				? { text: part.slice(2, -2), bold: true }
				: { text: part, bold: false }
		);
	}

	function formatDate(ts: number): string {
		return new Date(ts).toLocaleDateString('en-KE', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	}
</script>

<svelte:head>
	<title>{data.article.title} — Moses Adundo | MoviTech</title>
	<meta name="description" content={data.article.excerpt} />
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

<main id="main-content" class="reader frame">
	<a href="/writing" class="back-link">
		<ArrowLeft size={16} aria-hidden="true" />
		<span>All writing</span>
	</a>

	<article>
		<header class="reader-head">
			<h1>{data.article.title}</h1>
			<p class="reader-meta tabular">
				{data.article.topic} · {formatDate(data.article.publishedAt)} · {data.article.readingTimeMin} min read
			</p>
		</header>

		<div class="prose">
			{#each blocks as block}
				{#if block.startsWith('### ')}
					<h2>{block.slice(4)}</h2>
				{:else if block.startsWith('- ')}
					<ul>
						{#each block.split('\n') as item}
							<li>
								{#each parseInline(item.replace(/^-\s+/, '')) as seg}
									{#if seg.bold}<strong>{seg.text}</strong>{:else}{seg.text}{/if}
								{/each}
							</li>
						{/each}
					</ul>
				{:else if /^\d+\.\s/.test(block)}
					<ol>
						{#each block.split('\n') as item}
							<li>
								{#each parseInline(item.replace(/^\d+\.\s+/, '')) as seg}
									{#if seg.bold}<strong>{seg.text}</strong>{:else}{seg.text}{/if}
								{/each}
							</li>
						{/each}
					</ol>
				{:else}
					<p>
						{#each parseInline(block) as seg}
							{#if seg.bold}<strong>{seg.text}</strong>{:else}{seg.text}{/if}
						{/each}
					</p>
				{/if}
			{/each}
		</div>
	</article>

	<div class="reader-cta">
		<p>Building a similar workflow or hiring for IT & Data Operations?</p>
		<a href="/#contact" class="btn-primary">Start a conversation</a>
	</div>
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

	.reader {
		max-width: 740px;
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
		margin-bottom: 2rem;
	}

	.reader-head h1 {
		font-size: clamp(2.1rem, 4.4vw, 3.4rem);
		margin-bottom: 0.85rem;
	}

	.reader-meta {
		font-size: var(--step-small);
		color: var(--muted);
		margin-bottom: 2.5rem;
	}

	.prose {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		font-size: var(--step-body);
		line-height: 1.7;
		color: var(--ink);
	}

	.prose h2 {
		font-size: 1.65rem;
		margin-top: 1.25rem;
	}

	.prose ul,
	.prose ol {
		padding-left: 1.4rem;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}

	.reader-cta {
		margin-top: 4rem;
		padding: 1.75rem;
		background: var(--surface);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}
</style>
