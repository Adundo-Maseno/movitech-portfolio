<script lang="ts">
	import { ArrowLeft } from 'lucide-svelte';
	import Workbench from '$lib/components/Workbench.svelte';
</script>

<svelte:head>
	<title>Systems Workbench — Moses Adundo | MoviTech</title>
	<meta
		name="description"
		content="Interactive Data Cleaning ROI Estimator and Grounded AI RFP Readiness Scorer built by Moses Adundo (MoviTech)."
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

<main id="main-content" class="wb-page frame">
	<a href="/" class="back-link">
		<ArrowLeft size={16} aria-hidden="true" />
		<span>Back to portfolio</span>
	</a>

	<h1>Systems workbench</h1>
	<p class="wb-lead">
		Two interactive estimators derived from Moses Adundo’s real deployments at the Ministry of Education (Homa Bay County) and Agri-Experience Ltd.
	</p>

	<Workbench />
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

	.wb-page {
		max-width: 1080px;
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
		font-size: clamp(2.2rem, 4.8vw, 3.8rem);
		margin-bottom: 0.9rem;
	}

	.wb-lead {
		font-size: var(--step-lead);
		color: var(--muted);
		max-width: 58ch;
		margin-bottom: 2.5rem;
	}
</style>
