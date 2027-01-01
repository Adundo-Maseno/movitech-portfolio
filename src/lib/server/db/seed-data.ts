import type { NewArticle, NewProject } from './schema';

// Static UTC anchor (Cloudflare Workers freezes top-level Date.now() to 0)
const now = Date.UTC(2026, 11, 31, 12, 0, 0);
const day = 1000 * 60 * 60 * 24;

export const SEED_PROJECTS: NewProject[] = [
	{
		slug: 'movitech-pos',
		title: 'MovitechPOS',
		clientOrOrg: 'MoviTech (Kenyan Retail & Multi-Vertical)',
		category: 'web-apps',
		year: '2026',
		summary:
			'Licensable, offline-first, multi-vertical Point of Sale for the Kenyan market spanning desktop Windows (.msi/.exe), Android (.apk), and cloud back-office on Cloudflare Workers, D1, and R2.',
		problem:
			'Kenyan SMEs across retail, pharmacies, hardware, and hospitality struggle with brittle cloud-only POS tools that halt checkout during internet drops and lack multi-branch licensing or Kenya DPA 2019 alignment.',
		solution:
			'Architected a full-stack Svelte 5, Tauri v2, Hono, and Drizzle ORM platform with 8 Kenyan business presets, signed in-app auto-updates, Store Floor POS, Business Back-Office, and an HQ Control Plane deployed at e-pos.getmovitech.com.',
		impactMetric: 'Live multi-platform POS (Windows, Android, Web) with 8 Kenyan presets',
		stackJson: JSON.stringify([
			'Svelte 5',
			'Tauri v2',
			'Hono',
			'Drizzle ORM',
			'Cloudflare Workers',
			'D1 & R2'
		]),
		repoUrl: null,
		liveUrl: 'https://e-pos.getmovitech.com/',
		imageUrl: '/images/hero-nairobi-architecture.jpg',
		uiFragmentType: null,
		featured: 1,
		sortOrder: 1,
		published: 1,
		createdAt: now - 5 * day,
		updatedAt: now - 1 * day
	},
	{
		slug: 'kaziradar-ai',
		title: 'KaziRadar AI Job Hunter',
		clientOrOrg: 'MoviTech Product',
		category: 'ai-automation',
		year: '2026',
		summary:
			'Multi-user, mobile-first AI Job Hunter PWA built on SvelteKit 5 and Cloudflare D1 (Drizzle ORM) that harvests and ranks opportunities across Kenya, Global Remote, and Visa-Sponsored West tracks.',
		problem:
			'Job seekers across East Africa spend hours daily combing fragmented Kenyan portals, UN/NGO boards, and global remote feeds without structured fit scoring or CV-aware alerts.',
		solution:
			'Engineered a profession-agnostic SvelteKit 5 + Drizzle D1 PWA with read-through/write-through Google Apps Script sync, Google Drive CV storage, and automated Gmail digests across ReliefWeb Kenya, BrighterMonday, Fuzu, Remotive, and visa-sponsored feeds.',
		impactMetric: '3 automated tracks (Kenya, Remote, Visa-Sponsored) with AI ranking',
		stackJson: JSON.stringify([
			'SvelteKit 5',
			'Drizzle ORM',
			'Cloudflare D1',
			'Cloudflare Pages',
			'Google Apps Script'
		]),
		repoUrl: null,
		liveUrl: 'https://kaziradar.getmovitech.com',
		imageUrl: '/images/showcase-network-cabinet.jpg',
		uiFragmentType: null,
		featured: 1,
		sortOrder: 2,
		published: 1,
		createdAt: now - 10 * day,
		updatedAt: now - 2 * day
	},
	{
		slug: 'rfp-hunter-ai',
		title: 'RFP Hunter v6 Intelligence',
		clientOrOrg: 'Agri-Experience Ltd',
		category: 'ai-automation',
		year: '2025–2026',
		summary:
			'Autonomous multi-feed procurement and grant intelligence platform ingesting 33 African and global donor feeds (AGRA, AfDB, IFAD, CIMMYT, ILRI, ReliefWeb) with grounded AI scoring.',
		problem:
			'Business development teams spent hours every week manually scanning donor portals, missing short-window agricultural consulting tenders and scoring eligibility inconsistently.',
		solution:
			'Built and upgraded from Google Apps Script v5.32 into a full-stack SvelteKit 5, Drizzle ORM, and MySQL 8 intelligence engine that ingests 33 procurement feeds, evaluates compliance fit with grounded AI, and issues real-time leadership alerts.',
		impactMetric: '33 live procurement & grant feeds scored in real time',
		stackJson: JSON.stringify([
			'SvelteKit 5',
			'Drizzle ORM',
			'MySQL 8',
			'Grounded AI',
			'Google Apps Script'
		]),
		repoUrl: 'https://github.com/Adundo-Maseno/RFP-Hunter',
		liveUrl: null,
		imageUrl: '/images/showcase-agritech-field.jpg',
		uiFragmentType: 'rfp-hunter',
		featured: 1,
		sortOrder: 3,
		published: 1,
		createdAt: now - 15 * day,
		updatedAt: now - 2 * day
	},
	{
		slug: 'uic-school-validator',
		title: 'Python UIC Data Validator',
		clientOrOrg: 'Ministry of Education, Homa Bay County',
		category: 'data-bi',
		year: '2024',
		summary:
			'Automated Python validation pipeline that resolved unique-ID mismatches and duplicate student and school records across 800+ county schools.',
		problem:
			'Education officers reconciled spreadsheets from over 800 primary and secondary schools by hand, leading to duplicate NEMIS/CBASA records and delayed county funding reports.',
		solution:
			'Engineered a deterministic Python validation tool with rule-based ID matching, duplicate flagging, and clean exception exports that officers could run in minutes.',
		impactMetric: '65% reduction in data-cleaning time across 800+ schools',
		stackJson: JSON.stringify(['Python', 'Pandas', 'Excel', 'SQL', 'Data Reconciliation']),
		repoUrl: null,
		liveUrl: null,
		imageUrl: '/images/showcase-data-grid.jpg',
		uiFragmentType: 'uic-validator',
		featured: 1,
		sortOrder: 4,
		published: 1,
		createdAt: now - 60 * day,
		updatedAt: now - 5 * day
	},
	{
		slug: 'ae-survey',
		title: 'AE Survey Platform',
		clientOrOrg: 'Agri-Experience Ltd',
		category: 'web-apps',
		year: '2026',
		summary:
			'Enterprise offline-first agricultural field enumeration and cloud survey platform with 3-tier PIN RBAC (HQ Operations Admin, Regional Supervisor, Field Enumerator), a 15-question-type survey builder, and Google Apps Script + Google Sheets backend.',
		problem:
			'Multi-region agricultural enumeration teams needed structured role separation between HQ admins, supervisors, and field enumerators while supporting complex cascading questions offline.',
		solution:
			'Engineered an offline-first operations portal and field survey app deployed on Cloudflare Pages (`ae-survey.pages.dev`) with 4-digit PIN role gating, 15 question types, and automated Google Sheets synchronization.',
		impactMetric: '3-tier RBAC offline field survey suite with 15 question types',
		stackJson: JSON.stringify([
			'JavaScript',
			'Cloudflare Pages',
			'Google Apps Script',
			'Google Sheets',
			'Offline-First RBAC'
		]),
		repoUrl: 'https://github.com/Adundo-Maseno/AE_Survery',
		liveUrl: 'https://ae-survey.pages.dev',
		imageUrl: '/images/showcase-agritech-field.jpg',
		uiFragmentType: null,
		featured: 0,
		sortOrder: 5,
		published: 1,
		createdAt: now - 14 * day,
		updatedAt: now - 2 * day
	},
	{
		slug: 'agri-experience-website',
		title: 'Agri-Experience Corporate Website',
		clientOrOrg: 'Agri-Experience Ltd',
		category: 'web-apps',
		year: '2026',
		summary:
			'Official multilingual (i18n) corporate web platform for Agri-Experience, an African agricultural consulting firm transforming seed systems and value chains across 20+ African countries.',
		problem:
			'Agri-Experience needed a modern, fast, multilingual web presence capable of presenting complex pan-African agricultural advisory work alongside reliable client inquiry and email workflows.',
		solution:
			'Built and maintained the TypeScript corporate web platform with structured internationalization (i18n), responsive editorial layouts, and automated email/contact integration.',
		impactMetric: 'Live multilingual corporate site serving 20+ African countries',
		stackJson: JSON.stringify(['TypeScript', 'Internationalization (i18n)', 'Email Integration', 'Responsive Web']),
		repoUrl: 'https://github.com/Adundo-Maseno/AE-website-main',
		liveUrl: 'https://agri-experience.com',
		imageUrl: '/images/hero-systems-light.jpg',
		uiFragmentType: null,
		featured: 0,
		sortOrder: 6,
		published: 1,
		createdAt: now - 18 * day,
		updatedAt: now - 3 * day
	},
	{
		slug: 'bomasphere-pms',
		title: 'BomaSphere Property Management',
		clientOrOrg: 'MoviTech Real Estate',
		category: 'web-apps',
		year: '2026',
		summary:
			'Installable PWA Property Management System deployed on Cloudflare Pages with 5-tier strict Role-Based Access Control and 44/44 passing automated tests.',
		problem:
			'Landlords and property agencies tracking units, tenant leases, rent statements, and maintenance tickets across spreadsheets face leakage and weak access boundaries.',
		solution:
			'Built and deployed BomaSphere PMS as an installable Cloudflare Pages PWA with 5-tier RBAC separating owners, caretakers, finance, and tenants, backed by a 44-test automated suite.',
		impactMetric: 'Live Cloudflare Pages PWA with 5-tier RBAC & 44/44 tests passing',
		stackJson: JSON.stringify(['JavaScript', 'PWA', 'Cloudflare Pages', '5-Tier RBAC', 'Automated Testing']),
		repoUrl: 'https://github.com/Adundo-Maseno/RentalPropertyManagement',
		liveUrl: 'https://rentalpropertymanagement.pages.dev/',
		imageUrl: '/images/hero-nairobi-architecture.jpg',
		uiFragmentType: null,
		featured: 0,
		sortOrder: 6,
		published: 1,
		createdAt: now - 25 * day,
		updatedAt: now - 4 * day
	},
	{
		slug: 'crop-intel',
		title: 'CropIntel Variety Intelligence',
		clientOrOrg: 'Agricultural Research & Seed Systems',
		category: 'data-bi',
		year: '2025',
		summary:
			'Agricultural data management and intelligence system enabling researchers, breeders, and seed organizations to match and analyze crop variety catalogs across multiple countries.',
		problem:
			'Crop researchers comparing seed varieties across national catalogs struggled with inconsistent naming, trait units, and cross-border catalog fragmentation.',
		solution:
			'Built a Python-backed web intelligence platform for ingesting, matching, and analyzing crop variety catalogs and agronomic traits across regional databases.',
		impactMetric: 'Cross-country crop variety catalog matching & trait analysis',
		stackJson: JSON.stringify(['Python', 'Data Matching', 'Agricultural BI', 'HTML5', 'SQL']),
		repoUrl: 'https://github.com/Adundo-Maseno/Crop_Intel',
		liveUrl: null,
		imageUrl: '/images/showcase-agritech-field.jpg',
		uiFragmentType: null,
		featured: 0,
		sortOrder: 7,
		published: 1,
		createdAt: now - 45 * day,
		updatedAt: now - 6 * day
	},
	{
		slug: 'county-education-bi',
		title: 'Homa Bay County BI Dashboards',
		clientOrOrg: 'Ministry of Education, Homa Bay County',
		category: 'data-bi',
		year: '2023–2025',
		summary:
			'Executive Power BI and Tableau dashboards tracking enrolment, staffing, infrastructure projects, and examination performance across nine sub-counties.',
		problem:
			'Regional leadership relied on fragmented static spreadsheets submitted weekly from nine sub-counties, obscuring staffing gaps and infrastructure delays.',
		solution:
			'Consolidated multi-source reporting into standardized Power BI and Tableau models with sub-county drilldowns, feeding daily and weekly briefs to the Regional Director of Education.',
		impactMetric: '9 sub-counties unified into executive BI reporting',
		stackJson: JSON.stringify(['Power BI', 'Tableau', 'SQL', 'Excel XLOOKUP/Pivot', 'KPI Design']),
		repoUrl: null,
		liveUrl: null,
		imageUrl: '/images/showcase-data-grid.jpg',
		uiFragmentType: 'county-bi',
		featured: 0,
		sortOrder: 8,
		published: 1,
		createdAt: now - 90 * day,
		updatedAt: now - 8 * day
	},
	{
		slug: 'loan-management-pwa',
		title: 'Loan Management PWA',
		clientOrOrg: 'Independent Deployment',
		category: 'web-apps',
		year: '2024–2025',
		summary:
			'Independently designed, built, and deployed live progressive web application for tracking borrowers, repayment schedules, and loan balances.',
		problem:
			'Small lending groups and micro-credit operators tracked disbursements and repayments in error-prone paper ledgers or disconnected sheets without mobile access.',
		solution:
			'Built and deployed a live mobile-first PWA on PythonAnywhere with structured borrower records, automated repayment tracking, and fast low-bandwidth performance.',
		impactMetric: 'Live production PWA deployed independently',
		stackJson: JSON.stringify(['Python', 'PWA', 'SQL', 'JavaScript', 'Responsive Web']),
		repoUrl: null,
		liveUrl: 'https://adundo.pythonanywhere.com',
		imageUrl: '/images/showcase-network-cabinet.jpg',
		uiFragmentType: 'loan-pwa',
		featured: 0,
		sortOrder: 9,
		published: 1,
		createdAt: now - 120 * day,
		updatedAt: now - 10 * day
	},
	{
		slug: 'offline-field-survey',
		title: 'Offline Field Survey Platform',
		clientOrOrg: 'Agri-Experience Ltd (Mali & East Africa)',
		category: 'web-apps',
		year: '2026',
		summary:
			'Offline-capable survey web application built for field enumerators operating in low-connectivity agricultural regions, paired with automated data consolidation.',
		problem:
			'Field researchers collecting agricultural survey responses in rural regions frequently lost connectivity, causing dropped submissions and painful manual transcription from PDFs and Word forms.',
		solution:
			'Designed an offline-first browser survey tool with local persistence and clean export pipelines that consolidate directly into analysis-ready datasets.',
		impactMetric: 'Zero lost responses in low-bandwidth field collection',
		stackJson: JSON.stringify(['HTML5', 'JavaScript', 'Offline Storage', 'Data Consolidation']),
		repoUrl: 'https://github.com/Adundo-Maseno/survey',
		liveUrl: 'https://survey-sigma-azure.vercel.app',
		imageUrl: '/images/showcase-agritech-field.jpg',
		uiFragmentType: null,
		featured: 0,
		sortOrder: 10,
		published: 1,
		createdAt: now - 20 * day,
		updatedAt: now - 1 * day
	},
	{
		slug: 'agrileave-taskflow',
		title: 'AgriLeave & TaskFlow Suite',
		clientOrOrg: 'Agri-Experience Ltd',
		category: 'ai-automation',
		year: '2025–2026',
		summary:
			'Internal leave-management, task approval, and finance-tracking suite built across SvelteKit + MySQL and Google Apps Script to replace manual email chains.',
		problem:
			'Leave approvals, project tasks, and expense tracking ran across ad-hoc emails and separate spreadsheets, creating audit blind spots and slow turnaround.',
		solution:
			'Built centralized Google Workspace and SvelteKit + MySQL workflow applications with role-based approval routing, automated notifications, and clean ledger exports.',
		impactMetric: 'Replaced manual HR and finance tracking for the whole team',
		stackJson: JSON.stringify(['SvelteKit', 'MySQL', 'Google Apps Script', 'Python', 'Microsoft 365']),
		repoUrl: 'https://github.com/Adundo-Maseno/AgriLeave',
		liveUrl: null,
		imageUrl: '/images/hero-systems-light.jpg',
		uiFragmentType: null,
		featured: 0,
		sortOrder: 11,
		published: 1,
		createdAt: now - 40 * day,
		updatedAt: now - 4 * day
	},
	{
		slug: 'enterprise-cctv-pbx-security',
		title: 'Enterprise CCTV, Access & PBX Rollouts',
		clientOrOrg: 'JRS Systems & Homa Bay County',
		category: 'systems-security',
		year: '2022–2025',
		summary:
			'IP CCTV, alarm, Yeastar PBX, and endpoint security deployments across 50+ commercial clients and 200+ government workstations.',
		problem:
			'Businesses and public offices suffered recurring camera downtime, unstandardized Windows workstations, and fragmented access controls.',
		solution:
			'Implemented preventive maintenance schedules, log reviews, Yeastar P-Series PBX configurations, and standardized Microsoft 365 + antivirus security baselines.',
		impactMetric: '35% fewer recurring faults across 50+ clients; 200+ secured endpoints',
		stackJson: JSON.stringify([
			'Yeastar P-Series PBX',
			'IP CCTV',
			'Active Directory',
			'LAN/WAN/VPN',
			'Microsoft 365'
		]),
		repoUrl: null,
		liveUrl: null,
		imageUrl: '/images/showcase-network-cabinet.jpg',
		uiFragmentType: null,
		featured: 0,
		sortOrder: 12,
		published: 1,
		createdAt: now - 150 * day,
		updatedAt: now - 12 * day
	}
];

