<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { Plus, Minus, ArrowUpRight, Menu, X } from 'lucide-svelte';
	import Workbench from '$lib/components/Workbench.svelte';
	import ContactForm from '$lib/components/ContactForm.svelte';

	let { data } = $props();

	let mobileMenuOpen = $state(false);
	let menuBtnEl = $state<HTMLButtonElement | null>(null);
	let activeCategory = $state<string>('all');
	let prefilledMessage = $state('');
	let prefillVersion = $state(0);
	let calculatorContext = $state<Record<string, unknown> | null>(null);
	let openCapability = $state<number>(0);

	const categories = [
		{ id: 'all', label: 'All systems' },
		{ id: 'web-apps', label: 'Web & POS apps' },
		{ id: 'ai-automation', label: 'AI & Automation' },
		{ id: 'data-bi', label: 'Data & BI' },
		{ id: 'systems-security', label: 'Systems & Security' }
	];

	let featuredProjects = $derived(data.projects.filter((p) => p.featured === 1).slice(0, 4));
	let leadProject = $derived(featuredProjects[0]);
	let secondaryProjects = $derived(featuredProjects.slice(1, 4));

	let filteredProjects = $derived(
		activeCategory === 'all'
			? data.projects
			: data.projects.filter((p) => p.category === activeCategory)
	);

	function avifPath(jpg: string | null): string {
		return (jpg || '/images/showcase-data-grid.jpg').replace(/\.jpg$/, '.avif');
	}
	function webpPath(jpg: string | null): string {
		return (jpg || '/images/showcase-data-grid.jpg').replace(/\.jpg$/, '.webp');
	}

	function jumpToCategory(cat: string) {
		activeCategory = cat;
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		document.getElementById('work')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
	}

	onMount(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape' && mobileMenuOpen) {
				mobileMenuOpen = false;
				menuBtnEl?.focus();
			}
		};
		const onResize = () => {
			if (window.innerWidth > 760 && mobileMenuOpen) {
				mobileMenuOpen = false;
			}
		};
		window.addEventListener('keydown', onKey);
		window.addEventListener('resize', onResize);
		return () => {
			window.removeEventListener('keydown', onKey);
			window.removeEventListener('resize', onResize);
		};
	});

	async function handleAttachEstimate(summary: string, payload: Record<string, unknown>) {
		prefilledMessage = summary;
		prefillVersion += 1;
		calculatorContext = payload;
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		document.getElementById('contact')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
		await tick();
		document.getElementById('cf-message')?.focus({ preventScroll: true });
	}

	const measuredOutcomes = [
		{
			figure: '65%',
			label: 'Faster data cleaning across 800+ Homa Bay County schools'
		},
		{
			figure: '33',
			label: 'African & global donor feeds scored live in RFP Hunter v6'
		},
		{
			figure: '500+',
			label: 'Users supported & 200+ endpoints hardened across 9 sub-counties'
		},
		{
			figure: '8',
			label: 'Kenyan retail verticals running offline-first in MovitechPOS'
		}
	];

	const capabilities = [
		{
			title: 'Data Analysis & Reconciliation',
			items: [
				{ name: 'Python validation pipelines & unique-ID deduplication', detail: '65% faster across 800+ schools' },
				{ name: 'Multi-source consolidation (PDFs, Word, Excel, SQL)', detail: 'Audit-ready datasets' },
				{ name: 'Excel financial & operational models (XLOOKUP, Pivot, SUMIFS)', detail: 'KPI tracking' }
			]
		},
		{
			title: 'Business Intelligence & Dashboards',
			items: [
				{ name: 'Executive Power BI & Tableau dashboards', detail: '9 sub-counties unified' },
				{ name: 'Automated daily and weekly management briefs', detail: 'Director-level reporting' },
				{ name: 'Survey-to-dashboard pipelines for donor & NGO programs', detail: 'Offline-first collection' }
			]
		},
		{
			title: 'AI & Workflow Automation',
			items: [
				{ name: 'Retrieval-grounded RFP scoring & real-time bid alerts', detail: '33 donor portals' },
				{ name: 'Google Apps Script & Python internal tools', detail: 'Leave, TaskFlow, Finance' },
				{ name: 'Approval routing & notification workflows', detail: 'Zero manual email chains' }
			]
		},
		{
			title: 'IT Systems & Information Security',
			items: [
				{ name: 'Microsoft 365, Google Workspace & Active Directory administration', detail: 'Identity & access control' },
				{ name: 'Workstation hardening, antivirus & backup baselines', detail: '200+ endpoints deployed' },
				{ name: 'Ticketing & SLA escalation (ServiceNow, JIRA, FreshWorks)', detail: '500+ users supported' }
			]
		},
		{
			title: 'Networks, CCTV & Yeastar PBX',
			items: [
				{ name: 'Yeastar P-Series (PBX/PABX) telephony configuration', detail: 'Certified Technician' },
				{ name: 'IP CCTV, access control & alarm integration', detail: '50+ business clients' },
				{ name: 'LAN/WAN/Wi-Fi/VPN & preventive maintenance audits', detail: '35% fewer recurring faults' }
			]
		},
		{
			title: 'Web Applications & Staff Training',
			items: [
				{ name: 'SvelteKit, Drizzle ORM, Cloudflare D1 & Tauri v2 apps', detail: 'MovitechPOS & KaziRadar' },
				{ name: 'Offline-first Progressive Web Apps & portals', detail: 'BomaSphere & Loan PWA' },
				{ name: 'Hands-on training & operational user guides', detail: '200+ officers & teachers trained' }
			]
		}
	];

	const experienceRecord = [
		{ org: 'Agri-Experience Ltd', role: 'Data Operations & ICT Support', period: '2025–Present' },
		{ org: 'Ministry of Education, Homa Bay', role: 'ICT, Data & Systems Support', period: '2023–2025' },
		{ org: 'JRS Systems', role: 'CCTV & Alarm Systems Technician', period: '2022–2023' },
		{ org: 'Quadworks Enterprises', role: 'ICT Technician', period: '2021–2022' },
		{ org: 'Government of Kenya', role: 'National Data & Biometric Projects (Contract)', period: '2017–2023' },
		{ org: 'Bithost / Ambratel Technologies', role: 'ICT Intern', period: '2018' }
	];

	const credentialsRecord = [
		{ name: 'NEMIS, GHRIS & CBASA County Trainer (200+ staff)', period: '2023–2025' },
		{ name: 'MoviTech Independent Practice (getmovitech.com)', period: 'Nairobi' },
		{ name: 'English & Swahili (Fluent)', period: 'Bilingual' }
	];

	const currentYear = new Date().getFullYear();
