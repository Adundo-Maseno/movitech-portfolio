<script lang="ts">
	import { page } from '$app/state';
	import {
		LayoutDashboard,
		FolderKanban,
		FileText,
		Inbox,
		ExternalLink,
		LogOut
	} from 'lucide-svelte';

	let { data, children } = $props();

	let isLoginPage = $derived(page.url.pathname === '/admin/login');

	const navItems = [
		{ href: '/admin', label: 'Overview', icon: LayoutDashboard },
		{ href: '/admin/projects', label: 'Projects', icon: FolderKanban },
		{ href: '/admin/articles', label: 'Writing', icon: FileText },
		{ href: '/admin/inquiries', label: 'Inquiries', icon: Inbox }
	];
</script>

{#if isLoginPage}
	{@render children()}
{:else}
	<div class="admin-shell">
		<div class="sidebar">
			<div class="sidebar-brand">
				<a href="/admin">
					<span class="brand-name">MoviTech</span>
					<span class="brand-tag mono">Admin</span>
				</a>
			</div>
			<nav class="sidebar-nav" aria-label="Admin navigation">
				{#each navItems as item}
					<a
						href={item.href}
						aria-current={(item.href === '/admin'
							? page.url.pathname === '/admin'
							: page.url.pathname.startsWith(item.href))
							? 'page'
							: undefined}
						class={(item.href === '/admin'
							? page.url.pathname === '/admin'
							: page.url.pathname.startsWith(item.href))
							? 'active'
							: ''}
					>
						<item.icon size={16} aria-hidden="true" />
						<span>{item.label}</span>
					</a>
				{/each}
			</nav>
			<div class="sidebar-footer">
				<a href="/" target="_blank" rel="noreferrer" class="ext-link">
					<ExternalLink size={15} aria-hidden="true" />
					<span>View getmovitech.com<span class="sr-only"> (opens in new tab)</span></span>
				</a>
				<form method="POST" action="/admin/logout">
					<button type="submit" class="logout-btn">
						<LogOut size={15} aria-hidden="true" />
						<span>Sign out</span>
					</button>
				</form>
			</div>
		</div>

		<div class="admin-main-col">
			<header class="topbar">
				<div class="topbar-left">
					<span class="topbar-domain mono">getmovitech.com</span>
				</div>
				<div class="topbar-right">
					<span class="user-name">{data.adminUser?.displayName}</span>
					<span class="user-email mono">{data.adminUser?.email}</span>
				</div>
			</header>

			<main id="main-content" class="admin-content">
				{@render children()}
			</main>
		</div>
	</div>
{/if}

<style>
	.admin-shell {
		min-height: 100svh;
		display: grid;
		grid-template-columns: 240px 1fr;
		background: var(--ui-ground);
		color: var(--ink);
	}

	.sidebar {
		background: var(--dark-bg);
		color: var(--dark-ink);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.sidebar :focus-visible {
		outline-color: #ffffff;
	}

	.sidebar-brand {
		height: 64px;
		padding: 0 1.25rem;
		display: flex;
		align-items: center;
		border-bottom: 1px solid var(--dark-border);
	}

	.sidebar-brand a {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		text-decoration: none;
		color: #ffffff;
	}

	.brand-name {
		font-family: var(--font-display);
		font-size: 1.2rem;
		font-weight: 700;
		letter-spacing: -0.025em;
	}

	.brand-tag {
		font-size: 0.72rem;
		padding: 0.12rem 0.45rem;
		background: rgba(52, 211, 153, 0.16);
		color: var(--accent-bright);
	}

	.sidebar-nav {
		padding: 1rem 0.75rem;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		flex: 1;
	}

	.sidebar-nav a {
		display: flex;
		align-items: center;
		gap: 0.65rem;
		min-height: 44px;
		padding: 0 0.85rem;
		text-decoration: none;
		font-size: var(--step-small);
		color: var(--dark-muted);
		border-radius: var(--radius);
		transition: background-color 150ms ease, color 150ms ease;
	}

	.sidebar-nav a:hover {
		background: var(--dark-surface);
		color: #ffffff;
	}

	.sidebar-nav a.active {
		background: rgba(52, 211, 153, 0.14);
		color: #ffffff;
		font-weight: 500;
	}

	.sidebar-nav a.active :global(svg) {
		color: var(--accent-bright);
	}

	.sidebar-footer {
		padding: 1rem 0.75rem;
		border-top: 1px solid var(--dark-border);
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.ext-link,
	.logout-btn {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		width: 100%;
		min-height: 44px;
		padding: 0 0.85rem;
		font-size: var(--step-small);
		color: var(--dark-muted);
		background: transparent;
		border: none;
		border-radius: var(--radius);
		text-decoration: none;
		cursor: pointer;
		text-align: left;
		transition: background-color 150ms ease, color 150ms ease;
	}

	.ext-link:hover,
	.logout-btn:hover {
		background: var(--dark-surface);
		color: #ffffff;
	}

	.admin-main-col {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.topbar {
		height: 64px;
		background: var(--ui-surface);
		border-bottom: 1px solid var(--ui-border);
		padding: 0 2rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.topbar-domain {
		font-size: 0.82rem;
		color: var(--muted);
	}

	.topbar-right {
		display: flex;
		align-items: center;
		gap: 0.85rem;
		padding-left: 1.25rem;
		border-left: 1px solid var(--ui-border);
		height: 100%;
	}

	.user-name {
		font-size: var(--step-small);
		font-weight: 600;
	}

	.user-email {
		font-size: 0.8rem;
		color: var(--muted);
	}

	.admin-content {
		padding: 2rem;
		max-width: 1240px;
		width: 100%;
	}

	@media (max-width: 820px) {
		.admin-shell {
			grid-template-columns: 1fr;
		}
		.sidebar-nav {
			flex-direction: row;
			overflow-x: auto;
		}
		.sidebar-footer {
			flex-direction: row;
			justify-content: space-between;
		}
		.topbar {
			padding: 0 1rem;
		}
		.user-email {
			display: none;
		}
		.admin-content {
			padding: 1.25rem;
		}
	}
</style>
