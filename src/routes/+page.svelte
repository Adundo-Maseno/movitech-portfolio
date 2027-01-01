<script lang="ts">
	import { onMount } from 'svelte';
	import { Plus, ArrowUpRight, Menu, X } from 'lucide-svelte';
	import Workbench from '$lib/components/Workbench.svelte';
	import ContactForm from '$lib/components/ContactForm.svelte';

	let { data } = $props();

	let heroFrame = $state(0);
	let mobileMenuOpen = $state(false);
	let prefilledMessage = $state('');
	let calculatorContext = $state<Record<string, unknown> | null>(null);

	const heroImages = [
		{
			src: '/images/hero-nairobi-architecture.jpg',
			alt: 'Architectural stone and glass facade framed by acacia trees in Nairobi at dusk'
		},
		{
			src: '/images/hero-systems-light.jpg',
			alt: 'Modern architectural concrete and stone facade in late-afternoon Nairobi light'
		}
	];

	onMount(() => {
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduced) return;

		let timer: ReturnType<typeof setInterval> | null = null;
		const start = () => {
			if (timer) return;
			timer = setInterval(() => {
				if (!document.hidden) {
					heroFrame = (heroFrame + 1) % heroImages.length;
				}
			}, 5600);
		};
		const stop = () => {
			if (timer) {
				clearInterval(timer);
				timer = null;
			}
		};

		start();
		const onVis = () => (document.hidden ? stop() : start());
		document.addEventListener('visibilitychange', onVis);
		return () => {
			stop();
			document.removeEventListener('visibilitychange', onVis);
		};
	});

	let featuredProjects = $derived(data.projects.filter((p) => p.featured === 1).slice(0, 4));

	function handleAttachEstimate(summary: string, payload: Record<string, unknown>) {
		prefilledMessage = summary;
		calculatorContext = payload;
		const el = document.getElementById('contact');
		el?.scrollIntoView({ behavior: 'smooth' });
	}

	const capabilities = [
		{
			title: 'Data Analysis & Reconciliation',
			open: true,
			items: [
				{ name: 'Python validation pipelines & unique-ID deduplication', detail: '65% faster across 800+ schools' },
				{ name: 'Multi-source consolidation (PDFs, Word, Excel, SQL)', detail: 'Audit-ready datasets' },
				{ name: 'Excel financial & operational models (XLOOKUP, Pivot, SUMIFS)', detail: 'KPI tracking' }
			]
		},
		{
			title: 'Business Intelligence & Dashboards',
			open: false,
			items: [
				{ name: 'Executive Power BI & Tableau dashboards', detail: '9 sub-counties unified' },
				{ name: 'Automated daily and weekly management briefs', detail: 'Director-level reporting' },
				{ name: 'Survey-to-dashboard pipelines for donor & NGO programs', detail: 'Offline-first collection' }
			]
		},
		{
			title: 'Grounded AI & Workflow Automation',
			open: false,
			items: [
				{ name: 'Grounded AI RFP scoring & opportunity alerts', detail: 'AfDB, IFAD, AGRA, ReliefWeb' },
				{ name: 'Google Apps Script & Python internal tools', detail: 'Leave, TaskFlow, Finance' },
				{ name: 'Approval routing & notification workflows', detail: 'Zero manual email chains' }
			]
		},
		{
			title: 'IT Systems & Information Security',
			open: false,
			items: [
				{ name: 'Microsoft 365, Google Workspace & Active Directory administration', detail: 'Identity & access control' },
				{ name: 'Workstation hardening, antivirus & backup baselines', detail: '200+ endpoints deployed' },
				{ name: 'Ticketing & SLA escalation (ServiceNow, JIRA, FreshWorks)', detail: '500+ users supported' }
			]
		},
		{
			title: 'Networks, CCTV & Yeastar PBX',
			open: false,
			items: [
				{ name: 'Yeastar P-Series (PBX/PABX) telephony configuration', detail: 'Certified Technician' },
				{ name: 'IP CCTV, access control & alarm integration', detail: '50+ business clients' },
				{ name: 'LAN/WAN/Wi-Fi/VPN & preventive maintenance audits', detail: '35% fewer recurring faults' }
			]
		},
		{
			title: 'Web Applications & Staff Training',
			open: false,
			items: [
				{ name: 'Progressive Web Apps & custom SvelteKit/Python portals', detail: 'Live Loan PWA & Survey tools' },
				{ name: 'Corporate website architecture & maintenance', detail: 'Sub-second Core Web Vitals' },
				{ name: 'Hands-on training & operational user guides', detail: '200+ officers & teachers trained' }
			]
		}
	];

	const experienceRecord = [
		{ org: 'Agri-Experience Ltd', role: 'Data Operations & ICT Support', period: '2025–Present' },
		{ org: 'Ministry of Education, Homa Bay', role: 'ICT, Data & Systems Support', period: '2023–2025' },
		{ org: 'JRS Systems', role: 'CCTV & Alarm Systems Technician', period: '2022–2023' },
		{ org: 'Quadworks Enterprises', role: 'ICT Technician', period: '2021–2022' },
		{ org: 'Government of Kenya', role: 'National Data & Biometric Projects', period: '2017–2023' },
		{ org: 'Bithost / Ambratel Technologies', role: 'ICT Intern', period: '2018' }
	];

	const credentialsRecord = [
		{ name: 'BSc Computer Science, Maseno University', period: '2015–2021' },
		{ name: 'Yeastar P-Series (PBX/PABX) Certified Technician', period: 'Certified' },
		{ name: 'NEMIS, GHRIS & CBASA County Trainer (200+ staff)', period: '2023–2025' },
		{ name: 'MoviTech Independent Practice (getmovitech.com)', period: 'Nairobi' },
		{ name: 'English & Swahili (Fluent)', period: 'Bilingual' }
	];
