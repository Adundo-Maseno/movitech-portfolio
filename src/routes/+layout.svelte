<script lang="ts">
	import '$lib/styles/tokens.css';
	import { onMount } from 'svelte';

	let { children } = $props();

	onMount(() => {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduced) return;

		document.documentElement.classList.add('js-ready');
		const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						const el = entry.target as HTMLElement;
						const delay = el.dataset.delay ? Number(el.dataset.delay) : 0;
						el.style.transitionDelay = `${delay}ms`;
						el.classList.add('is-visible');
						observer.unobserve(el);
					}
				}
			},
			{ threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
		);

		for (const el of nodes) {
			const rect = el.getBoundingClientRect();
			if (rect.top < window.innerHeight * 0.92) {
				el.classList.add('is-visible');
			} else {
				observer.observe(el);
			}
		}

		return () => observer.disconnect();
	});
</script>

<a class="skip-link" href="#main-content">Skip to main content</a>
{@render children()}
