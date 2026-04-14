<script lang="ts">
	import { base } from '$app/paths';
	import { page } from '$app/stores';

	let { layout = 'bottom' }: { layout?: 'bottom' | 'sidebar' } = $props();

	const tabs = [
		{ path: '/', label: 'Home', icon: 'home' },
		{ path: '/practice', label: 'Practice', icon: 'play' },
		{ path: '/browse', label: 'Browse', icon: 'book' },
		{ path: '/progress', label: 'Progress', icon: 'chart' },
		{ path: '/settings', label: 'Settings', icon: 'settings' }
	];

	function isActive(path: string, pathname: string): boolean {
		const fullPath = base + path;
		if (path === '/') return pathname === base || pathname === base + '/';
		return pathname.startsWith(fullPath);
	}
</script>

{#snippet icon(name: string, active: boolean)}
	{@const color = active ? 'text-primary' : 'text-on-surface-muted'}
	{#if name === 'home'}
		<svg class="h-6 w-6 {color}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
			<path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1" />
		</svg>
	{:else if name === 'play'}
		<svg class="h-6 w-6 {color}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
			<path stroke-linecap="round" stroke-linejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
			<path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
		</svg>
	{:else if name === 'book'}
		<svg class="h-6 w-6 {color}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
			<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
		</svg>
	{:else if name === 'chart'}
		<svg class="h-6 w-6 {color}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
			<path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
		</svg>
	{:else if name === 'settings'}
		<svg class="h-6 w-6 {color}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
			<path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
			<path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
		</svg>
	{/if}
{/snippet}

{#if layout === 'bottom'}
	<nav class="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-surface safe-bottom">
		<div class="flex items-center justify-around px-2 py-1">
			{#each tabs as tab}
				{@const active = isActive(tab.path, $page.url.pathname)}
				<a
					href="{base}{tab.path}"
					class="flex flex-col items-center gap-0.5 px-3 py-2 text-xs transition-colors
						{active ? 'text-primary font-medium' : 'text-on-surface-muted'}"
				>
					{@render icon(tab.icon, active)}
					<span>{tab.label}</span>
				</a>
			{/each}
		</div>
	</nav>
{:else}
	<nav class="flex h-dvh w-56 flex-col border-r border-border bg-surface-dim">
		<div class="flex items-center gap-2 px-4 py-5">
			<span class="text-2xl">🇮🇹</span>
			<span class="text-lg font-semibold">Italian Practice</span>
		</div>
		<div class="flex flex-1 flex-col gap-1 px-3">
			{#each tabs as tab}
				{@const active = isActive(tab.path, $page.url.pathname)}
				<a
					href="{base}{tab.path}"
					class="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors
						{active ? 'bg-primary/10 text-primary font-medium' : 'text-on-surface-muted hover:bg-surface-bright'}"
				>
					{@render icon(tab.icon, active)}
					<span>{tab.label}</span>
				</a>
			{/each}
		</div>
	</nav>
{/if}

<style>
	.safe-bottom {
		padding-bottom: env(safe-area-inset-bottom, 0);
	}
</style>
