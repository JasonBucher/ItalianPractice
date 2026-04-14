<script lang="ts">
	import { base } from '$app/paths';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import { userStore } from '$lib/stores/user.svelte';
	import { cardStore } from '$lib/stores/cards.svelte';
	import { selectSessionCards, countDueCards, countNewCards } from '$lib/engine/scheduler';
	import { getCategoryTree, type CategoryTree } from '$lib/data';
	import type { PracticeMode, PracticeFilter, CardType } from '$lib/types';

	const profile = $derived(userStore.profile);
	const levelCards = $derived(cardStore.getCardsForLevel(profile?.currentLevel ?? 1));

	let mode = $state<PracticeMode>(($page.url.searchParams.get('mode') as PracticeMode) || 'smart');
	let selectedCategories = $state<string[]>([]);
	let selectedTypes = $state<CardType[]>([]);
	let sessionSize = $state(userStore.profile?.preferences.sessionSize ?? 20);
	let direction = $state<'it-to-en' | 'en-to-it' | 'mixed'>(userStore.profile?.preferences.cardDirection ?? 'mixed');
	let showFilters = $state(false);

	const categoryTree = getCategoryTree();
	const dueCount = $derived(countDueCards(levelCards, cardStore.progressMap));
	const newAvailable = $derived(countNewCards(levelCards, cardStore.progressMap));

	const filter = $derived<PracticeFilter>({
		categories: selectedCategories,
		types: selectedTypes,
		tags: [],
		mode,
		maxCards: sessionSize,
		direction
	});

	const previewCount = $derived(
		selectSessionCards(
			levelCards,
			cardStore.progressMap,
			filter,
			userStore.getTodayStats().newCardsIntroduced,
			profile?.preferences.newCardsPerDay ?? 5
		).length
	);

	function startSession() {
		const cards = selectSessionCards(
			levelCards,
			cardStore.progressMap,
			filter,
			userStore.getTodayStats().newCardsIntroduced,
			profile?.preferences.newCardsPerDay ?? 5
		);
		if (cards.length === 0) return;

		// Store session cards in sessionStorage
		sessionStorage.setItem(
			'practice_session',
			JSON.stringify({
				cards: cards.map((sc) => sc.card),
				filter,
				direction
			})
		);
		goto(`${base}/practice/session`);
	}

	function toggleCategory(catId: string) {
		if (selectedCategories.includes(catId)) {
			selectedCategories = selectedCategories.filter((c) => c !== catId);
		} else {
			selectedCategories = [...selectedCategories, catId];
		}
	}

	function toggleType(type: CardType) {
		if (selectedTypes.includes(type)) {
			selectedTypes = selectedTypes.filter((t) => t !== type);
		} else {
			selectedTypes = [...selectedTypes, type];
		}
	}
</script>

