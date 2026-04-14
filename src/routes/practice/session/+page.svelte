<script lang="ts">
	import { base } from '$app/paths';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { nanoid } from 'nanoid';
	import { cardStore } from '$lib/stores/cards.svelte';
	import { userStore } from '$lib/stores/user.svelte';
	import { sm2, xpForRating, createInitialProgress } from '$lib/engine/sm2';
	import { addReviewRecord } from '$lib/db';
	import type { Card, ReviewRecord, PracticeFilter } from '$lib/types';

	interface SessionData {
		cards: Card[];
		filter: PracticeFilter;
		direction: 'it-to-en' | 'en-to-it' | 'mixed';
	}

	let sessionData = $state<SessionData | null>(null);
	let sessionId = nanoid();
	let currentIndex = $state(0);
	let flipped = $state(false);
	let cardStartTime = $state(Date.now());
	let sessionStartTime = $state(Date.now());
	let results = $state<{ card: Card; rating: number; correct: boolean; timeMs: number }[]>([]);
	let done = $state(false);
	let requeue = $state<Card[]>([]);

	const currentCard = $derived(sessionData ? sessionData.cards[currentIndex] : null);
	const totalCards = $derived(sessionData ? sessionData.cards.length + requeue.length : 0);
	const progressNum = $derived(results.length);

	// Track which side is shown per card. Set once when card changes, stable through flip.
	let frontText = $state('');
	let backText = $state('');

	// Re-compute front/back text whenever the card index changes (not on flip)
	$effect(() => {
		// Depend on currentIndex to re-run when card changes
		const _index = currentIndex;
		const card = sessionData?.cards[_index];
		if (!card) return;

		const dir = sessionData?.direction ?? 'mixed';
		let showItalianFirst: boolean;
		if (dir === 'it-to-en') {
			showItalianFirst = true;
		} else if (dir === 'en-to-it') {
			showItalianFirst = false;
		} else {
			// Mixed: random, but decided once per card
			showItalianFirst = Math.random() > 0.5;
		}

		frontText = showItalianFirst ? card.back : card.front;
		backText = showItalianFirst ? card.front : card.back;
	});

	onMount(() => {
		const raw = sessionStorage.getItem('practice_session');
		if (!raw) {
			goto(`${base}/practice`);
			return;
		}
		sessionData = JSON.parse(raw);
		sessionStartTime = Date.now();
		cardStartTime = Date.now();
	});

	function flip() {
		if (!flipped) {
			flipped = true;
		}
	}

	async function rate(rating: number) {
		if (!currentCard || !sessionData) return;

		const timeMs = Date.now() - cardStartTime;
		const isCorrect = rating >= 3;
		const isNewCard =
			!cardStore.progressMap.has(currentCard.id) ||
			cardStore.progressMap.get(currentCard.id)!.totalReviews === 0;

		// Update SM-2 progress
		const currentProgress =
			cardStore.progressMap.get(currentCard.id) ?? createInitialProgress(currentCard.id);
		const newProgress = sm2(currentProgress, rating);
		await cardStore.updateProgress(newProgress);

		// Record the review
		const record: ReviewRecord = {
			id: nanoid(),
			cardId: currentCard.id,
			reviewedAt: new Date().toISOString(),
			rating,
			responseTimeMs: timeMs,
			wasCorrect: isCorrect,
			sessionId
		};
		await addReviewRecord(record);

		// Update daily stats & XP
		userStore.recordReview(isCorrect, timeMs, isNewCard);
		const xp = xpForRating(rating);
		userStore.addXP(xp);

		// Track result
		results = [...results, { card: currentCard, rating, correct: isCorrect, timeMs }];

		// If blackout (0), requeue card
		if (rating === 0) {
			requeue = [...requeue, currentCard];
		}

		// Move to next card
		flipped = false;
		if (currentIndex < sessionData.cards.length - 1) {
			currentIndex++;
			cardStartTime = Date.now();
		} else if (requeue.length > 0) {
			// Process requeued cards
			sessionData = { ...sessionData, cards: [...sessionData.cards, ...requeue] };
			requeue = [];
			currentIndex++;
			cardStartTime = Date.now();
		} else {
			done = true;
		}
	}

	function handleKeydown(e: KeyboardEvent) {
		if (done) return;
		if (!flipped) {
			if (e.key === ' ' || e.key === 'Enter') {
				e.preventDefault();
				flip();
			}
		} else {
			const keyMap: Record<string, number> = { '1': 0, '2': 2, '3': 3, '4': 4, '5': 5 };
			if (keyMap[e.key] !== undefined) {
				e.preventDefault();
				rate(keyMap[e.key]);
			}
		}
	}

	const correctCount = $derived(results.filter((r) => r.correct).length);
	const accuracy = $derived(results.length > 0 ? Math.round((correctCount / results.length) * 100) : 0);
	const totalTime = $derived(Math.round((Date.now() - sessionStartTime) / 1000));
	const totalXP = $derived(results.reduce((sum, r) => sum + xpForRating(r.rating), 0));
