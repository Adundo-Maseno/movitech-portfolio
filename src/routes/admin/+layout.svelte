<script lang="ts">
	import { page } from '$app/stores';
	import {
		LayoutDashboard,
		FolderKanban,
		FileText,
		Inbox,
		ExternalLink,
		LogOut
	} from 'lucide-svelte';

	let { data, children } = $props();

	let isLoginPage = $derived($page.url.pathname === '/admin/login');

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
				<a href="/admin">MoviTech Console</a>
			</div>
			<nav class="sidebar-nav" aria-label="Admin navigation">
				{#each navItems as item}
					<a
						href={item.href}
						aria-current={(item.href === '/admin'
							? $page.url.pathname === '/admin'
							: $page.url.pathname.startsWith(item.href))
							? 'page'
							: undefined}
						class={(item.href === '/admin'
							? $page.url.pathname === '/admin'
							: $page.url.pathname.startsWith(item.href))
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
					<span class="topbar-domain">getmovitech.com</span>
				</div>
				<div class="topbar-right">
					<span class="user-name">{data.adminUser?.displayName}</span>
					<span class="user-email">{data.adminUser?.email}</span>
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
		grid-template-columns: 228px 1fr;
		background: var(--ui-ground);
		color: var(--ink);
	}

	.sidebar {
		border-right: 1px solid var(--ui-border);
		background: var(--ui-surface);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.sidebar-brand {
		height: 64px;
		padding: 0 1.25rem;
		display: flex;
		align-items: center;
		border-bottom: 1px solid var(--ui-border);
	}

	.sidebar-brand a {
		font-family: var(--font-display);
		font-size: 1.2rem;
		font-weight: 500;
		text-decoration: none;
		color: var(--ink);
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
		height: 40px;
		padding: 0 0.75rem;
		text-decoration: none;
		font-size: 0.92rem;
		color: var(--muted);
		transition: background-color 150ms ease, color 150ms ease;
	}

	.sidebar-nav a:hover {
		background: var(--ui-ground);
		color: var(--ink);
	}

	.sidebar-nav a.active {
		background: var(--accent-tint-100);
		color: var(--ink);
		font-weight: 500;
	}

	.sidebar-nav a.active :global(svg) {
		color: var(--accent);
	}

	.sidebar-footer {
		padding: 1rem 0.75rem;
		border-top: 1px solid var(--ui-border);
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.ext-link,
	.logout-btn {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		width: 100%;
		padding: 0.55rem 0.75rem;
		font-size: 0.88rem;
		color: var(--muted);
		background: transparent;
		border: none;
		text-decoration: none;
		cursor: pointer;
		text-align: left;
	}

	.ext-link:hover,
	.logout-btn:hover {
		background: var(--ui-ground);
		color: var(--ink);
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
		padding: 0 1.75rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.topbar-domain {
		font-size: 0.88rem;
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
		font-size: 0.9rem;
		font-weight: 500;
	}

	.user-email {
		font-size: 0.82rem;
		color: var(--muted);
	}

	.admin-content {
		padding: 1.75rem;
		max-width: 1200px;
		width: 100%;
	}

	@media (max-width: 820px) {
		.admin-shell {
			grid-template-columns: 1fr;
		}
		.sidebar {
			border-right: none;
			border-bottom: 1px solid var(--ui-border);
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
