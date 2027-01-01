<script lang="ts">
	import '$lib/styles/tokens.css';
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';

	let { children } = $props();

	let activeObserver: IntersectionObserver | null = null;

	function observeReveals() {
		activeObserver?.disconnect();
		activeObserver = null;

		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
		if (reduced || nodes.length === 0) {
			document.documentElement.classList.remove('js-ready');
			return;
		}

		// Batch layout reads BEFORE mutating classes to avoid forced reflow
		const viewportCut = window.innerHeight * 0.94;
		const aboveFold: HTMLElement[] = [];
		const belowFold: HTMLElement[] = [];

		for (const el of nodes) {
			if (el.getBoundingClientRect().top < viewportCut) {
				aboveFold.push(el);
			} else {
				belowFold.push(el);
			}
		}

		for (const el of aboveFold) {
			el.classList.add('is-visible');
		}
		document.documentElement.classList.add('js-ready');

		activeObserver = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						const el = entry.target as HTMLElement;
						const delay = el.dataset.delay ? Number(el.dataset.delay) : 0;
						el.style.transitionDelay = `${delay}ms`;
						el.classList.add('is-visible');
						activeObserver?.unobserve(el);
					}
				}
			},
			{ threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
		);

		for (const el of belowFold) {
			activeObserver.observe(el);
		}
	}

	onMount(() => {
		observeReveals();
		return () => activeObserver?.disconnect();
	});

	afterNavigate(() => {
		observeReveals();
	});
</script>

<a class="skip-link" href="#main-content">Skip to main content</a>
{@render children()}