</script>

<svelte:window onkeydown={handleKeydown} />

{#if !sessionData}
	<div class="flex h-dvh items-center justify-center">
		<p class="text-on-surface-muted">Loading session...</p>
	</div>
{:else if done}
	<!-- Session Summary -->
	<div class="flex min-h-dvh items-center justify-center p-4">
		<div class="w-full max-w-md text-center">
			<div class="mb-4 text-5xl">{accuracy >= 80 ? '🎉' : accuracy >= 60 ? '👍' : '💪'}</div>
			<h1 class="mb-2 text-2xl font-bold">Session Complete!</h1>

			<div class="mb-6 grid grid-cols-3 gap-4">
				<div class="rounded-xl bg-surface-dim p-3">
					<div class="text-2xl font-bold">{results.length}</div>
					<div class="text-xs text-on-surface-muted">Cards</div>
				</div>
				<div class="rounded-xl bg-surface-dim p-3">
					<div class="text-2xl font-bold text-primary">{accuracy}%</div>
					<div class="text-xs text-on-surface-muted">Accuracy</div>
				</div>
				<div class="rounded-xl bg-surface-dim p-3">
					<div class="text-2xl font-bold text-info">+{totalXP}</div>
					<div class="text-xs text-on-surface-muted">XP</div>
				</div>
			</div>

			<!-- Incorrect cards list -->
			{#if results.filter((r) => !r.correct).length > 0}
				{@const incorrect = results.filter((r) => !r.correct)}
				<div class="mb-6 rounded-xl border border-border p-4 text-left">
					<h3 class="mb-2 font-semibold text-danger">Needs more practice ({incorrect.length})</h3>
					<div class="space-y-2">
						{#each incorrect as result}
							<div class="flex items-center justify-between text-sm">
								<span class="truncate">{result.card.front}</span>
								<span class="ml-2 shrink-0 font-medium text-on-surface-muted">{result.card.back}</span>
							</div>
						{/each}
					</div>
				</div>
			{/if}

			<div class="flex gap-3">
				<button
					onclick={() => goto(`${base}/practice`)}
					class="flex-1 rounded-xl border border-border px-4 py-3 font-medium transition-colors hover:bg-surface-dim"
				>
					Practice Again
				</button>
				<button
					onclick={() => goto(`${base}/`)}
					class="flex-1 rounded-xl bg-primary px-4 py-3 font-medium text-white transition-colors hover:bg-primary-dark"
				>
					Done
				</button>
			</div>
		</div>
	</div>
{:else if currentCard}
	<!-- Practice Session -->
	<div class="flex h-dvh flex-col">
		<!-- Top bar -->
		<div class="flex items-center gap-3 p-4">
			<button
				onclick={() => {
					if (results.length > 0) {
						done = true;
					} else {
						goto(`${base}/practice`);
					}
				}}
				class="rounded-lg p-2 hover:bg-surface-dim"
			>
				<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
					<path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
				</svg>
			</button>
			<div class="flex-1">
				<div class="h-2 overflow-hidden rounded-full bg-surface-bright">
					<div
						class="h-full rounded-full bg-primary transition-all duration-300"
						style="width: {totalCards > 0 ? (progressNum / totalCards) * 100 : 0}%"
					></div>
				</div>
			</div>
			<span class="text-sm text-on-surface-muted">{progressNum}/{totalCards}</span>
		</div>

		<!-- Card area -->
		<div class="flex flex-1 items-center justify-center p-4">
			<div class="w-full max-w-lg">
				{#if !flipped}
					<!-- Front -->
					<button
						onclick={flip}
						class="w-full cursor-pointer rounded-2xl border border-border bg-surface p-8 shadow-lg transition-shadow hover:shadow-xl"
					>
						<div class="mb-2 text-xs font-medium uppercase tracking-wide text-on-surface-muted">
							{currentCard.type.replace('_', ' ')}
						</div>
						<div class="text-center text-2xl font-semibold md:text-3xl">
							{frontText}
						</div>
						<div class="mt-6 text-center text-sm text-on-surface-muted">
							Tap to reveal answer
						</div>
					</button>
				{:else}
					<!-- Back -->
					<div class="rounded-2xl border-2 border-primary/30 bg-surface p-8 shadow-lg">
						<div class="mb-2 text-xs font-medium uppercase tracking-wide text-on-surface-muted">
							Answer
						</div>
						<div class="text-center text-3xl font-bold text-primary md:text-4xl">
							{backText}
						</div>
						{#if currentCard.context}
							<div class="mt-4 text-center text-sm text-on-surface-muted">
								{currentCard.context}
							</div>
						{/if}
						{#if currentCard.notes}
							<div class="mt-3 text-center text-xs text-on-surface-muted italic">
								{currentCard.notes}
							</div>
						{/if}
					</div>
				{/if}
			</div>
		</div>

		<!-- Rating buttons -->
		{#if flipped}
			<div class="p-4 pb-safe">
				<div class="grid grid-cols-5 gap-2">
					<button
						onclick={() => rate(0)}
						class="rounded-xl bg-danger/10 py-3 text-center transition-colors hover:bg-danger/20"
					>
						<div class="text-lg">😵</div>
						<div class="text-xs font-medium text-danger">Blank</div>
					</button>
					<button
						onclick={() => rate(2)}
						class="rounded-xl bg-warning/10 py-3 text-center transition-colors hover:bg-warning/20"
					>
						<div class="text-lg">😟</div>
						<div class="text-xs font-medium text-warning">Wrong</div>
					</button>
					<button
						onclick={() => rate(3)}
						class="rounded-xl bg-yellow-500/10 py-3 text-center transition-colors hover:bg-yellow-500/20"
					>
						<div class="text-lg">🤔</div>
						<div class="text-xs font-medium text-yellow-600">Hard</div>
					</button>
					<button
						onclick={() => rate(4)}
						class="rounded-xl bg-success/10 py-3 text-center transition-colors hover:bg-success/20"
					>
						<div class="text-lg">😊</div>
						<div class="text-xs font-medium text-success">Good</div>
					</button>
					<button
						onclick={() => rate(5)}
						class="rounded-xl bg-primary/10 py-3 text-center transition-colors hover:bg-primary/20"
					>
						<div class="text-lg">🌟</div>
						<div class="text-xs font-medium text-primary">Easy</div>
					</button>
				</div>
				<div class="mt-2 text-center text-xs text-on-surface-muted">
					Keyboard: 1-5
				</div>
			</div>
		{/if}
	</div>
{/if}

<style>
	.pb-safe {
		padding-bottom: max(1rem, env(safe-area-inset-bottom));
	}
</style>