</script>

<svelte:head>
	<title>Moses Adundo | MoviTech (getmovitech.com)</title>
	<meta
		name="description"
		content="Moses Adundo (MoviTech, getmovitech.com): IT, Data & Systems Officer in Nairobi building BI dashboards, automated RFP & data pipelines, offline-first POS/ERP software, and resilient infrastructure."
	/>
	<link
		rel="preload"
		as="image"
		type="image/avif"
		href="/images/hero-nairobi-architecture.avif"
		fetchpriority="high"
	/>
	<meta property="og:title" content="Moses Adundo | MoviTech (getmovitech.com)" />
	<meta
		property="og:description"
		content="IT, Data & Systems Officer in Nairobi building BI dashboards, automated pipelines, offline-first POS, and resilient infrastructure."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://getmovitech.com" />
</svelte:head>

<!-- TOP NAVIGATION (Pure White Canvas) -->
<header class="site-header">
	<nav class="top-nav frame" aria-label="Primary navigation">
		<a href="/" class="brand-mark">MoviTech</a>
		<div class="nav-links">
			<a href="#work">Work</a>
			<a href="#capabilities">Capabilities</a>
			<a href="#workbench">Workbench</a>
			<a href="/writing">Writing</a>
			<a href="#about">About</a>
		</div>
		<div class="nav-right">
			<a href="#contact" class="btn-primary nav-cta">
				<span class="roll-wrap">
					<span>Get in touch</span>
					<span aria-hidden="true">Get in touch</span>
				</span>
			</a>
			<button
				bind:this={menuBtnEl}
				type="button"
				class="mobile-menu-btn"
				aria-expanded={mobileMenuOpen}
				aria-controls="mobile-nav-drawer"
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
			>
				{#if mobileMenuOpen}
					<X size={18} aria-hidden="true" />
					<span>Close</span>
				{:else}
					<Menu size={18} aria-hidden="true" />
					<span>Menu</span>
				{/if}
			</button>
		</div>
	</nav>

	{#if mobileMenuOpen}
		<nav id="mobile-nav-drawer" class="mobile-drawer" aria-label="Mobile navigation">
			<a href="#work" onclick={() => (mobileMenuOpen = false)}>Work</a>
			<a href="#capabilities" onclick={() => (mobileMenuOpen = false)}>Capabilities</a>
			<a href="#workbench" onclick={() => (mobileMenuOpen = false)}>Workbench</a>
			<a href="/writing" onclick={() => (mobileMenuOpen = false)}>Writing</a>
			<a href="#about" onclick={() => (mobileMenuOpen = false)}>About</a>
			<a href="#contact" onclick={() => (mobileMenuOpen = false)}>Contact</a>
		</nav>
	{/if}
</header>

<main id="main-content">
	<!-- SECTION 1: PURE LIGHT-CANVAS TWO-TONE HERO MANIFESTO -->
	<section class="hero-manifesto frame" aria-labelledby="hero-heading">
		<p class="hero-kicker mono">Moses Adundo / Nairobi, Kenya</p>
		<h1 id="hero-heading" class="manifesto-title">
			<span class="line-ink">Engineering systems</span>
			<span class="line-accent">that hold under pressure.</span>
		</h1>
		<p class="manifesto-lead">
			IT, Data & Systems Officer building
			<button type="button" class="discipline-hl" onclick={() => jumpToCategory('data-bi')}>BI dashboards</button>,
			<button type="button" class="discipline-hl" onclick={() => jumpToCategory('ai-automation')}>automated AI pipelines</button>,
			<button type="button" class="discipline-hl" onclick={() => jumpToCategory('web-apps')}>offline-first POS & web apps</button>, and
			<button type="button" class="discipline-hl" onclick={() => jumpToCategory('systems-security')}>resilient enterprise infrastructure</button>
			for teams across East Africa.
		</p>
		<div class="hero-actions">
			<a href="#contact" class="btn-primary">
				<span class="roll-wrap">
					<span>Start a project</span>
					<span aria-hidden="true">Start a project</span>
				</span>
				<ArrowUpRight size={16} aria-hidden="true" />
			</a>
			<a href="#workbench" class="hero-link">Try the ROI & RFP workbench</a>
		</div>
	</section>

	<!-- SECTION 2: ASYMMETRIC 2/3 + 1/3 FEATURED WORK BENTO (Sharp 0px corners, tight 14px gutters) -->
	<section class="bento-section frame" aria-labelledby="featured-heading">
		<h2 id="featured-heading" class="sr-only">Featured systems</h2>

		<div class="bento-grid">
			{#if leadProject}
				<a href="/work/{leadProject.slug}" class="bento-tile bento-lead">
					<picture>
						<source srcset={avifPath(leadProject.imageUrl)} type="image/avif" />
						<source srcset={webpPath(leadProject.imageUrl)} type="image/webp" />
						<img
							src={leadProject.imageUrl || '/images/hero-nairobi-architecture.jpg'}
							alt=""
							width="1344"
							height="756"
							fetchpriority="high"
							decoding="sync"
						/>
					</picture>
					<div class="bento-scrim"></div>
					<div class="bento-top">
						<span class="bento-badge mono">Flagship · {leadProject.year}</span>
						<span class="bento-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
					</div>
					<div class="bento-bottom">
						<h3>{leadProject.title}</h3>
						<p>{leadProject.impactMetric}</p>
					</div>
				</a>
			{/if}

			<div class="bento-side">
				{#each secondaryProjects as proj}
					<a href="/work/{proj.slug}" class="bento-tile bento-sub">
						<picture>
							<source srcset={avifPath(proj.imageUrl)} type="image/avif" />
							<source srcset={webpPath(proj.imageUrl)} type="image/webp" />
							<img
								src={proj.imageUrl || '/images/showcase-data-grid.jpg'}
								alt=""
								width="864"
								height="540"
								loading="lazy"
								decoding="async"
							/>
						</picture>
						<div class="bento-scrim"></div>
						<div class="bento-top">
							<span class="bento-badge mono">{proj.year}</span>
							<span class="bento-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
						</div>
						<div class="bento-bottom">
							<h3>{proj.title}</h3>
							<p>{proj.impactMetric}</p>
						</div>
					</a>
				{/each}
			</div>
		</div>
	</section>

	<!-- SECTION 3: FILTERABLE SELECTED WORK INDEX (Pure White) -->
	<section id="work" class="work-section frame" aria-labelledby="work-heading">
		<div class="work-head" data-reveal>
			<div>
				<h2 id="work-heading" class="section-heading">Selected work</h2>
				<p class="work-count mono">{filteredProjects.length} of {data.projects.length} production systems (2021–2026)</p>
			</div>

			<div class="filter-bar" role="group" aria-label="Filter projects by category">
				{#each categories as cat}
					<button
						type="button"
						aria-pressed={activeCategory === cat.id}
						class={activeCategory === cat.id ? 'filter-btn active' : 'filter-btn'}
						onclick={() => (activeCategory = cat.id)}
					>
						{cat.label}
					</button>
				{/each}
			</div>
		</div>

		<ul class="work-index">
			{#each filteredProjects as project}
				<li>
					<a href="/work/{project.slug}" class="work-row">
						<div class="work-row-main">
							<span class="work-title">
								{project.title}
								{#if project.liveUrl}<span class="live-pill mono">Live</span>{/if}
							</span>
							<span class="work-client">{project.clientOrOrg}</span>
						</div>
						<span class="work-impact">{project.impactMetric}</span>
						<span class="work-end">
							<span class="work-year mono">{project.year}</span>
							<ArrowUpRight size={16} class="row-arrow" aria-hidden="true" />
						</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>

	<!-- SECTION 4: DEEP OBSIDIAN CAPABILITIES BAND (TWK Signature Dark Hairline Accordion) -->
	<section id="capabilities" class="dark-cap-section" aria-labelledby="cap-heading">
		<div class="frame dark-cap-grid">
			<div class="dark-cap-intro" data-reveal>
				<h2 id="cap-heading" class="section-heading on-dark">What I engineer and run</h2>
				<p class="dark-cap-copy">
					From daily Microsoft 365, Active Directory, and Yeastar PBX administration to full-stack SvelteKit, Drizzle D1, and Python data platforms—built end to end without hand-offs.
				</p>
				<p class="dark-availability mono">
					{data.settings.availability_status || 'Open for IT, Data & Systems roles and MoviTech consulting'}
				</p>
			</div>

			<div class="dark-accordion">
				{#each capabilities as cap, i}
					<div class="dark-acc-row">
						<button
							type="button"
							class={openCapability === i ? 'dark-acc-btn open' : 'dark-acc-btn'}
							aria-expanded={openCapability === i}
							onclick={() => (openCapability = openCapability === i ? -1 : i)}
						>
							<span>{cap.title}</span>
							<span class="acc-icon" aria-hidden="true">
								{#if openCapability === i}
									<Minus size={20} strokeWidth={1.5} />
								{:else}
									<Plus size={20} strokeWidth={1.5} />
								{/if}
							</span>
						</button>
						{#if openCapability === i}
							<ul class="dark-acc-items">
								{#each cap.items as item}
									<li>
										<span>{item.name}</span>
										<span class="dark-acc-detail mono">{item.detail}</span>
									</li>
								{/each}
							</ul>
						{/if}
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- SECTION 5: SOFT EMERALD-TINT STATS & INTERACTIVE WORKBENCH -->
	<section id="workbench" class="tint-section" aria-labelledby="workbench-heading">
		<div class="frame">
			<dl class="stats-bar" aria-label="Measured operational outcomes" data-reveal>
				{#each measuredOutcomes as item}
					<div class="stat-cell">
						<dt class="stat-figure">{item.figure}</dt>
						<dd class="stat-label">{item.label}</dd>
					</div>
				{/each}
			</dl>

			<div class="workbench-intro" data-reveal>
				<h2 id="workbench-heading" class="section-heading">Systems workbench</h2>
				<p class="workbench-copy">
					Test two live operational models calibrated on real deployments: estimate hours recovered from automated spreadsheet reconciliation, or score a donor RFP against eligibility criteria.
				</p>
			</div>

			<div data-reveal data-delay="60">
				<Workbench onAttachEstimate={handleAttachEstimate} />
			</div>
		</div>
	</section>

	<!-- SECTION 6: BACKGROUND, EXPERIENCE & TECHNICAL WRITING (Pure White) -->
	<section id="about" class="about-section frame" aria-labelledby="about-heading">
		<div class="about-grid">
			<div data-reveal>
				<h2 id="about-heading" class="section-heading">Background and record</h2>
				<p class="about-statement">
					Five years across Kenyan public-sector institutions and private agribusiness. Whether hardening 200 Windows workstations, wiring IP CCTV and Yeastar PBX networks, or shipping SvelteKit, Drizzle, and Python platforms, the measure is downtime avoided and hours returned to teams.
				</p>

				<dl class="facts-inline">
					<div>
						<dt>Education</dt>
						<dd>BSc Computer Science, Maseno University (2015–2021)</dd>
					</div>
					<div>
						<dt>Certification</dt>
						<dd>Yeastar P-Series (PBX/PABX) Certified Technician</dd>
					</div>
				</dl>

				<h3 class="record-subhead">Experience</h3>
				<ul class="record-list">
					{#each experienceRecord as item}
						<li>
							<div>
								<strong>{item.org}</strong>
								<span class="record-sub">{item.role}</span>
							</div>
							<span class="record-year mono">{item.period}</span>
						</li>
					{/each}
				</ul>

				<h3 class="record-subhead mt-sub">Additional credentials</h3>
				<ul class="record-list">
					{#each credentialsRecord as item}
						<li>
							<strong>{item.name}</strong>
							<span class="record-year mono">{item.period}</span>
						</li>
					{/each}
				</ul>
			</div>

			{#if data.articles.length > 0}
				<div class="writing-col" data-reveal data-delay="70">
					<div class="writing-head">
						<h2>Technical writing</h2>
						<a href="/writing" class="text-link">All articles</a>
					</div>
					<ul class="writing-list">
						{#each data.articles as article}
							<li>
								<a href="/writing/{article.slug}">
									<span class="writing-title">{article.title}</span>
									<span class="writing-meta mono">{article.topic} / {article.readingTimeMin} min</span>
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/if}
		</div>
	</section>

	<!-- SECTION 7: CONTACT (Midnight Graphite) -->
	<section id="contact" class="contact-section" aria-labelledby="contact-heading">
		<div class="frame contact-inner">
			<div class="contact-top" data-reveal>
				<h2 id="contact-heading" class="section-heading on-dark">Start a project</h2>
				<p class="contact-prompt">
					Write about IT & Data leadership roles, BI dashboards, Python automation, or MoviTech consulting.
				</p>
			</div>

			<div class="contact-grid" data-reveal data-delay="60">
				<ContactForm {prefilledMessage} {prefillVersion} {calculatorContext} />

				<div class="contact-direct">
					<div class="direct-group">
						<h3>Email</h3>
						<a href="mailto:moses.ochieng.adundo@gmail.com" class="direct-email">
							moses.ochieng.adundo@gmail.com
						</a>
					</div>
					<div class="direct-group">
						<h3>Direct line</h3>
						<a href="tel:+254708877719" class="mono">+254 708 877 719</a>
						<p>Nairobi, Kenya (East Africa Time)</p>
					</div>
				</div>
			</div>
		</div>
	</section>
</main>

<!-- SECTION 8: 50/50 ARCHITECTURAL EDITORIAL FOOTER (TWK Pattern) -->
<footer class="site-footer">
	<div class="frame footer-split">
		<div class="footer-statement">
			<p>
				<span class="footer-accent">MoviTech</span> is the independent systems, data, and software engineering practice of Moses Adundo in Nairobi.
			</p>
			<span class="footer-copy mono">© {currentYear} Moses Adundo · getmovitech.com</span>
		</div>

		<div class="footer-grid-2x2">
			<div class="footer-cell">
				<p class="col-head">Location</p>
				<p class="col-muted">Nairobi, Kenya</p>
				<p class="col-muted mono">UTC+3 (EAT)</p>
			</div>

			<nav class="footer-cell" aria-label="Footer navigation">
				<p class="col-head">Navigation</p>
				<ul class="footer-list">
					<li><a href="#work">Selected work</a></li>
					<li><a href="#capabilities">Capabilities</a></li>
					<li><a href="#workbench">Systems workbench</a></li>
					<li><a href="/writing">Technical writing</a></li>
				</ul>
			</nav>

			<nav class="footer-cell" aria-label="Live products">
				<p class="col-head">Live products</p>
				<ul class="footer-list">
					<li>
						<a href="https://e-pos.getmovitech.com/" target="_blank" rel="noreferrer">
							MovitechPOS<span class="sr-only"> (opens in new tab)</span>
						</a>
					</li>
					<li>
						<a href="https://kaziradar.getmovitech.com" target="_blank" rel="noreferrer">
							KaziRadar<span class="sr-only"> (opens in new tab)</span>
						</a>
					</li>
					<li>
						<a href="https://rentalpropertymanagement.pages.dev/" target="_blank" rel="noreferrer">
							BomaSphere PMS<span class="sr-only"> (opens in new tab)</span>
						</a>
					</li>
					<li>
						<a href="https://adundo.pythonanywhere.com" target="_blank" rel="noreferrer">
							Loan PWA<span class="sr-only"> (opens in new tab)</span>
						</a>
					</li>
				</ul>
			</nav>

			<div class="footer-cell">
				<p class="col-head">Profiles</p>
				<ul class="footer-list">
					<li>
						<a href="https://github.com/Adundo-Maseno" target="_blank" rel="noreferrer">
							GitHub<span class="sr-only"> (opens in new tab)</span>
						</a>
					</li>
					<li>
						<a href="https://linkedin.com/in/m-adundo" target="_blank" rel="noreferrer">
							LinkedIn<span class="sr-only"> (opens in new tab)</span>
						</a>
					</li>
					<li><a href="mailto:moses.ochieng.adundo@gmail.com">Email directly</a></li>
				</ul>
			</div>
		</div>
	</div>
</footer>

<style>
	/* High-contrast focus rings on dark bands */
	.dark-cap-section :focus-visible,
	.contact-section :focus-visible,
	.site-footer :focus-visible,
	.mobile-drawer :focus-visible {
		outline-color: #ffffff;
	}

	/* HEADER & NAV */
	.site-header {
		background: var(--bg);
		border-bottom: 1px solid var(--border);
		position: sticky;
		top: 0;
		z-index: 40;
	}

	.top-nav {
		height: 76px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
	}

	.brand-mark {
		font-family: var(--font-display);
		font-size: 1.3rem;
		font-weight: 700;
		letter-spacing: -0.03em;
		text-decoration: none;
		color: var(--ink);
	}

	.nav-links {
		display: flex;
		align-items: center;
		gap: 2rem;
		font-size: var(--step-small);
		font-weight: 500;
	}

	.nav-links a {
		color: var(--muted);
		text-decoration: none;
		padding: 0.5rem 0;
		transition: color 160ms ease;
	}

	@media (hover: hover) and (pointer: fine) {
		.nav-links a:hover {
			color: var(--ink);
		}
	}

	.nav-right {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.nav-cta {
		min-height: 40px;
		padding: 0.55rem 1.15rem;
	}

	.mobile-menu-btn {
		display: none;
		align-items: center;
		gap: 0.45rem;
		background: var(--surface);
		border: 1px solid var(--border);
		color: var(--ink);
		padding: 0.5rem 0.9rem;
		min-height: 44px;
		font-size: var(--step-small);
		font-weight: 500;
		cursor: pointer;
	}

	.mobile-drawer {
		position: fixed;
		top: 76px;
		left: 0;
		right: 0;
		z-index: 50;
		background: var(--dark-bg);
		border-bottom: 1px solid var(--dark-border);
		padding: 1.25rem var(--gutter);
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.mobile-drawer a {
		color: var(--dark-ink);
		text-decoration: none;
		font-size: var(--step-lead);
		padding: 0.6rem 0;
	}

	/* SECTION 1: PURE LIGHT-CANVAS TWO-TONE HERO MANIFESTO */
	.hero-manifesto {
		padding-top: clamp(4.25rem, 9vw, 7.5rem);
		padding-bottom: clamp(3rem, 5vw, 4.5rem);
		display: flex;
		flex-direction: column;
		gap: 1.75rem;
	}

	.hero-kicker {
		font-size: var(--step-small);
		color: var(--muted);
	}

	.manifesto-title {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: var(--step-display);
		line-height: 0.98;
		letter-spacing: -0.04em;
		max-width: 18ch;
		display: flex;
		flex-direction: column;
	}

	.line-ink {
		color: var(--ink);
	}

	.line-accent {
		color: var(--accent);
	}

	.manifesto-lead {
		font-size: clamp(1.15rem, 1.8vw, 1.4rem);
		line-height: 1.55;
		color: var(--ink);
		max-width: 58ch;
		letter-spacing: -0.01em;
	}

	/* Signature TWK soft tinted baseline discipline highlight */
	.discipline-hl {
		display: inline;
		background: none;
		border: none;
		padding: 0 0.12em;
		margin: 0;
		font: inherit;
		font-weight: 500;
		color: var(--ink);
		cursor: pointer;
		box-shadow: inset 0 -0.45em 0 var(--highlight);
		transition: box-shadow 220ms var(--ease-out-expo), color 180ms ease;
	}

	@media (hover: hover) and (pointer: fine) {
		.discipline-hl:hover {
			box-shadow: inset 0 -1.25em 0 var(--highlight);
			color: var(--accent);
		}
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1.5rem;
		padding-top: 0.5rem;
	}

	.hero-link {
		font-size: var(--step-body);
		font-weight: 500;
		color: var(--ink);
		text-decoration: none;
		box-shadow: inset 0 -0.35em 0 var(--highlight);
		padding: 0.25rem 0.15rem;
		transition: box-shadow 200ms var(--ease-out-expo);
	}

	@media (hover: hover) and (pointer: fine) {
		.hero-link:hover {
			box-shadow: inset 0 -1.2em 0 var(--highlight);
		}
	}

	/* SECTION 2: ASYMMETRIC 2/3 + 1/3 FEATURED WORK BENTO (0px corners, 14px gutters) */
	.bento-section {
		padding-bottom: var(--section-gap);
	}

	.bento-grid {
		display: grid;
		grid-template-columns: 1.55fr 1fr;
		gap: 14px;
		align-items: stretch;
	}

	.bento-side {
		display: grid;
		grid-template-rows: repeat(3, 1fr);
		gap: 14px;
	}

	.bento-tile {
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		overflow: hidden;
		border-radius: 0;
		text-decoration: none;
		color: #ffffff;
		background: var(--dark-bg);
	}

	.bento-lead {
		min-height: 560px;
	}

	.bento-sub {
		min-height: 178px;
	}

	.bento-tile img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 600ms var(--ease-out-expo);
	}

	@media (hover: hover) and (pointer: fine) {
		.bento-tile:hover img {
			transform: scale(1.04);
		}
		.bento-tile:hover .bento-arrow {
			transform: translate(3px, -3px);
			background: var(--accent-bright);
			color: #06150e;
		}
	}

	.bento-scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			to top,
			rgba(11, 14, 13, 0.9) 0%,
			rgba(11, 14, 13, 0.32) 52%,
			rgba(11, 14, 13, 0.45) 100%
		);
	}

	.bento-top,
	.bento-bottom {
		position: relative;
		z-index: 2;
		padding: 1.25rem 1.5rem;
	}

	.bento-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.bento-badge {
		font-size: 0.78rem;
		padding: 0.25rem 0.6rem;
		background: rgba(11, 14, 13, 0.72);
		color: #e6f2eb;
	}

	.bento-arrow {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 36px;
		height: 36px;
		background: rgba(255, 255, 255, 0.14);
		color: #ffffff;
		transition: transform 200ms var(--ease-out-expo), background-color 200ms ease, color 200ms ease;
	}

	.bento-bottom h3 {
		font-size: clamp(1.35rem, 2vw, 1.85rem);
		color: #ffffff;
		margin-bottom: 0.35rem;
	}

	.bento-lead .bento-bottom h3 {
		font-size: clamp(1.85rem, 3vw, 2.75rem);
	}

	.bento-bottom p {
		font-size: var(--step-small);
		color: #e1e8e4;
		max-width: 48ch;
	}

	/* SHARED SECTION HEADINGS */
	.section-heading {
		font-size: var(--step-head);
		color: var(--ink);
		margin-bottom: 1.25rem;
	}

	.section-heading.on-dark {
		color: var(--dark-ink);
	}

	.text-link {
		font-size: var(--step-small);
		font-weight: 500;
		color: var(--accent);
	}

	/* SECTION 3: FILTERABLE SELECTED WORK INDEX */
	.work-section {
		padding-bottom: var(--section-gap);
	}

	.work-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-end;
		gap: 1.25rem;
		margin-bottom: 1.75rem;
	}

	.work-head .section-heading {
		margin-bottom: 0.35rem;
	}

	.work-count {
		font-size: var(--step-small);
		color: var(--muted);
	}

	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.filter-btn {
		min-height: 40px;
		padding: 0.4rem 0.95rem;
		border: 1px solid var(--border);
		background: var(--bg);
		color: var(--muted);
		font-size: var(--step-small);
		font-weight: 500;
		cursor: pointer;
		transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease;
	}

	.filter-btn.active {
		background: var(--ink);
		color: #ffffff;
		border-color: var(--ink);
	}

	.work-index {
		list-style: none;
		padding: 0;
		border-top: 1px solid var(--border-strong);
	}

	.work-row {
		display: grid;
		grid-template-columns: 1.15fr 1.35fr auto;
		align-items: baseline;
		gap: 1.5rem;
		padding: 1.15rem 0.75rem;
		border-bottom: 1px solid var(--border);
		text-decoration: none;
		color: var(--ink);
		transition: background-color 160ms ease;
	}

	@media (hover: hover) and (pointer: fine) {
		.work-row:hover {
			background: var(--surface);
		}
		.work-row:hover :global(.row-arrow) {
			transform: translate(2px, -2px);
			color: var(--accent);
		}
	}

	.work-row-main {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.work-title {
		font-family: var(--font-display);
		font-size: 1.15rem;
		font-weight: 600;
		color: var(--ink);
		display: inline-flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
	}

	.live-pill {
		font-size: 0.72rem;
		padding: 0.1rem 0.45rem;
		background: var(--accent-tint-100);
		color: var(--accent);
		font-weight: 500;
	}

	.work-client {
		font-size: var(--step-small);
		color: var(--muted);
	}

	.work-impact {
		font-size: var(--step-body);
		color: var(--ink);
	}

	.work-end {
		display: inline-flex;
		align-items: center;
		gap: 0.75rem;
		white-space: nowrap;
	}

	.work-year {
		font-size: var(--step-small);
		color: var(--muted);
	}

	:global(.row-arrow) {
		color: var(--muted);
		transition: transform 160ms ease, color 160ms ease;
	}

	/* SECTION 4: DEEP OBSIDIAN CAPABILITIES BAND (TWK Hairline Accordion) */
	.dark-cap-section {
		background-color: var(--dark-bg);
		color: var(--dark-ink);
		padding-top: var(--section-gap);
		padding-bottom: var(--section-gap);
	}

	.dark-cap-grid {
		display: grid;
		grid-template-columns: 0.9fr 1.25fr;
		gap: clamp(2.5rem, 6vw, 5.5rem);
		align-items: start;
	}

	.dark-cap-copy {
		font-size: var(--step-lead);
		line-height: 1.5;
		color: var(--dark-muted);
		margin-bottom: 1.75rem;
	}

	.dark-availability {
		font-size: var(--step-small);
		color: var(--accent-bright);
		padding-top: 1rem;
		border-top: 1px solid var(--dark-border);
	}

	.dark-accordion {
		border-top: 1px solid var(--dark-border);
	}

	.dark-acc-row {
		border-bottom: 1px solid var(--dark-border);
	}

	.dark-acc-btn {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 1.35rem 0;
		min-height: 60px;
		background: transparent;
		border: none;
		font-family: var(--font-display);
		font-size: clamp(1.15rem, 1.8vw, 1.45rem);
		font-weight: 500;
		color: var(--dark-ink);
		text-align: left;
		cursor: pointer;
		transition: color 180ms ease;
	}

	.acc-icon {
		color: var(--dark-muted);
		transition: color 180ms ease;
		flex-shrink: 0;
	}

	.dark-acc-btn.open .acc-icon,
	.dark-acc-btn:hover .acc-icon {
		color: var(--accent-bright);
	}

	.dark-acc-btn:hover {
		color: #ffffff;
	}

	.dark-acc-items {
		list-style: none;
		padding: 0 0 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.dark-acc-items li {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1.25rem;
		font-size: var(--step-body);
		color: #e4ebe7;
	}

	.dark-acc-detail {
		font-size: 0.82rem;
		color: var(--accent-bright);
		white-space: nowrap;
	}

	/* SECTION 5: SOFT EMERALD-TINT STATS & WORKBENCH */
	.tint-section {
		background-color: var(--tint-band);
		color: var(--ink);
		padding-top: var(--section-gap);
		padding-bottom: var(--section-gap);
	}

	.stats-bar {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1.5rem;
		padding-bottom: clamp(3rem, 5vw, 4.5rem);
		margin-bottom: clamp(3rem, 5vw, 4.5rem);
		border-bottom: 1px solid var(--border);
	}

	.stat-cell {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.stat-figure {
		font-family: var(--font-display);
		font-size: clamp(2.25rem, 4vw, 3.5rem);
		font-weight: 700;
		letter-spacing: -0.04em;
		line-height: 1;
		color: var(--accent);
		font-variant-numeric: tabular-nums;
	}

	.stat-label {
		font-size: var(--step-small);
		color: var(--ink);
		line-height: 1.45;
		max-width: 28ch;
	}

	.workbench-intro {
		display: grid;
		grid-template-columns: 1fr 1.25fr;
		gap: 2rem;
		align-items: end;
		margin-bottom: 2rem;
	}

	.workbench-copy {
		font-size: var(--step-body);
		color: var(--muted);
		max-width: 58ch;
	}

	/* SECTION 6: BACKGROUND & TECHNICAL WRITING (Pure White) */
	.about-section {
		padding-top: var(--section-gap);
		padding-bottom: var(--section-gap);
	}

	.about-grid {
		display: grid;
		grid-template-columns: 1.25fr 0.85fr;
		gap: clamp(2.5rem, 6vw, 5.5rem);
		align-items: start;
	}

	.about-statement {
		font-size: var(--step-lead);
		line-height: 1.48;
		color: var(--ink);
		margin-bottom: 2rem;
	}

	.facts-inline {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.5rem;
		padding: 1.25rem 0;
		margin-bottom: 2rem;
		border-top: 1px solid var(--border);
		border-bottom: 1px solid var(--border);
	}

	.facts-inline dt {
		font-size: var(--step-small);
		color: var(--muted);
		margin-bottom: 0.2rem;
	}

	.facts-inline dd {
		font-size: var(--step-body);
		font-weight: 500;
		color: var(--ink);
	}

	.record-subhead {
		font-family: var(--font-body);
		font-size: var(--step-small);
		font-weight: 600;
		color: var(--muted);
		margin-bottom: 0.9rem;
		padding-bottom: 0.5rem;
		border-bottom: 1px solid var(--border);
	}

	.mt-sub {
		margin-top: 2.25rem;
	}

	.record-list {
		list-style: none;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.95rem;
	}

	.record-list li {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
		font-size: var(--step-body);
		color: var(--ink);
	}

	.record-sub {
		display: block;
		font-size: var(--step-small);
		color: var(--muted);
	}

	.record-year {
		font-size: 0.82rem;
		color: var(--muted);
		white-space: nowrap;
	}

	.writing-head {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		margin-bottom: 1.25rem;
	}

	.writing-head h2 {
		font-size: var(--step-head);
		color: var(--ink);
	}

	.writing-list {
		list-style: none;
		padding: 0;
		border-top: 1px solid var(--border-strong);
	}

	.writing-list a {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		padding: 1.15rem 0.5rem;
		border-bottom: 1px solid var(--border);
		text-decoration: none;
		transition: background-color 160ms ease;
	}

	@media (hover: hover) and (pointer: fine) {
		.writing-list a:hover {
			background: var(--surface);
		}
	}

	.writing-title {
		font-family: var(--font-display);
		font-size: 1.15rem;
		font-weight: 600;
		color: var(--ink);
		line-height: 1.3;
	}

	.writing-meta {
		font-size: 0.82rem;
		color: var(--muted);
	}

	/* SECTION 7: CONTACT (Midnight Graphite) */
	.contact-section {
		background-color: var(--inverse-bg);
		color: var(--inverse-ink);
		padding-top: clamp(4.5rem, 8vw, 6.5rem);
		padding-bottom: clamp(4rem, 7vw, 5.5rem);
	}

	.contact-inner {
		display: flex;
		flex-direction: column;
		gap: 2.25rem;
	}

	.contact-top {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: flex-end;
		gap: 1.5rem;
	}

	.contact-prompt {
		font-size: var(--step-lead);
		color: var(--inverse-muted);
		max-width: 48ch;
	}

	.contact-grid {
		display: grid;
		grid-template-columns: 1.25fr 0.75fr;
		gap: clamp(2rem, 5vw, 5rem);
		align-items: start;
	}

	.contact-direct {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}

	.direct-group {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.direct-group h3 {
		font-family: var(--font-body);
		font-size: var(--step-small);
		color: var(--inverse-muted);
		font-weight: 500;
	}

	.direct-email {
		font-family: var(--font-display);
		font-size: 1.25rem;
		font-weight: 600;
		color: var(--inverse-ink);
		text-decoration: none;
		overflow-wrap: anywhere;
	}

	.direct-email:hover {
		color: var(--accent-bright);
	}

	.direct-group a {
		color: var(--inverse-ink);
		text-decoration: none;
		font-size: var(--step-body);
	}

	.direct-group p {
		color: var(--inverse-muted);
		font-size: var(--step-small);
	}

	/* SECTION 8: 50/50 ARCHITECTURAL EDITORIAL FOOTER */
	.site-footer {
		background-color: var(--inverse-bg);
		color: var(--inverse-ink);
		border-top: 1px solid rgba(255, 255, 255, 0.1);
		padding-top: 3.5rem;
		padding-bottom: 3rem;
	}

	.footer-split {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: clamp(2.5rem, 6vw, 5rem);
		align-items: start;
	}

	.footer-statement {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 2.5rem;
	}

	.footer-statement p {
		font-family: var(--font-display);
		font-size: clamp(1.45rem, 2.4vw, 2.1rem);
		font-weight: 600;
		line-height: 1.25;
		letter-spacing: -0.025em;
		color: var(--inverse-ink);
		max-width: 24ch;
	}

	.footer-accent {
		color: var(--accent-bright);
	}

	.footer-copy {
		font-size: 0.82rem;
		color: var(--inverse-muted);
	}

	.footer-grid-2x2 {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 2rem;
	}

	.footer-cell {
		padding-top: 1rem;
		border-top: 1px solid rgba(255, 255, 255, 0.14);
	}

	.col-head {
		color: var(--accent-bright);
		font-size: var(--step-small);
		font-weight: 600;
		margin-bottom: 0.65rem;
	}

	.footer-list {
		list-style: none;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.col-muted,
	.footer-list a {
		color: var(--inverse-muted);
		font-size: var(--step-small);
		text-decoration: none;
	}

	.footer-list a:hover {
		color: #ffffff;
		text-decoration: underline;
	}

	/* RESPONSIVE */
	@media (max-width: 960px) {
		.bento-grid,
		.dark-cap-grid,
		.workbench-intro,
		.about-grid,
		.contact-grid,
		.footer-split {
			grid-template-columns: 1fr;
		}
		.bento-lead {
			min-height: 400px;
		}
		.stats-bar {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 760px) {
		.nav-links,
		.nav-cta {
			display: none;
		}
		.mobile-menu-btn {
			display: inline-flex;
		}
		.work-row {
			grid-template-columns: 1fr;
			gap: 0.45rem;
			padding: 1rem 0;
		}
		.dark-acc-items li {
			flex-direction: column;
			gap: 0.25rem;
		}
		.facts-inline,
		.footer-grid-2x2 {
			grid-template-columns: 1fr;
		}
	}
</style>