export const SEED_ARTICLES: NewArticle[] = [
	{
		slug: 'cutting-school-data-cleaning-time-by-65-percent',
		title: 'Cutting data-cleaning time by 65% across 800+ schools',
		excerpt:
			'How deterministic Python validation rules replaced manual spreadsheet reconciliation for unique-ID mismatches in Homa Bay County.',
		bodyMarkdown: `When you collect administrative records from more than 800 schools across nine sub-counties, the hardest part is rarely the dashboard at the end. It is trusting the primary keys before a single chart is drawn.

### Where manual reconciliation breaks
Officers received spreadsheets with subtle formatting drift: leading zeros stripped by Excel, duplicate school codes, transposed digits, and inconsistent naming conventions across NEMIS, GHRIS, and CBASA exports. Catching those by eye took days every reporting cycle.

### Designing the Python UIC Validator
Instead of asking staff to memorize twenty spreadsheet rules, we moved the rules into a deterministic Python validator:

1. **Schema normalization**: Trim whitespace, standardize case, and preserve string-typed unique identifiers before any join.
2. **Duplicate & collision detection**: Flag both exact duplicates and near-collisions where the same school name appears under two different codes.
3. **Actionable exception sheets**: Export only the rows that failed validation, paired with the exact reason code, so sub-county officers fix issues in minutes instead of hunting through thousands of clean rows.

### The operational result
Data-cleaning time dropped by 65%. More importantly, the Regional Director of Education received daily and weekly Power BI and Tableau updates backed by reconciled numbers rather than guesswork.`,
		topic: 'Data Operations',
		readingTimeMin: 4,
		published: 1,
		publishedAt: now - 14 * day,
		updatedAt: now - 14 * day
	},
	{
		slug: 'grounded-ai-for-donor-rfp-triage',
		title: 'Grounded AI for scoring AfDB, IFAD, and AGRA tenders',
		excerpt:
			'Why retrieval-grounded scoring beats generic chat prompts when evaluating real agricultural consulting RFPs under tight deadlines.',
		bodyMarkdown: `Generic AI summaries look impressive until a consulting team misses a mandatory eligibility clause buried on page nine of a Request for Proposals.

### Grounding every score in evidence
When building RFP Hunter for Agri-Experience Ltd, we constrained the model to evaluate tenders against explicit firm criteria, including geographic focus, technical sector, minimum turnover, and partner requirements across 33 donor feeds including AfDB, IFAD, AGRA, CIMMYT, ILRI, and ReliefWeb.

### Three rules that made it reliable
- **Structured criteria first**: Every tender receives transparent sub-scores rather than an opaque recommendation.
- **Direct source links**: Alerts carry the exact portal URL and deadline so business development leads verify in seconds.
- **Real-time triage**: High-fit opportunities surface immediately while low-fit noise stays out of the inbox.

Automation only earns trust when the people making bid decisions can trace every number back to the source document.`,
		topic: 'Automation',
		readingTimeMin: 5,
		published: 1,
		publishedAt: now - 28 * day,
		updatedAt: now - 28 * day
	},
	{
		slug: 'offline-first-surveys-for-patchy-networks',
		title: 'Designing offline-first field surveys for patchy networks',
		excerpt:
			'Practical lessons from building lightweight browser survey tools and consolidation pipelines for rural agricultural projects.',
		bodyMarkdown: `Field enumerators rarely work on fast office fiber. When a survey form assumes an always-on connection, a single drop in cellular signal wipes out twenty minutes of farmer interviews.

### Keep the payload small and local-first
Every kilobyte matters on unstable rural links. By keeping the interface lean, persisting form state locally on the device, and queuing submissions cleanly until connectivity returns, enumerators never lose work.

### Close the loop with automated consolidation
Half the battle happens after collection. Standardizing field exports so PDFs, Word forms, and digital responses converge into one clean analytical table eliminates weeks of post-survey cleanup.`,
		topic: 'Systems',
		readingTimeMin: 4,
		published: 1,
		publishedAt: now - 45 * day,
		updatedAt: now - 45 * day
	}
];

export const SEED_SETTINGS: Array<{ key: string; value: string }> = [
	{ key: 'availability_status', value: 'Open for IT, Data & Systems roles and MoviTech consulting' },
	{ key: 'availability_open', value: 'true' },
	{ key: 'location', value: 'Nairobi, Kenya' },
	{ key: 'contact_email', value: 'moses.ochieng.adundo@gmail.com' },
	{ key: 'contact_phone', value: '+254 708 877 719' }
];
