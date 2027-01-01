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
			label: 'Faster data cleaning across 800+ Homa Bay County schools via Python UIC validation.'
		},
		{
			figure: '33',
			label: 'Live African and global donor feeds scored automatically in RFP Hunter v6.'
		},
		{
			figure: '500+',
			label: 'Users supported and 200+ secured Windows workstations deployed across nine sub-counties.'
		},
		{
			figure: '8',
			label: 'Kenyan business verticals running offline-first inside MovitechPOS across desktop and Android.'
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
		content="Moses Adundo (MoviTech, getmovitech.com): IT, Data & Systems Officer in Nairobi building BI dashboards, automated RFP & data pipelines, POS/ERP software, and resilient infrastructure."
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
		content="IT, Data & Systems Officer in Nairobi building BI dashboards, automated pipelines, and resilient infrastructure."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://getmovitech.com" />
</svelte:head>

<!-- HERO -->
<header class="hero">
	<div class="hero-media" aria-hidden="true">
		<picture>
			<source srcset="/images/hero-nairobi-architecture.avif" type="image/avif" />
			<source srcset="/images/hero-nairobi-architecture.webp" type="image/webp" />
			<img
				src="/images/hero-nairobi-architecture.jpg"
				alt=""
				width="1344"
				height="756"
				class="hero-img"
				fetchpriority="high"
				decoding="sync"
			/>
		</picture>
		<div class="hero-scrim"></div>
	</div>

	<nav class="hero-nav frame" aria-label="Primary navigation">
		<a href="/" class="brand-mark">MoviTech</a>
		<div class="nav-links">
			<a href="#work">Work</a>
			<a href="#workbench">Workbench</a>
			<a href="/writing">Writing</a>
			<a href="#about">About</a>
			<a href="#contact">Contact</a>
		</div>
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
	</nav>

	{#if mobileMenuOpen}
		<nav id="mobile-nav-drawer" class="mobile-drawer" aria-label="Mobile navigation">
			<a href="#work" onclick={() => (mobileMenuOpen = false)}>Work</a>
			<a href="#workbench" onclick={() => (mobileMenuOpen = false)}>Workbench</a>
			<a href="/writing" onclick={() => (mobileMenuOpen = false)}>Writing</a>
			<a href="#about" onclick={() => (mobileMenuOpen = false)}>About</a>
			<a href="#contact" onclick={() => (mobileMenuOpen = false)}>Contact</a>
		</nav>
	{/if}

	<div class="hero-bottom frame">
		<div class="hero-title-group">
			<p class="hero-role mono">IT, Data & Systems Officer / Nairobi, Kenya</p>
			<h1 class="hero-title">Moses Adundo</h1>
			<p class="hero-support">
				Building executive BI dashboards, offline-first POS & ERP platforms, automated Python data pipelines, and resilient enterprise infrastructure.
			</p>
		</div>
		<div class="hero-actions">
			<a href="#contact" class="btn-inverse">Start a project</a>
			<a href="#work" class="hero-secondary">Explore 12 systems</a>
		</div>
	</div>
</header>

<main id="main-content">
	<!-- SECTION 1: INTRO & MEASURED OUTCOMES -->
	<section class="intro-section frame" aria-labelledby="intro-heading">
		<div class="intro-grid">
			<div class="intro-col" data-reveal>
				<h2 id="intro-heading" class="section-heading">Built for operational reliability</h2>
				<p class="intro-lead">
					Software and data only earn their keep when the team relying on them can trust every figure under pressure.
				</p>
				<p>
					At Agri-Experience Ltd, I administer Microsoft 365 and Google Workspace, build Python and SvelteKit workflows, and run RFP Hunter v6 across 33 African and global donor feeds.
				</p>
				<p>
					Previously at the Ministry of Education in Homa Bay County, I built Power BI and Tableau dashboards for nine sub-counties, supported 500+ users, and cut school data-cleaning time by 65%. {data.settings.availability_status || 'Open for IT, Data & Systems roles and MoviTech consulting'}.
				</p>
			</div>

			<dl class="outcomes-ledger" aria-label="Measured operational outcomes">
				{#each measuredOutcomes as item, i}
					<div class="outcome-row" data-reveal data-delay={60 + i * 50}>
						<dt class="outcome-figure mono">{item.figure}</dt>
						<dd class="outcome-label">{item.label}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</section>

	<!-- SECTION 2: FEATURED SYSTEMS (2x2 balanced architectural grid) -->
	<section class="showcase-section frame" aria-labelledby="showcase-heading">
		<div class="section-head-row" data-reveal>
			<h2 id="showcase-heading" class="section-heading">Featured systems</h2>
			<a href="/workbench" class="text-link">Open systems workbench</a>
		</div>

		<div class="featured-grid">
			{#each featuredProjects as proj, i}
				<a href="/work/{proj.slug}" class="featured-card" data-reveal data-delay={i * 60}>
					<div class="featured-media">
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
						<div class="featured-scrim"></div>
						<span class="featured-year mono">{proj.year}</span>
					</div>
					<div class="featured-body">
						<div class="featured-title-row">
							<h3>{proj.title}</h3>
							<ArrowUpRight size={18} class="card-arrow" aria-hidden="true" />
						</div>
						<p class="featured-impact">{proj.impactMetric}</p>
						<div class="stack-row">
							{#each proj.stack.slice(0, 4) as tech}
								<span class="stack-tag mono">{tech}</span>
							{/each}
						</div>
					</div>
				</a>
			{/each}
		</div>
	</section>

	<!-- SECTION 3: SELECTED WORK (Filterable architectural index) -->
	<section id="work" class="work-section frame" aria-labelledby="work-heading">
		<div class="work-head" data-reveal>
			<div>
				<h2 id="work-heading" class="section-heading">Selected work</h2>
				<p class="work-count mono">{filteredProjects.length} of {data.projects.length} systems (2021–2026)</p>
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

	<!-- SECTION 4: LIVE INTERACTIVE WORKBENCH -->
	<section id="workbench" class="workbench-section" aria-labelledby="workbench-heading">
		<div class="frame">
			<div class="workbench-intro" data-reveal>
				<h2 id="workbench-heading" class="section-heading on-green">Systems workbench</h2>
				<p class="workbench-copy">
					Test two operational models calibrated on real deployments: estimate hours recovered from automated spreadsheet reconciliation, or score a donor RFP against eligibility criteria.
				</p>
			</div>

			<div data-reveal data-delay="70">
				<Workbench onAttachEstimate={handleAttachEstimate} />
			</div>
		</div>
	</section>

	<!-- SECTION 5: PRACTICE AND RECORD -->
	<section id="about" class="about-section frame" aria-labelledby="about-heading">
		<h2 id="about-heading" class="section-heading" data-reveal>Background and experience</h2>

		<div class="about-row" data-reveal data-delay="50">
			<dl class="side-facts">
				<div>
					<dt>Based in</dt>
					<dd>{data.settings.location || 'Nairobi, Kenya'}</dd>
				</div>
				<div>
					<dt>Experience</dt>
					<dd>5+ years (Public & Private)</dd>
				</div>
				<div>
					<dt>Education</dt>
					<dd>BSc Computer Science, Maseno University (2015–2021)</dd>
				</div>
				<div>
					<dt>Certification</dt>
					<dd>Yeastar P-Series (PBX/PABX) Certified Technician</dd>
				</div>
			</dl>

			<div class="about-right">
				<p class="wide-statement">
					I bridge day-to-day IT reliability and executive data clarity. Whether hardening 200 Windows workstations, wiring IP CCTV and Yeastar PBX networks, or shipping SvelteKit, Drizzle, and Python platforms, the measure is downtime avoided and hours returned to teams.
				</p>

				<div class="record-columns">
					<div>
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
					</div>

					<div>
						<h3 class="record-subhead">Additional credentials</h3>
						<ul class="record-list">
							{#each credentialsRecord as item}
								<li>
									<strong>{item.name}</strong>
									<span class="record-year mono">{item.period}</span>
								</li>
							{/each}
						</ul>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- SECTION 6: CAPABILITIES & RECENT WRITING (Aligned to full grid) -->
	<section id="capabilities" class="list-section frame" aria-labelledby="list-heading">
		<div class="cap-grid">
			<div>
				<h2 id="list-heading" class="section-heading" data-reveal>Capabilities</h2>
				<div class="bar-stack">
					{#each capabilities as cap, i}
						<div class="cap-bar" data-reveal data-delay={i * 40}>
							<button
								type="button"
								class="cap-summary"
								aria-expanded={openCapability === i}
								onclick={() => (openCapability = openCapability === i ? -1 : i)}
							>
								<span>{cap.title}</span>
								{#if openCapability === i}
									<Minus size={18} aria-hidden="true" />
								{:else}
									<Plus size={18} aria-hidden="true" />
								{/if}
							</button>
							{#if openCapability === i}
								<ul class="cap-items">
									{#each cap.items as item}
										<li>
											<span>{item.name}</span>
											<span class="cap-detail mono">{item.detail}</span>
										</li>
									{/each}
								</ul>
							{/if}
						</div>
					{/each}
				</div>
			</div>

			{#if data.articles.length > 0}
				<div class="writing-col" data-reveal data-delay="90">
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

	<!-- SECTION 7: CONTACT (Obsidian console) -->
	<section id="contact" class="contact-section" aria-labelledby="contact-heading">
		<div class="frame contact-inner">
			<div class="contact-top" data-reveal>
				<h2 id="contact-heading" class="section-heading on-inverse">Contact</h2>
				<p class="contact-prompt">
					Write about IT & Data leadership roles, BI dashboards, Python automation, or MoviTech consulting.
				</p>
			</div>

			<div class="contact-email-wrap" data-reveal data-delay="50">
				<a href="mailto:moses.ochieng.adundo@gmail.com" class="display-email">
					moses.ochieng.adundo<br class="email-break" />@gmail.com
				</a>
			</div>

			<div class="contact-grid" data-reveal data-delay="90">
				<ContactForm {prefilledMessage} {prefillVersion} {calculatorContext} />

				<div class="contact-direct">
					<div class="direct-group">
						<h3>Direct line</h3>
						<a href="tel:+254708877719" class="mono">+254 708 877 719</a>
						<p>Nairobi, Kenya (East Africa Time)</p>
					</div>

					<div class="direct-group">
						<h3>Online profiles</h3>
						<a href="https://github.com/Adundo-Maseno" target="_blank" rel="noreferrer">
							GitHub <ArrowUpRight size={14} aria-hidden="true" />
							<span class="sr-only"> (opens in new tab)</span>
						</a>
						<a href="https://linkedin.com/in/m-adundo" target="_blank" rel="noreferrer">
							LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
							<span class="sr-only"> (opens in new tab)</span>
						</a>
						<a href="https://e-pos.getmovitech.com/" target="_blank" rel="noreferrer">
							MovitechPOS <ArrowUpRight size={14} aria-hidden="true" />
							<span class="sr-only"> (opens in new tab)</span>
						</a>
					</div>
				</div>
			</div>
		</div>
	</section>
</main>

<!-- SECTION 8: COMPACT ENGINEERED FOOTER -->
<footer class="site-footer">
	<div class="frame footer-inner">
		<div class="footer-cols">
			<div>
				<p class="col-head">MoviTech</p>
				<p class="col-muted">Moses Adundo</p>
				<p class="col-muted">Nairobi, Kenya</p>
				<p class="col-muted mono">getmovitech.com</p>
			</div>

			<nav aria-label="Footer navigation">
				<p class="col-head">Navigation</p>
				<ul class="footer-list">
					<li><a href="#work">Selected work</a></li>
					<li><a href="#workbench">Systems workbench</a></li>
					<li><a href="/writing">Technical writing</a></li>
					<li><a href="#about">Background</a></li>
				</ul>
			</nav>

			<nav aria-label="Live products">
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

			<div>
				<p class="col-head">Direct</p>
				<ul class="footer-list">
					<li><a href="mailto:moses.ochieng.adundo@gmail.com">moses.ochieng.adundo@gmail.com</a></li>
					<li><a href="tel:+254708877719" class="mono">+254 708 877 719</a></li>
				</ul>
			</div>
		</div>

		<div class="footer-legal">
			<span>© {currentYear} Moses Adundo, MoviTech</span>
			<span class="mono">Nairobi, KE (UTC+3)</span>
		</div>
	</div>
</footer>

<style>
	/* High-contrast focus rings on dark & emerald sections (WCAG SC 1.4.11) */
	.hero :focus-visible,
	.mobile-drawer :focus-visible,
	.workbench-section :focus-visible,
	.contact-section :focus-visible,
	.site-footer :focus-visible {
		outline-color: #ffffff;
	}

	/* HERO */
	.hero {
		position: relative;
		width: 100%;
		min-height: 92svh;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		color: #ffffff;
		background-color: var(--inverse-bg);
		overflow: hidden;
	}

	.hero-media {
		position: absolute;
		inset: 0;
		z-index: 0;
	}

	.hero-img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center 40%;
		filter: saturate(0.72) contrast(1.04);
	}

	.hero-scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			to top,
			rgba(14, 17, 16, 0.92) 0%,
			rgba(14, 17, 16, 0.52) 48%,
			rgba(14, 17, 16, 0.68) 100%
		);
	}

	.hero-nav {
		position: relative;
		z-index: 2;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-top: 1.5rem;
		padding-bottom: 1rem;
	}

	.brand-mark {
		font-family: var(--font-display);
		font-size: 1.25rem;
		font-weight: 700;
		text-decoration: none;
		color: #ffffff;
		letter-spacing: -0.02em;
	}

	.nav-links {
		display: flex;
		align-items: center;
		gap: 1.75rem;
		font-size: var(--step-small);
	}

	.nav-links a {
		color: #ffffff;
		text-decoration: none;
		padding: 0.5rem 0;
		transition: opacity 160ms ease;
	}

	@media (hover: hover) and (pointer: fine) {
		.nav-links a:hover {
			opacity: 0.72;
		}
	}

	.mobile-menu-btn {
		display: none;
		align-items: center;
		gap: 0.45rem;
		background: rgba(14, 17, 16, 0.72);
		border: 1px solid rgba(255, 255, 255, 0.35);
		color: #ffffff;
		padding: 0.5rem 0.9rem;
		min-height: 44px;
		font-size: var(--step-small);
		cursor: pointer;
	}

	.mobile-drawer {
		position: fixed;
		top: 4.75rem;
		left: 0;
		right: 0;
		z-index: 50;
		background: var(--inverse-bg);
		border-top: 1px solid rgba(255, 255, 255, 0.14);
		border-bottom: 1px solid rgba(255, 255, 255, 0.14);
		padding: 1.25rem var(--gutter);
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.mobile-drawer a {
		color: var(--inverse-ink);
		text-decoration: none;
		font-size: var(--step-lead);
		padding: 0.6rem 0;
	}

	.hero-bottom {
		position: relative;
		z-index: 2;
		padding-bottom: clamp(2.5rem, 5vw, 4.5rem);
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 2rem;
	}

	.hero-title-group {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		max-width: 720px;
	}

	.hero-role {
		font-size: var(--step-small);
		color: #c7d6cc;
	}

	.hero-title {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: var(--step-display);
		line-height: 1.02;
		letter-spacing: -0.035em;
		color: #ffffff;
	}

	.hero-support {
		max-width: 56ch;
		font-size: var(--step-lead);
		line-height: 1.45;
		color: #e6ebe8;
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1.25rem;
	}

	.hero-secondary {
		color: #ffffff;
		font-size: var(--step-small);
		font-weight: 500;
		padding: 0.7rem 0.25rem;
		min-height: 44px;
		display: inline-flex;
		align-items: center;
	}

	/* SHARED SECTION HEADINGS */
	.section-heading {
		font-size: var(--step-head);
		color: var(--ink);
		margin-bottom: 1.25rem;
	}

	.section-heading.on-green {
		color: var(--field-1-ink);
	}

	.section-heading.on-inverse {
		color: var(--inverse-ink);
	}

	.section-head-row {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
		margin-bottom: 2rem;
	}

	.section-head-row .section-heading {
		margin-bottom: 0;
	}

	.text-link {
		font-size: var(--step-small);
		font-weight: 500;
		color: var(--accent);
	}

	/* SECTION 1: INTRO & MEASURED OUTCOMES */
	.intro-section {
		padding-top: var(--section-gap);
		padding-bottom: var(--section-gap);
	}

	.intro-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
		gap: clamp(2.5rem, 6vw, 5rem);
		align-items: start;
	}

	.intro-col {
		max-width: 58ch;
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		font-size: var(--step-body);
		color: var(--ink);
	}

	.intro-lead {
		font-weight: 500;
		font-size: var(--step-lead);
		line-height: 1.4;
		color: var(--ink);
	}

	.outcomes-ledger {
		display: flex;
		flex-direction: column;
	}

	.outcome-row {
		display: grid;
		grid-template-columns: 96px 1fr;
		gap: 1.25rem;
		align-items: baseline;
		padding: 1.15rem 0;
		border-top: 1px solid var(--border);
	}

	.outcome-figure {
		font-size: 1.65rem;
		font-weight: 600;
		line-height: 1.1;
		color: var(--accent);
	}

	.outcome-label {
		font-size: var(--step-body);
		color: var(--ink);
		line-height: 1.48;
	}

	/* SECTION 2: FEATURED SYSTEMS (2x2 balanced architectural grid) */
	.showcase-section {
		padding-bottom: var(--section-gap);
	}

	.featured-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 1.5rem;
	}

	.featured-card {
		display: flex;
		flex-direction: column;
		background: var(--ui-surface);
		border: 1px solid var(--border);
		text-decoration: none;
		color: var(--ink);
		transition:
			border-color 180ms ease,
			transform 200ms var(--ease-out-expo);
	}

	@media (hover: hover) and (pointer: fine) {
		.featured-card:hover {
			border-color: var(--border-strong);
			transform: translateY(-2px);
		}
		.featured-card:hover img {
			transform: scale(1.03);
		}
	}

	.featured-media {
		position: relative;
		aspect-ratio: 16 / 9;
		overflow: hidden;
		background: var(--inverse-bg);
	}

	.featured-media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 500ms var(--ease-out-expo);
	}

	.featured-scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgba(14, 17, 16, 0.55) 0%, rgba(14, 17, 16, 0.05) 55%);
	}

	.featured-year {
		position: absolute;
		top: 0.9rem;
		right: 0.9rem;
		background: rgba(14, 17, 16, 0.8);
		color: #ffffff;
		padding: 0.2rem 0.55rem;
		font-size: 0.78rem;
	}

	.featured-body {
		padding: 1.35rem 1.5rem 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		flex: 1;
	}

	.featured-title-row {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.75rem;
	}

	.featured-title-row h3 {
		font-size: var(--step-lead);
		color: var(--ink);
	}

	:global(.card-arrow) {
		color: var(--muted);
		flex-shrink: 0;
	}

	.featured-impact {
		font-size: var(--step-body);
		color: var(--muted);
		line-height: 1.45;
	}

	.stack-row {
		margin-top: auto;
		padding-top: 0.5rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.stack-tag {
		font-size: 0.78rem;
		padding: 0.2rem 0.55rem;
		background: var(--surface);
		color: var(--ink);
	}

	/* SECTION 3: SELECTED WORK */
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
		gap: 0.35rem;
	}

	.filter-btn {
		min-height: 40px;
		padding: 0.4rem 0.85rem;
		border: 1px solid var(--border);
		background: var(--ui-surface);
		color: var(--muted);
		font-size: var(--step-small);
		font-weight: 500;
		cursor: pointer;
		transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease;
	}

	.filter-btn.active {
		background: var(--ink);
		color: var(--ui-surface);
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

	/* SECTION 4: WORKBENCH */
	.workbench-section {
		background-color: var(--field-1);
		color: var(--field-1-ink);
		padding-top: clamp(4rem, 7vw, 6rem);
		padding-bottom: clamp(4rem, 7vw, 6rem);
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
		color: #e6f2eb;
		max-width: 58ch;
	}

	/* SECTION 5: ABOUT */
	.about-section {
		padding-top: var(--section-gap);
		padding-bottom: var(--section-gap);
	}

	.about-row {
		display: grid;
		grid-template-columns: 300px 1fr;
		gap: clamp(2rem, 5vw, 4.5rem);
		align-items: start;
	}

	.side-facts {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		padding-top: 0.25rem;
	}

	.side-facts dt {
		font-size: var(--step-small);
		color: var(--muted);
	}

	.side-facts dd {
		font-size: var(--step-body);
		font-weight: 500;
		color: var(--ink);
	}

	.about-right {
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
	}

	.wide-statement {
		font-size: var(--step-lead);
		line-height: 1.45;
		color: var(--ink);
		max-width: 60ch;
	}

	.record-columns {
		display: grid;
		grid-template-columns: 1.25fr 1fr;
		gap: 2.5rem;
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

	/* SECTION 6: CAPABILITIES & WRITING (Full grid aligned) */
	.list-section {
		padding-bottom: var(--section-gap);
	}

	.cap-grid {
		display: grid;
		grid-template-columns: 1.3fr 0.9fr;
		gap: clamp(2.5rem, 5vw, 4.5rem);
		align-items: start;
	}

	.bar-stack {
		display: flex;
		flex-direction: column;
		border-top: 1px solid var(--border-strong);
	}

	.cap-bar {
		border-bottom: 1px solid var(--border);
	}

	.cap-summary {
		width: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 1.1rem 0.25rem;
		min-height: 54px;
		background: transparent;
		border: none;
		font-family: var(--font-display);
		font-size: 1.1rem;
		font-weight: 600;
		color: var(--ink);
		text-align: left;
		cursor: pointer;
	}

	.cap-items {
		list-style: none;
		padding: 0.25rem 0.25rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.cap-items li {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1.25rem;
		font-size: var(--step-body);
		color: var(--ink);
		padding-top: 0.55rem;
		border-top: 1px solid var(--border);
	}

	.cap-items li:first-child {
		border-top: none;
		padding-top: 0;
	}

	.cap-detail {
		font-size: 0.82rem;
		color: var(--muted);
		text-align: right;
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
		padding: 1.1rem 0.5rem;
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
		font-size: 1.1rem;
		font-weight: 600;
		color: var(--ink);
		line-height: 1.3;
	}

	.writing-meta {
		font-size: 0.82rem;
		color: var(--muted);
	}

	/* SECTION 7: CONTACT */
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
		max-width: 46ch;
	}

	.display-email {
		display: inline-block;
		max-width: 100%;
		overflow-wrap: anywhere;
		font-family: var(--font-display);
		font-size: clamp(1.5rem, 3.6vw, 3rem);
		font-weight: 600;
		line-height: 1.1;
		letter-spacing: -0.025em;
		color: var(--inverse-ink);
		text-decoration: none;
		transition: color 180ms ease;
	}

	@media (hover: hover) and (pointer: fine) {
		.display-email:hover {
			color: var(--accent-tint-200);
		}
	}

	.email-break {
		display: none;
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

	.direct-group a {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		color: var(--inverse-ink);
		text-decoration: none;
		font-size: var(--step-body);
	}

	.direct-group a:hover {
		text-decoration: underline;
	}

	.direct-group p {
		color: var(--inverse-muted);
		font-size: var(--step-small);
	}

	/* SECTION 8: COMPACT ENGINEERED FOOTER */
	.site-footer {
		background-color: var(--inverse-bg);
		color: var(--inverse-ink);
		border-top: 1px solid rgba(255, 255, 255, 0.1);
		padding-top: 3rem;
		padding-bottom: 2.25rem;
	}

	.footer-inner {
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
	}

	.footer-cols {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 2rem;
	}

	.footer-list {
		list-style: none;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.col-head {
		color: var(--inverse-ink);
		font-size: var(--step-small);
		font-weight: 600;
		margin-bottom: 0.5rem;
	}

	.col-muted,
	.footer-list a {
		color: var(--inverse-muted);
		font-size: var(--step-small);
		text-decoration: none;
		overflow-wrap: anywhere;
	}

	.footer-list a:hover {
		color: var(--inverse-ink);
		text-decoration: underline;
	}

	.footer-legal {
		padding-top: 1.5rem;
		border-top: 1px solid rgba(255, 255, 255, 0.08);
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.75rem;
		font-size: var(--step-small);
		color: var(--inverse-muted);
	}

	/* RESPONSIVE */
	@media (max-width: 960px) {
		.intro-grid,
		.featured-grid,
		.workbench-intro,
		.about-row,
		.record-columns,
		.cap-grid,
		.contact-grid {
			grid-template-columns: 1fr;
		}
		.footer-cols {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 760px) {
		.nav-links {
			display: none;
		}
		.mobile-menu-btn {
			display: inline-flex;
		}
		.outcome-row {
			grid-template-columns: 80px 1fr;
		}
		.work-row {
			grid-template-columns: 1fr;
			gap: 0.45rem;
			padding: 1rem 0;
		}
		.footer-cols {
			grid-template-columns: 1fr;
			gap: 1.5rem;
		}
		.email-break {
			display: inline;
		}
		.cap-items li {
			flex-direction: column;
			gap: 0.25rem;
		}
		.cap-detail {
			text-align: left;
			white-space: normal;
		}
	}
</style>