</script>

<svelte:head>
	<title>Moses Adundo | MoviTech (getmovitech.com)</title>
	<meta
		name="description"
		content="Moses Adundo (MoviTech, getmovitech.com): IT, Data & Systems Officer in Nairobi, Kenya specializing in Business Intelligence, Grounded AI Automation, and Information Security."
	/>
	<meta property="og:title" content="Moses Adundo | MoviTech (getmovitech.com)" />
	<meta
		property="og:description"
		content="IT, Data & Systems Officer in Nairobi building BI dashboards, grounded AI tools, and resilient infrastructure."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://getmovitech.com" />
</svelte:head>

<!-- HERO: Film title, bottom edge (name-as-monument) -->
<header class="hero">
	<div class="hero-media" aria-hidden="true">
		{#each heroImages as img, i}
			<img
				src={img.src}
				alt={img.alt}
				width="1600"
				height="900"
				class="hero-img"
				class:active={heroFrame === i}
				fetchpriority={i === 0 ? 'high' : 'auto'}
			/>
		{/each}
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
			type="button"
			class="mobile-menu-btn"
			aria-expanded={mobileMenuOpen}
			aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
			onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
		>
			{#if mobileMenuOpen}
				<X size={20} aria-hidden="true" />
			{:else}
				<Menu size={20} aria-hidden="true" />
			{/if}
			<span>Menu</span>
		</button>
	</nav>

	{#if mobileMenuOpen}
		<div class="mobile-drawer" role="dialog" aria-label="Mobile navigation">
			<a href="#work" onclick={() => (mobileMenuOpen = false)}>Work</a>
			<a href="#workbench" onclick={() => (mobileMenuOpen = false)}>Workbench</a>
			<a href="/writing" onclick={() => (mobileMenuOpen = false)}>Writing</a>
			<a href="#about" onclick={() => (mobileMenuOpen = false)}>About</a>
			<a href="#contact" onclick={() => (mobileMenuOpen = false)}>Contact</a>
			<a href="/admin" onclick={() => (mobileMenuOpen = false)}>Admin</a>
		</div>
	{/if}

	<div class="hero-bottom frame">
		<h1 class="monument-title">MOSES ADUNDO</h1>
		<div class="hero-meta-row">
			<p class="hero-support">
				IT, Data & Systems Officer in Nairobi building BI dashboards, grounded AI tools, and resilient infrastructure.
			</p>
			<a href="#contact" class="btn-inverse hero-cta">Start a project</a>
		</div>
	</div>
</header>

<main id="main-content">
	<!-- SECTION 1: INTRO (Editorial practice statement + structured balance) -->
	<section class="intro-section frame" aria-labelledby="intro-heading">
		<div class="intro-grid">
			<div class="intro-col" data-reveal>
				<h2 id="intro-heading" class="section-heading">Systems built to hold</h2>
				<p class="intro-lead">
					Five years across Kenyan public-sector institutions and private agribusiness have taught me one rule: software and data only matter when the team relying on them can trust every number under pressure.
				</p>
				<p>
					At Agri-Experience Ltd, I administer Microsoft 365 and Google Workspace, build Python and Google Apps Script workflows, and run a grounded AI tool that scores AfDB, IFAD, AGRA, and ReliefWeb tenders in real time.
				</p>
				<p>
					Before that, I supported more than 500 users across nine Homa Bay sub-counties, built Power BI and Tableau dashboards for the Regional Director of Education, and cut school data-cleaning time by 65% across 800+ institutions.
				</p>
				<p>
					Through MoviTech at getmovitech.com, I take on consulting engagements and full-time technical leadership roles.
					<a href="#contact">Discuss a role or project</a>.
				</p>
			</div>

			<aside class="intro-aside" data-reveal data-delay="90" aria-label="Availability and focus">
				<div class="aside-block" data-reveal data-delay="120">
					<h3>Current status</h3>
					<p>{data.settings.availability_status || 'Open for IT, Data & Systems roles and MoviTech consulting'}</p>
				</div>
				<div class="aside-block" data-reveal data-delay="180">
					<h3>Core focus</h3>
					<p>Business Intelligence, Python & Google Workspace Automation, Grounded AI Tools, Information Security, and Resilient ICT Infrastructure.</p>
				</div>
				<div class="aside-block" data-reveal data-delay="240">
					<h3>Direct channels</h3>
					<p>
						<a href="https://e-pos.getmovitech.com/" target="_blank" rel="noreferrer">MovitechPOS (Live)</a><br />
						<a href="https://rentalpropertymanagement.pages.dev/" target="_blank" rel="noreferrer">BomaSphere PMS (Live)</a><br />
						<a href="https://github.com/Adundo-Maseno" target="_blank" rel="noreferrer">GitHub (Adundo-Maseno)</a><br />
						<a href="https://linkedin.com/in/m-adundo" target="_blank" rel="noreferrer">LinkedIn (m-adundo)</a>
					</p>
				</div>
			</aside>
		</div>
	</section>

	<!-- SECTION 2: WORK (Names as one paragraph with inline frames) -->
	<section id="work" class="work-section frame" aria-labelledby="work-heading">
		<h2 id="work-heading" class="section-heading" data-reveal>Selected work</h2>
		<p class="work-paragraph" data-reveal data-delay="70">
			{#each data.projects as project, idx}
				<a href="/work/{project.slug}" class="work-link">
					<span>{project.title}</span>{#if project.imageUrl && idx < 4}<span class="inline-frame" aria-hidden="true"><img src={project.imageUrl} alt="" width="72" height="48" loading="lazy" /></span>{/if}
				</a>{#if idx < data.projects.length - 1}<span class="work-sep">, </span>{/if}
			{/each}
		</p>
		<p class="work-footnote" data-reveal data-delay="120">
			{data.projects.length} production systems & deployments · 2021–2026 · Click any title for architecture and outcomes.
		</p>
	</section>

	<!-- SECTION 3: SHOWCASE (Band of unequal panels: flex 5, 2, 3, 2) -->
	<section class="showcase-section" aria-labelledby="showcase-heading">
		<div class="frame showcase-head" data-reveal>
			<h2 id="showcase-heading" class="section-heading">Featured systems</h2>
		</div>

		<div class="panels-band">
			{#each featuredProjects as proj, i}
				<a href="/work/{proj.slug}" class="panel panel-{i + 1}" data-reveal data-delay={i * 75}>
					<img
						src={proj.imageUrl || '/images/showcase-data-grid.jpg'}
						alt={proj.title}
						width="900"
						height="1125"
						loading="lazy"
					/>
					<div class="panel-scrim"></div>
					<div class="panel-label">
						<span class="panel-title">{proj.title}</span>
						<span class="panel-impact">{proj.impactMetric}</span>
					</div>
				</a>
			{/each}
		</div>

		<div class="frame showcase-caption-row">
			<p class="showcase-caption">
				Hover or open any panel to inspect the problem, architecture, stack, and measurable impact.
			</p>
			<a href="/workbench" class="text-link">Open standalone workbench</a>
		</div>
	</section>

	<!-- SECTION 4: LIVE INTERACTIVE WORKBENCH (Green signature field) -->
	<section id="workbench" class="workbench-section" aria-labelledby="workbench-heading">
		<div class="frame">
			<div class="workbench-intro" data-reveal>
				<h2 id="workbench-heading" class="section-heading on-green">Systems workbench</h2>
				<p class="workbench-copy">
					Test two operational models drawn directly from my field work: estimate hours recovered by automating spreadsheet reconciliation, or score a live donor RFP against eligibility criteria.
				</p>
			</div>

			<div data-reveal data-delay="90">
				<Workbench onAttachEstimate={handleAttachEstimate} />
			</div>
		</div>
	</section>

	<!-- SECTION 5: ABOUT (Side facts, wide paragraph + record ledger) -->
	<section id="about" class="about-section frame" aria-labelledby="about-heading">
		<h2 id="about-heading" class="section-heading" data-reveal>Practice and record</h2>

		<div class="about-row" data-reveal data-delay="60">
			<dl class="side-facts">
				<div>
					<dt>Based in</dt>
					<dd>{data.settings.location || 'Nairobi, Kenya'}</dd>
				</div>
				<div>
					<dt>Experience</dt>
					<dd>5+ years (Gov & Private)</dd>
				</div>
				<div>
					<dt>Education</dt>
					<dd>BSc Computer Science, Maseno</dd>
				</div>
				<div>
					<dt>Certification</dt>
					<dd>Yeastar P-Series PBX</dd>
				</div>
			</dl>

			<p class="wide-statement">
				I bridge the gap between day-to-day IT reliability and executive data clarity. Whether deploying 200 secured Windows workstations, wiring IP CCTV and Yeastar PBX networks, or building Python validators and grounded AI tender tools, my work is measured by downtime avoided and hours returned to teams.
			</p>
		</div>

		<div class="about-row record-row" data-reveal data-delay="120">
			<div class="record-label">Career & credentials</div>
			<div class="record-columns">
				<ul class="record-list">
					{#each experienceRecord as item}
						<li>
							<div>
								<strong>{item.org}</strong>
								<span class="record-sub">{item.role}</span>
							</div>
							<span class="record-year tabular">{item.period}</span>
						</li>
					{/each}
				</ul>

				<ul class="record-list">
					{#each credentialsRecord as item}
						<li>
							<strong>{item.name}</strong>
							<span class="record-year tabular">{item.period}</span>
						</li>
					{/each}
				</ul>
			</div>
		</div>
	</section>

	<!-- SECTION 6: CAPABILITIES & WRITING (Giant word, filled bar rows) -->
	<section id="capabilities" class="list-section frame" aria-labelledby="list-heading">
		<div class="list-column">
			<h2 id="list-heading" class="giant-word" data-reveal>CAPABILITIES</h2>

			<div class="bar-stack">
				{#each capabilities as cap, i}
					<details class="cap-bar" open={cap.open} data-reveal data-delay={i * 55}>
						<summary class="cap-summary">
							<span>{cap.title}</span>
							<Plus size={18} class="plus-icon" aria-hidden="true" />
						</summary>
						<ul class="cap-items">
							{#each cap.items as item}
								<li>
									<span>{item.name}</span>
									<span class="cap-detail tabular">{item.detail}</span>
								</li>
							{/each}
						</ul>
					</details>
				{/each}
			</div>

			{#if data.articles.length > 0}
				<div class="writing-strip" data-reveal data-delay="110">
					<div class="writing-head">
						<h3>Recent writing</h3>
						<a href="/writing">All articles</a>
					</div>
					<ul class="writing-list">
						{#each data.articles as article}
							<li>
								<a href="/writing/{article.slug}">
									<span class="writing-title">{article.title}</span>
									<span class="writing-meta tabular">{article.topic} · {article.readingTimeMin} min</span>
								</a>
							</li>
						{/each}
					</ul>
				</div>
			{/if}
		</div>
	</section>

	<!-- SECTION 7: CONTACT (Inverse field, display email + D1 inquiry form) -->
	<section id="contact" class="contact-section" aria-labelledby="contact-heading">
		<div class="frame contact-inner">
			<div class="contact-top" data-reveal>
				<h2 id="contact-heading" class="section-heading on-inverse">Start a conversation</h2>
				<p class="contact-prompt">
					Write about IT & Data leadership roles, BI dashboards, Python automation, or MoviTech consulting.
				</p>
			</div>

			<div class="contact-email-wrap" data-reveal data-delay="60">
				<a href="mailto:moses.ochieng.adundo@gmail.com" class="display-email">
					moses.ochieng.adundo<br class="email-break" />@gmail.com
				</a>
			</div>

			<div class="contact-grid" data-reveal data-delay="100">
				<ContactForm {prefilledMessage} {calculatorContext} />

				<div class="contact-direct">
					<div class="direct-group">
						<h3>Direct line</h3>
						<a href="tel:+254708877719" class="tabular">+254 708 877 719</a>
						<p>Nairobi, Kenya (EAT · UTC+3)</p>
					</div>

					<div class="direct-group">
						<h3>Online profiles</h3>
						<a href="https://github.com/Adundo-Maseno" target="_blank" rel="noreferrer">
							GitHub <ArrowUpRight size={14} aria-hidden="true" />
						</a>
						<a href="https://linkedin.com/in/m-adundo" target="_blank" rel="noreferrer">
							LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
						</a>
						<a href="https://adundo.pythonanywhere.com" target="_blank" rel="noreferrer">
							Loan Management PWA <ArrowUpRight size={14} aria-hidden="true" />
						</a>
					</div>
				</div>
			</div>
		</div>
	</section>
</main>

<!-- SECTION 8: FOOTER (Columns above, full-width wordmark below) -->
<footer class="site-footer">
	<div class="frame footer-inner">
		<div class="footer-cols">
			<div>
				<p class="col-head">MoviTech</p>
				<p class="col-muted">Moses Adundo</p>
				<p class="col-muted">Nairobi, Kenya</p>
				<p class="col-muted">getmovitech.com</p>
			</div>
			<div>
				<p class="col-head">Navigation</p>
				<a href="#work">Selected work</a>
				<a href="#workbench">Systems workbench</a>
				<a href="/writing">Technical writing</a>
				<a href="#about">Practice & record</a>
			</div>
			<div>
				<p class="col-head">Live products</p>
				<a href="https://e-pos.getmovitech.com/" target="_blank" rel="noreferrer">MovitechPOS</a>
				<a href="https://rentalpropertymanagement.pages.dev/" target="_blank" rel="noreferrer">BomaSphere PMS</a>
				<a href="https://adundo.pythonanywhere.com" target="_blank" rel="noreferrer">Loan PWA</a>
				<a href="https://survey-sigma-azure.vercel.app" target="_blank" rel="noreferrer">Field Survey</a>
			</div>
			<div>
				<p class="col-head">Direct</p>
				<a href="mailto:moses.ochieng.adundo@gmail.com">moses.ochieng.adundo@gmail.com</a>
				<a href="tel:+254708877719" class="tabular">+254 708 877 719</a>
				<a href="/admin">Admin console</a>
			</div>
		</div>

		<div class="footer-wordmark-wrap">
			<svg viewBox="0 0 1000 165" class="footer-wordmark" role="img" aria-label="MOVITECH">
				<text
					x="500"
					y="145"
					text-anchor="middle"
					fill="currentColor"
					font-family="Boska, Georgia, serif"
					font-size="168"
					font-weight="500"
					letter-spacing="-4"
				>
					MOVITECH
				</text>
			</svg>
			<div class="footer-legal">
				<span>© 2027 Moses Adundo · getmovitech.com</span>
				<span>Built with SvelteKit, Drizzle ORM & Cloudflare D1 · Architectural visuals generated for MoviTech</span>
			</div>
		</div>
	</div>
</footer>

<style>
	/* HERO */
	.hero {
		position: relative;
		width: 100%;
		min-height: 100svh;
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
		object-position: center 35%;
		opacity: 0;
		transition: opacity 1600ms ease-in-out;
	}

	.hero-img.active {
		opacity: 1;
		animation: heroDrift 14s ease-out forwards;
	}

	/* Neutral scrim under bottom text band only */
	.hero-scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient( /* taste-skill-ignore: neutral photo scrim */
			to top,
			rgba(22, 15, 11, 0.84) 0%,
			rgba(22, 15, 11, 0.35) 38%,
			rgba(22, 15, 11, 0.16) 72%,
			rgba(22, 15, 11, 0.42) 100%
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
		font-size: 1.35rem;
		font-weight: 500;
		text-decoration: none;
		color: #ffffff;
		letter-spacing: -0.01em;
	}

	.nav-links {
		display: flex;
		align-items: center;
		gap: 1.75rem;
		font-size: 0.95rem;
	}

	.nav-links a {
		color: #ffffff;
		text-decoration: none;
		padding: 0.4rem 0;
		transition: opacity 180ms ease;
	}

	.nav-links a:hover {
		opacity: 0.72;
	}

	.mobile-menu-btn {
		display: none;
		align-items: center;
		gap: 0.4rem;
		background: rgba(22, 15, 11, 0.55);
		border: none;
		color: #ffffff;
		padding: 0.5rem 0.9rem;
		min-height: 44px;
		cursor: pointer;
	}

	.mobile-drawer {
		position: relative;
		z-index: 3;
		background: var(--inverse-bg);
		padding: 1.25rem var(--gutter);
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.mobile-drawer a {
		color: var(--inverse-ink);
		text-decoration: none;
		font-size: 1.15rem;
		padding: 0.35rem 0;
	}

	.hero-bottom {
		position: relative;
		z-index: 2;
		padding-bottom: clamp(1.25rem, 2.5vw, 2.25rem);
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.hero-meta-row {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1.5rem;
		animation: heroRise 750ms var(--ease-out-expo) 120ms both;
	}

	.hero-support {
		max-width: 48ch;
		font-size: clamp(1.125rem, 1.08rem + 0.25vw, 1.25rem);
		line-height: 1.45;
		color: #ffffff;
	}

	.monument-title {
		font-family: var(--font-display);
		font-weight: 500;
		font-size: clamp(2.85rem, 11.2vw, 11.5rem);
		line-height: 0.88;
		letter-spacing: -0.03em;
		color: #ffffff;
		text-align: center;
		width: 100%;
		animation: heroRise 700ms var(--ease-out-expo) both;
	}

	/* SHARED SECTION HEADINGS */
	.section-heading {
		font-size: var(--step-head);
		color: var(--ink);
		margin-bottom: 1.5rem;
	}

	.section-heading.on-green {
		color: var(--field-1-ink);
	}

	.section-heading.on-inverse {
		color: var(--inverse-ink);
	}

	/* SECTION 1: INTRO */
	.intro-section {
		padding-top: var(--section-gap);
		padding-bottom: var(--section-gap);
	}

	.intro-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.9fr);
		gap: clamp(2.5rem, 6vw, 6rem);
		align-items: start;
	}

	.intro-col {
		max-width: 56ch;
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		font-size: var(--step-body);
		color: var(--ink);
	}

	.intro-lead {
		color: var(--ink);
		font-weight: 500;
		font-size: var(--step-lead);
		line-height: 1.4;
	}

	.intro-col a {
		color: var(--ink);
		font-weight: 500;
	}

	.intro-aside {
		background: var(--surface);
		padding: clamp(1.5rem, 3vw, 2.25rem);
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.aside-block h3 {
		font-family: var(--font-body);
		font-size: var(--step-small);
		font-weight: 500;
		color: var(--muted);
		margin-bottom: 0.35rem;
		letter-spacing: 0;
		line-height: 1.3;
	}

	.aside-block p {
		font-size: 0.98rem;
		color: var(--ink);
		line-height: 1.55;
	}

	/* SECTION 2: WORK (Names as one paragraph) */
	.work-section {
		padding-bottom: var(--section-gap);
	}

	.work-paragraph {
		font-family: var(--font-display);
		font-size: clamp(1.6rem, 3.1vw, 2.25rem);
		line-height: 1.32;
		color: var(--muted);
		max-width: 100%;
	}

	.work-link {
		color: var(--muted);
		text-decoration: none;
		transition: color 220ms var(--ease-out-expo);
	}

	.work-link:hover {
		color: var(--ink);
	}

	.inline-frame {
		display: inline-block;
		width: 1.35em;
		height: 0.85em;
		margin-left: 0.25em;
		vertical-align: -0.06em;
		overflow: hidden;
		transform-origin: left center;
		transition: transform 300ms var(--ease-out-expo);
	}

	.inline-frame img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.work-link:hover .inline-frame {
		transform: scale(1.28);
	}

	.work-footnote {
		margin-top: 1.5rem;
		font-size: var(--step-small);
		color: var(--muted);
	}

	/* SECTION 3: SHOWCASE (Band of unequal panels) */
	.showcase-section {
		padding-bottom: var(--section-gap);
	}

	.showcase-head {
		margin-bottom: 1.5rem;
	}

	.panels-band {
		display: flex;
		width: 100%;
		height: 64svh;
		min-height: 400px;
		max-height: 680px;
	}

	.panel {
		position: relative;
		overflow: hidden;
		text-decoration: none;
		color: #ffffff;
		transition: flex-grow 500ms var(--ease-out-expo);
	}

	.panel-1 {
		flex: 5 1 0%;
	}
	.panel-2 {
		flex: 2 1 0%;
	}
	.panel-3 {
		flex: 3 1 0%;
	}
	.panel-4 {
		flex: 2 1 0%;
	}

	.panel:hover {
		flex-grow: 6;
	}

	.panel img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 700ms var(--ease-out-expo);
	}

	.panel:hover img {
		transform: scale(1.04);
	}

	.panel-scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient( /* taste-skill-ignore: neutral photo scrim */
			to bottom,
			rgba(22, 15, 11, 0.72) 0%,
			rgba(22, 15, 11, 0.08) 46%,
			rgba(22, 15, 11, 0.45) 100%
		);
	}

	.panel-label {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		padding: 1.25rem 1.35rem;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.panel-title {
		font-family: var(--font-display);
		font-size: var(--step-lead);
		line-height: 1.12;
		color: #ffffff;
	}

	.panel-impact {
		font-size: var(--step-small);
		color: #ffffff;
		opacity: 0.9;
	}

	.showcase-caption-row {
		margin-top: 1.25rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.showcase-caption {
		font-size: 0.98rem;
		color: var(--muted);
	}

	.text-link {
		font-size: 0.95rem;
		font-weight: 500;
		color: var(--ink);
	}

	/* SECTION 4: WORKBENCH (Green flat field) */
	.workbench-section {
		background-color: var(--field-1);
		color: var(--field-1-ink);
		padding-top: clamp(4rem, 7vw, 6.5rem);
		padding-bottom: clamp(4rem, 7vw, 6.5rem);
	}

	.workbench-intro {
		display: grid;
		grid-template-columns: 1fr 1.2fr;
		gap: 2rem;
		align-items: end;
		margin-bottom: 2.25rem;
	}

	.workbench-copy {
		font-size: var(--step-body);
		color: #edf3eb;
		max-width: 56ch;
	}

	/* SECTION 5: ABOUT */
	.about-section {
		padding-top: var(--section-gap);
		padding-bottom: var(--section-gap);
	}

	.about-row {
		display: grid;
		grid-template-columns: 32% 1fr;
		gap: 2rem;
		align-items: start;
	}

	.side-facts {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
	}

	.side-facts dt {
		font-size: var(--step-small);
		color: var(--muted);
	}

	.side-facts dd {
		font-size: 0.98rem;
		font-weight: 500;
		color: var(--ink);
	}

	.wide-statement {
		font-size: clamp(1.2rem, 1.75vw, 1.55rem);
		line-height: 1.42;
		color: var(--ink);
		max-width: 56ch;
	}

	.record-row {
		margin-top: clamp(3rem, 6vw, 5rem);
	}

	.record-label {
		font-size: var(--step-small);
		font-weight: 500;
		color: var(--muted);
	}

	.record-columns {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: clamp(2rem, 4vw, 4rem);
	}

	.record-list {
		list-style: none;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.record-list li {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
		font-size: 0.94rem;
		color: var(--ink);
	}

	.record-sub {
		display: block;
		font-size: var(--step-small);
		color: var(--muted);
	}

	.record-year {
		font-size: var(--step-small);
		color: var(--muted);
		white-space: nowrap;
	}

	/* SECTION 6: CAPABILITIES (Giant word, filled bar rows) */
	.list-section {
		padding-bottom: var(--section-gap);
	}

	.list-column {
		max-width: 680px;
		margin-inline: auto;
	}

	.giant-word {
		font-family: var(--font-display);
		font-size: clamp(2.6rem, 7.6vw, 5.2rem);
		line-height: 0.9;
		letter-spacing: -0.025em;
		text-align: center;
		color: var(--ink);
		margin-bottom: 1.5rem;
	}

	.bar-stack {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.cap-bar {
		background-color: var(--surface);
		color: var(--ink);
	}

	.cap-summary {
		list-style: none;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 1rem 1.25rem;
		min-height: 56px;
		font-size: 1rem;
		font-weight: 500;
		cursor: pointer;
	}

	.cap-summary::-webkit-details-marker {
		display: none;
	}

	.cap-bar[open] :global(.plus-icon) {
		transform: rotate(45deg);
	}

	:global(.plus-icon) {
		transition: transform 220ms var(--ease-out-expo);
	}

	.cap-items {
		list-style: none;
		padding: 0 1.25rem 1.25rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
	}

	.cap-items li {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1.25rem;
		font-size: 0.96rem;
		color: var(--ink);
	}

	.cap-detail {
		font-size: var(--step-small);
		color: var(--muted);
		text-align: right;
		white-space: nowrap;
	}

	.writing-strip {
		margin-top: 3.5rem;
	}

	.writing-head {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		margin-bottom: 1rem;
	}

	.writing-head h3 {
		font-size: 1.5rem;
		color: var(--ink);
	}

	.writing-list {
		list-style: none;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.writing-list a {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem;
		padding: 0.95rem 1.15rem;
		background: var(--surface);
		text-decoration: none;
		transition: background-color 180ms ease;
	}

	.writing-list a:hover {
		background: var(--surface-strong);
	}

	.writing-title {
		font-weight: 500;
		color: var(--ink);
	}

	.writing-meta {
		font-size: var(--step-small);
		color: var(--muted);
		white-space: nowrap;
	}

	/* SECTION 7: CONTACT */
	.contact-section {
		background-color: var(--inverse-bg);
		color: var(--inverse-ink);
		padding-top: clamp(4.5rem, 8vw, 7rem);
		padding-bottom: clamp(4rem, 7vw, 6rem);
	}

	.contact-inner {
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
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
		max-width: 42ch;
	}

	.display-email {
		display: inline-block;
		max-width: 100%;
		overflow-wrap: anywhere;
		font-family: var(--font-display);
		font-size: clamp(1.45rem, 4.7vw, 4.5rem);
		font-weight: 400;
		line-height: 1.06;
		letter-spacing: -0.02em;
		color: var(--inverse-ink);
		text-decoration: none;
		transition: color 220ms ease;
	}

	.display-email:hover {
		color: #8cc47d;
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
		gap: 0.3rem;
		color: var(--inverse-ink);
		text-decoration: none;
		font-size: 1rem;
	}

	.direct-group a:hover {
		text-decoration: underline;
	}

	.direct-group p {
		color: var(--inverse-muted);
		font-size: 0.92rem;
	}

	/* SECTION 8: FOOTER */
	.site-footer {
		background-color: var(--inverse-bg);
		color: var(--inverse-ink);
		padding-top: 3rem;
		padding-bottom: 1.75rem;
	}

	.footer-inner {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: clamp(3rem, 7vw, 6rem);
	}

	.footer-cols {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 2rem;
	}

	.footer-cols div {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		font-size: 0.95rem;
	}

	.col-head {
		color: var(--inverse-ink);
		font-weight: 500;
		margin-bottom: 0.25rem;
	}

	.col-muted,
	.footer-cols a {
		color: var(--inverse-muted);
		text-decoration: none;
		overflow-wrap: anywhere;
	}

	.footer-cols a:hover {
		color: var(--inverse-ink);
	}

	.footer-wordmark {
		width: 100%;
		height: auto;
		color: var(--inverse-ink);
	}

	.footer-legal {
		margin-top: 1rem;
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
		.workbench-intro,
		.about-row,
		.record-columns,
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
		.hero-meta-row {
			flex-direction: column;
			align-items: flex-start;
		}
		.footer-cols {
			grid-template-columns: 1fr;
			gap: 1.5rem;
		}
		.panels-band {
			display: grid;
			grid-template-columns: 56fr 44fr;
			grid-template-rows: 1fr 1fr;
			height: 78svh;
			max-height: none;
		}
		.panel-label {
			padding: 1rem 1.25rem;
		}
		.panel-title {
			font-size: 1.125rem;
		}
		.panel-3 {
			grid-column: 1 / 2;
		}
		.panel-4 {
			grid-column: 2 / 3;
		}
		.email-break {
			display: inline;
		}
		.cap-items li,
		.writing-list a {
			flex-direction: column;
			gap: 0.25rem;
		}
		.cap-detail {
			text-align: left;
			white-space: normal;
		}
	}
</style>
