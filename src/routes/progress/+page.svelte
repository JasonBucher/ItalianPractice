<script lang="ts">
	import { onMount } from 'svelte';
	import { userStore } from '$lib/stores/user.svelte';
	import { cardStore } from '$lib/stores/cards.svelte';
	import { getReviewRecords } from '$lib/db';
	import type { ReviewRecord } from '$lib/types';

	let reviews = $state<ReviewRecord[]>([]);

	const profile = $derived(userStore.profile);
	const streak = $derived(userStore.getStreak());
	const masteryStats = $derived(cardStore.getMasteryStats());
	const recentStats = $derived(userStore.getRecentDailyStats(30));

	const totalReviews = $derived(reviews.length);
	const totalCorrect = $derived(reviews.filter((r) => r.wasCorrect).length);
	const overallAccuracy = $derived(totalReviews > 0 ? Math.round((totalCorrect / totalReviews) * 100) : 0);
	const totalTime = $derived(
		Object.values(userStore.dailyStats).reduce((sum, d) => sum + d.timeSpentSeconds, 0)
	);

	// Category breakdown
	const categoryBreakdown = $derived(() => {
		const catMap = new Map<string, { total: number; correct: number; cards: Set<string> }>();
		for (const review of reviews) {
			const card = cardStore.cards.find((c) => c.id === review.cardId);
			if (!card) continue;
			const cat = card.category.split('/').slice(0, 2).join('/');
			if (!catMap.has(cat)) catMap.set(cat, { total: 0, correct: 0, cards: new Set() });
			const stats = catMap.get(cat)!;
			stats.total++;
			if (review.wasCorrect) stats.correct++;
			stats.cards.add(card.id);
		}
		return [...catMap.entries()]
			.map(([cat, stats]) => ({
				category: cat,
				totalReviews: stats.total,
				accuracy: Math.round((stats.correct / stats.total) * 100),
				cardCount: stats.cards.size
			}))
			.sort((a, b) => b.totalReviews - a.totalReviews);
	});

	const maxDailyCards = $derived(Math.max(1, ...recentStats.map((d) => d.cardsReviewed)));

	function formatTime(seconds: number): string {
		if (seconds < 60) return `${seconds}s`;
		if (seconds < 3600) return `${Math.round(seconds / 60)}m`;
		return `${Math.round(seconds / 3600)}h ${Math.round((seconds % 3600) / 60)}m`;
	}

	function formatCategory(cat: string): string {
		return cat
			.split('/')
			.map((p) =>
				p
					.split('-')
					.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
					.join(' ')
			)
			.join(' > ');
	}

	onMount(async () => {
		reviews = await getReviewRecords();
	});
</script>