<div class="mx-auto max-w-2xl p-4 md:p-6">
	<h1 class="mb-6 text-2xl font-bold">Practice</h1>

	<!-- Mode Selection -->
	<div class="mb-6 grid grid-cols-2 gap-3">
		<button
			onclick={() => (mode = 'smart')}
			class="rounded-xl border-2 p-4 text-left transition-colors
				{mode === 'smart' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}"
		>
			<div class="mb-1 text-lg">🧠</div>
			<div class="font-semibold">Smart Review</div>
			<div class="text-xs text-on-surface-muted">{dueCount} due today</div>
		</button>
		<button
			onclick={() => (mode = 'weak')}
			class="rounded-xl border-2 p-4 text-left transition-colors
				{mode === 'weak' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}"
		>
			<div class="mb-1 text-lg">🎯</div>
			<div class="font-semibold">Weak Cards</div>
			<div class="text-xs text-on-surface-muted">Focus on trouble spots</div>
		</button>
		<button
			onclick={() => (mode = 'new')}
			class="rounded-xl border-2 p-4 text-left transition-colors
				{mode === 'new' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}"
		>
			<div class="mb-1 text-lg">✨</div>
			<div class="font-semibold">New Cards</div>
			<div class="text-xs text-on-surface-muted">{newAvailable} available</div>
		</button>
		<button
			onclick={() => {
				mode = 'custom';
				showFilters = true;
			}}
			class="rounded-xl border-2 p-4 text-left transition-colors
				{mode === 'custom' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}"
		>
			<div class="mb-1 text-lg">🔧</div>
			<div class="font-semibold">Custom</div>
			<div class="text-xs text-on-surface-muted">Choose categories</div>
		</button>
	</div>

	<!-- Quick Type Filters -->
	<div class="mb-4">
		<div class="flex flex-wrap gap-2">
			{#each [
				{ type: 'vocabulary' as CardType, label: 'Vocabulary', emoji: '📝' },
				{ type: 'verb_conjugation' as CardType, label: 'Verbs', emoji: '🔄' },
				{ type: 'preposition' as CardType, label: 'Prepositions', emoji: '📍' },
				{ type: 'phrase' as CardType, label: 'Phrases', emoji: '💬' }
			] as item}
				<button
					onclick={() => toggleType(item.type)}
					class="rounded-full border px-3 py-1.5 text-sm transition-colors
						{selectedTypes.includes(item.type)
						? 'border-primary bg-primary/10 text-primary'
						: 'border-border hover:border-primary/50'}"
				>
					{item.emoji} {item.label}
				</button>
			{/each}
		</div>
	</div>

	<!-- Expandable Filter Panel -->
	<div class="mb-6">
		<button
			onclick={() => (showFilters = !showFilters)}
			class="mb-2 text-sm font-medium text-primary"
		>
			{showFilters ? 'Hide' : 'Show'} category filters
		</button>

		{#if showFilters}
			<div class="rounded-xl border border-border bg-surface-dim p-4">
				<div class="mb-3 text-sm font-medium">Categories</div>
				{#each categoryTree as root}
					<div class="mb-3">
						<div class="mb-1 text-xs font-semibold uppercase tracking-wide text-on-surface-muted">
							{root.label}
						</div>
						<div class="flex flex-wrap gap-1.5">
							{#each root.children as child}
								{@const locked = child.level > (profile?.currentLevel ?? 1)}
								<button
									onclick={() => !locked && toggleCategory(child.id)}
									disabled={locked}
									class="rounded-lg border px-2.5 py-1 text-xs transition-colors
										{locked
										? 'border-border text-on-surface-muted/50 cursor-not-allowed'
										: selectedCategories.includes(child.id)
											? 'border-primary bg-primary/10 text-primary'
											: 'border-border hover:border-primary/50'}"
								>
									{child.label}
									{#if locked}🔒{/if}
									<span class="text-on-surface-muted">({child.cardCount})</span>
								</button>
							{/each}
						</div>
					</div>
				{/each}
			</div>
		{/if}
	</div>

	<!-- Session Size -->
	<div class="mb-6">
		<label class="mb-2 block text-sm font-medium">Session size: {sessionSize} cards</label>
		<input
			type="range"
			min="5"
			max="50"
			step="5"
			bind:value={sessionSize}
			class="w-full accent-primary"
		/>
		<div class="flex justify-between text-xs text-on-surface-muted">
			<span>5</span>
			<span>50</span>
		</div>
	</div>

	<!-- Direction Toggle -->
	<div class="mb-6">
		<label class="mb-2 block text-sm font-medium">Card direction</label>
		<div class="flex gap-2">
			{#each [
				{ value: 'en-to-it' as const, label: 'EN → IT' },
				{ value: 'it-to-en' as const, label: 'IT → EN' },
				{ value: 'mixed' as const, label: 'Mixed' }
			] as opt}
				<button
					onclick={() => (direction = opt.value)}
					class="flex-1 rounded-lg border py-2 text-sm font-medium transition-colors
						{direction === opt.value
						? 'border-primary bg-primary/10 text-primary'
						: 'border-border hover:border-primary/50'}"
				>
					{opt.label}
				</button>
			{/each}
		</div>
	</div>

	<!-- Start Button -->
	<button
		onclick={startSession}
		disabled={previewCount === 0}
		class="w-full rounded-xl bg-primary px-4 py-4 text-lg font-semibold text-white transition-colors hover:bg-primary-dark disabled:opacity-50"
	>
		{#if previewCount > 0}
			Start Session ({previewCount} card{previewCount !== 1 ? 's' : ''})
		{:else}
			No cards available
		{/if}
	</button>
</div>
