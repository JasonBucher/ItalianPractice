<script lang="ts">
	import { nanoid } from 'nanoid';
	import { cardStore } from '$lib/stores/cards.svelte';
	import { userStore } from '$lib/stores/user.svelte';
	import type { Card, CardType } from '$lib/types';

	let tab = $state<'all' | 'custom' | 'add'>('all');
	let search = $state('');
	let filterType = $state<CardType | ''>('');
	let filterCategory = $state('');

	// Add form state
	let newType = $state<CardType>('vocabulary');
	let newFront = $state('');
	let newBack = $state('');
	let newContext = $state('');
	let newNotes = $state('');
	let newCategory = $state('');
	let newTags = $state('');
	let addSuccess = $state(false);

	// Edit state
	let editingCard = $state<Card | null>(null);

	const categories = $derived(cardStore.getCategories());

	const filteredCards = $derived(() => {
		let cards = tab === 'custom'
			? cardStore.cards.filter((c) => c.source === 'custom')
			: cardStore.cards;

		if (search) {
			const q = search.toLowerCase();
			cards = cards.filter(
				(c) =>
					c.front.toLowerCase().includes(q) ||
					c.back.toLowerCase().includes(q) ||
					c.category.toLowerCase().includes(q)
			);
		}
		if (filterType) {
			cards = cards.filter((c) => c.type === filterType);
		}
		if (filterCategory) {
			cards = cards.filter((c) => c.category === filterCategory || c.category.startsWith(filterCategory + '/'));
		}

		return cards.slice(0, 100); // Limit for performance
	});

	function getMasteryColor(cardId: string): string {
		const p = cardStore.progressMap.get(cardId);
		if (!p) return 'bg-surface-bright';
		switch (p.masteryLevel) {
			case 'mastered': return 'bg-success';
			case 'reviewing': return 'bg-info';
			case 'learning': return 'bg-warning';
			default: return 'bg-surface-bright';
		}
	}

	async function addCard() {
		if (!newFront.trim() || !newBack.trim()) return;

		const card: Card = {
			id: nanoid(),
			type: newType,
			category: newCategory || `custom/${newType}`,
			tags: newTags
				.split(',')
				.map((t) => t.trim())
				.filter(Boolean),
			level: userStore.profile?.currentLevel ?? 1,
			front: newFront.trim(),
			back: newBack.trim(),
			context: newContext.trim() || undefined,
			notes: newNotes.trim() || undefined,
			source: 'custom',
			createdAt: new Date().toISOString()
		};

		await cardStore.addCustomCard(card);
		newFront = '';
		newBack = '';
		newContext = '';
		newNotes = '';
		newTags = '';
		addSuccess = true;
		setTimeout(() => (addSuccess = false), 2000);
	}

	async function deleteCard(id: string) {
		await cardStore.deleteCard(id);
		editingCard = null;
	}
</script>