<div class="mx-auto max-w-2xl p-4 md:p-6">
	<h1 class="mb-6 text-2xl font-bold">Progress</h1>

	<!-- Summary Cards -->
	<div class="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
		<div class="rounded-xl border border-border bg-surface p-3 text-center">
			<div class="text-2xl font-bold">
				{masteryStats.learning + masteryStats.reviewing + masteryStats.mastered}
			</div>
			<div class="text-xs text-on-surface-muted">Cards Learned</div>
		</div>
		<div class="rounded-xl border border-border bg-surface p-3 text-center">
			<div class="text-2xl font-bold text-primary">{overallAccuracy}%</div>
			<div class="text-xs text-on-surface-muted">Accuracy</div>
		</div>
		<div class="rounded-xl border border-border bg-surface p-3 text-center">
			<div class="text-2xl font-bold">{streak}</div>
			<div class="text-xs text-on-surface-muted">Day Streak</div>
		</div>
		<div class="rounded-xl border border-border bg-surface p-3 text-center">
			<div class="text-2xl font-bold">{formatTime(totalTime)}</div>
			<div class="text-xs text-on-surface-muted">Total Time</div>
		</div>
	</div>

	<!-- Cards Reviewed Per Day (last 30 days) -->
	<div class="mb-6 rounded-xl border border-border bg-surface p-4">
		<h2 class="mb-3 font-semibold">Daily Reviews (30 days)</h2>
		<div class="flex h-32 items-end gap-0.5">
			{#each recentStats as day}
				{@const height = maxDailyCards > 0 ? (day.cardsReviewed / maxDailyCards) * 100 : 0}
				{@const isToday =
					day.date === new Date().toISOString().split('T')[0]}
				<div class="group relative flex-1" title="{day.date}: {day.cardsReviewed} cards">
					<div
						class="w-full rounded-t transition-all {isToday
							? 'bg-primary'
							: day.cardsReviewed > 0
								? 'bg-primary/60'
								: 'bg-surface-bright'}"
						style="height: {Math.max(2, height)}%"
					></div>
				</div>
			{/each}
		</div>
		<div class="mt-1 flex justify-between text-xs text-on-surface-muted">
			<span>30 days ago</span>
			<span>Today</span>
		</div>
	</div>

	<!-- Accuracy Per Day -->
	<div class="mb-6 rounded-xl border border-border bg-surface p-4">
		<h2 class="mb-3 font-semibold">Daily Accuracy (30 days)</h2>
		<div class="flex h-32 items-end gap-0.5">
			{#each recentStats as day}
				{@const accuracy =
					day.cardsReviewed > 0 ? (day.correctCount / day.cardsReviewed) * 100 : 0}
				{@const isToday =
					day.date === new Date().toISOString().split('T')[0]}
				<div class="group relative flex-1" title="{day.date}: {Math.round(accuracy)}% accuracy">
					<div
						class="w-full rounded-t transition-all {day.cardsReviewed === 0
							? 'bg-surface-bright'
							: accuracy >= 80
								? 'bg-success'
								: accuracy >= 60
									? 'bg-warning'
									: 'bg-danger'}"
						style="height: {day.cardsReviewed > 0 ? Math.max(5, accuracy) : 2}%"
					></div>
				</div>
			{/each}
		</div>
		<div class="mt-1 flex justify-between text-xs text-on-surface-muted">
			<span>30 days ago</span>
			<span>Today</span>
		</div>
	</div>

	<!-- Mastery Distribution -->
	<div class="mb-6 rounded-xl border border-border bg-surface p-4">
		<h2 class="mb-3 font-semibold">Mastery Distribution</h2>
		{#if masteryStats.new + masteryStats.learning + masteryStats.reviewing + masteryStats.mastered > 0}
			{@const total = masteryStats.new + masteryStats.learning + masteryStats.reviewing + masteryStats.mastered}
			<div class="space-y-2">
				{#each [
					{ label: 'Mastered', count: masteryStats.mastered, color: 'bg-success', textColor: 'text-success' },
					{ label: 'Reviewing', count: masteryStats.reviewing, color: 'bg-info', textColor: 'text-info' },
					{ label: 'Learning', count: masteryStats.learning, color: 'bg-warning', textColor: 'text-warning' },
					{ label: 'New', count: masteryStats.new, color: 'bg-surface-bright', textColor: 'text-on-surface-muted' }
				] as level}
					<div>
						<div class="mb-1 flex justify-between text-sm">
							<span>{level.label}</span>
							<span class="{level.textColor} font-medium">{level.count}</span>
						</div>
						<div class="h-2 overflow-hidden rounded-full bg-surface-bright">
							<div
								class="h-full rounded-full {level.color} transition-all"
								style="width: {(level.count / total) * 100}%"
							></div>
						</div>
					</div>
				{/each}
			</div>
		{:else}
			<p class="text-center text-on-surface-muted">Start practicing to see your progress!</p>
		{/if}
	</div>

	<!-- Category Breakdown -->
	{#if categoryBreakdown().length > 0}
		<div class="rounded-xl border border-border bg-surface p-4">
			<h2 class="mb-3 font-semibold">By Category</h2>
			<div class="space-y-3">
				{#each categoryBreakdown() as cat}
					<div class="flex items-center gap-3">
						<div class="min-w-0 flex-1">
							<div class="truncate text-sm font-medium">{formatCategory(cat.category)}</div>
							<div class="text-xs text-on-surface-muted">
								{cat.cardCount} cards, {cat.totalReviews} reviews
							</div>
						</div>
						<div
							class="shrink-0 rounded-full px-2 py-0.5 text-sm font-semibold
								{cat.accuracy >= 80
								? 'bg-success/10 text-success'
								: cat.accuracy >= 60
									? 'bg-warning/10 text-warning'
									: 'bg-danger/10 text-danger'}"
						>
							{cat.accuracy}%
						</div>
					</div>
				{/each}
			</div>
		</div>
	{/if}
</div>
