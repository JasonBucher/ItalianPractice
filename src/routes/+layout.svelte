<script lang="ts">
	import '../app.css';
	import { base } from '$app/paths';
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { userStore } from '$lib/stores/user.svelte';
	import { cardStore } from '$lib/stores/cards.svelte';
	import Nav from '$lib/components/layout/Nav.svelte';

	let { children } = $props();
	let ready = $state(false);

	const isSession = $derived($page.url.pathname.includes('/practice/session'));
	const isOnboarding = $derived($page.url.pathname.includes('/onboarding'));
	const showNav = $derived(!isSession && !isOnboarding);

	onMount(async () => {
		// Apply theme
		const theme = userStore.profile?.preferences.theme ?? 'auto';
		if (theme === 'dark' || (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
			document.documentElement.classList.add('dark');
		}

		await cardStore.load();
		ready = true;

		if (!userStore.isOnboarded && !$page.url.pathname.includes('/onboarding')) {
			goto(`${base}/onboarding`);
		}
	});
</script>

<svelte:head>
	<title>Italian Practice</title>
	<meta name="description" content="Practice and learn Italian with spaced repetition flashcards" />
	<link rel="manifest" href="{base}/manifest.json" />
	<link rel="icon" href="{base}/favicon.svg" type="image/svg+xml" />
	<link rel="apple-touch-icon" href="{base}/icon-192.svg" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

{#if !ready}
	<div class="flex h-dvh items-center justify-center">
		<div class="text-center">
			<div class="mx-auto mb-4 text-4xl">🇮🇹</div>
			<p class="text-on-surface-muted">Loading...</p>
		</div>
	</div>
{:else}
	<div class="flex h-dvh flex-col md:flex-row">
		{#if showNav}
			<div class="hidden md:block">
				<Nav layout="sidebar" />
			</div>
		{/if}

		<main
			class="flex-1 overflow-y-auto {showNav ? 'pb-20 md:pb-0' : ''}"
		>
			{@render children()}
		</main>

		{#if showNav}
			<div class="md:hidden">
				<Nav layout="bottom" />
			</div>
		{/if}
	</div>
{/if}