<div class="mx-auto max-w-2xl p-4 md:p-6">
	<h1 class="mb-6 text-2xl font-bold">Browse Cards</h1>

	<!-- Tabs -->
	<div class="mb-4 flex gap-1 rounded-xl bg-surface-dim p-1">
		{#each [
			{ id: 'all' as const, label: 'All Cards' },
			{ id: 'custom' as const, label: 'My Cards' },
			{ id: 'add' as const, label: 'Add New' }
		] as t}
			<button
				onclick={() => (tab = t.id)}
				class="flex-1 rounded-lg py-2 text-sm font-medium transition-colors
					{tab === t.id ? 'bg-surface shadow-sm' : 'hover:bg-surface/50'}"
			>
				{t.label}
			</button>
		{/each}
	</div>

	{#if tab === 'add'}
		<!-- Add Card Form -->
		<div class="space-y-4">
			<div>
				<label class="mb-1 block text-sm font-medium">Type</label>
				<div class="flex gap-2">
					{#each ['vocabulary', 'verb_conjugation', 'preposition', 'phrase'] as type}
						<button
							onclick={() => (newType = type as CardType)}
							class="rounded-lg border px-3 py-1.5 text-sm transition-colors
								{newType === type
								? 'border-primary bg-primary/10 text-primary'
								: 'border-border'}"
						>
							{type.replace('_', ' ')}
						</button>
					{/each}
				</div>
			</div>

			<div>
				<label for="front" class="mb-1 block text-sm font-medium">Front (English)</label>
				<input
					id="front"
					type="text"
					bind:value={newFront}
					placeholder="English word or phrase"
					class="w-full rounded-xl border border-border bg-surface px-4 py-2.5 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
				/>
			</div>

			<div>
				<label for="back" class="mb-1 block text-sm font-medium">Back (Italian)</label>
				<input
					id="back"
					type="text"
					bind:value={newBack}
					placeholder="Italian word or phrase"
					class="w-full rounded-xl border border-border bg-surface px-4 py-2.5 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
				/>
			</div>

			<div>
				<label for="context" class="mb-1 block text-sm font-medium">Context (optional)</label>
				<input
					id="context"
					type="text"
					bind:value={newContext}
					placeholder="Example sentence"
					class="w-full rounded-xl border border-border bg-surface px-4 py-2.5 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
				/>
			</div>

			<div>
				<label for="notes" class="mb-1 block text-sm font-medium">Notes (optional)</label>
				<input
					id="notes"
					type="text"
					bind:value={newNotes}
					placeholder="Grammar notes, mnemonics, etc."
					class="w-full rounded-xl border border-border bg-surface px-4 py-2.5 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
				/>
			</div>

			<div>
				<label for="category" class="mb-1 block text-sm font-medium">Category (optional)</label>
				<input
					id="category"
					type="text"
					bind:value={newCategory}
					placeholder="e.g. vocabulary/travel or custom/my-words"
					class="w-full rounded-xl border border-border bg-surface px-4 py-2.5 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
				/>
			</div>

			<div>
				<label for="tags" class="mb-1 block text-sm font-medium">Tags (comma separated, optional)</label>
				<input
					id="tags"
					type="text"
					bind:value={newTags}
					placeholder="e.g. food, difficult, homework"
					class="w-full rounded-xl border border-border bg-surface px-4 py-2.5 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
				/>
			</div>

			<button
				onclick={addCard}
				disabled={!newFront.trim() || !newBack.trim()}
				class="w-full rounded-xl bg-primary px-4 py-3 font-medium text-white transition-colors hover:bg-primary-dark disabled:opacity-50"
			>
				Add Card
			</button>

			{#if addSuccess}
				<div class="rounded-xl bg-success/10 p-3 text-center text-sm font-medium text-success">
					Card added successfully!
				</div>
			{/if}
		</div>
	{:else}
		<!-- Search & Filter -->
		<div class="mb-4 space-y-3">
			<input
				type="text"
				bind:value={search}
				placeholder="Search cards..."
				class="w-full rounded-xl border border-border bg-surface px-4 py-2.5 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
			/>
			<div class="flex gap-2 overflow-x-auto">
				<select
					bind:value={filterType}
					class="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm outline-none"
				>
					<option value="">All types</option>
					<option value="vocabulary">Vocabulary</option>
					<option value="verb_conjugation">Verbs</option>
					<option value="preposition">Prepositions</option>
					<option value="phrase">Phrases</option>
				</select>
				<select
					bind:value={filterCategory}
					class="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm outline-none"
				>
					<option value="">All categories</option>
					{#each categories as cat}
						<option value={cat}>{cat}</option>
					{/each}
				</select>
			</div>
		</div>

		<!-- Card List -->
		<div class="space-y-2">
			{#each filteredCards() as card}
				<!-- svelte-ignore a11y_no_static_element_interactions -->
				<div
					onclick={() => (editingCard = editingCard?.id === card.id ? null : card)}
					onkeydown={(e) => { if (e.key === 'Enter') editingCard = editingCard?.id === card.id ? null : card; }}
					role="button"
					tabindex="0"
					class="w-full cursor-pointer rounded-xl border border-border bg-surface p-3 text-left transition-colors hover:bg-surface-dim"
				>
					<div class="flex items-center gap-3">
						<div class="h-2 w-2 shrink-0 rounded-full {getMasteryColor(card.id)}"></div>
						<div class="min-w-0 flex-1">
							<div class="truncate font-medium">{card.front}</div>
							<div class="truncate text-sm text-on-surface-muted">{card.back}</div>
						</div>
						<div class="shrink-0 text-xs text-on-surface-muted">
							{card.category.split('/').pop()}
						</div>
					</div>

					{#if editingCard?.id === card.id}
						<div class="mt-3 border-t border-border pt-3">
							{#if card.context}
								<p class="mb-1 text-sm text-on-surface-muted">{card.context}</p>
							{/if}
							{#if card.notes}
								<p class="mb-1 text-xs italic text-on-surface-muted">{card.notes}</p>
							{/if}
							<div class="mt-2 flex items-center gap-2 text-xs text-on-surface-muted">
								<span class="rounded bg-surface-bright px-1.5 py-0.5">{card.type.replace('_', ' ')}</span>
								<span class="rounded bg-surface-bright px-1.5 py-0.5">{card.category}</span>
								{#if card.source === 'custom'}
									<button
										onclick={(e) => { e.stopPropagation(); deleteCard(card.id); }}
										class="ml-auto text-danger hover:underline"
									>
										Delete
									</button>
								{/if}
							</div>
						</div>
					{/if}
				</div>
			{/each}

			{#if filteredCards().length === 0}
				<div class="py-12 text-center text-on-surface-muted">
					{tab === 'custom' ? 'No custom cards yet. Add some!' : 'No cards match your search.'}
				</div>
			{/if}
		</div>
	{/if}
</div>
