<script lang="ts">
	import { base } from '$app/paths';
	import { goto } from '$app/navigation';
	import { userStore } from '$lib/stores/user.svelte';
	import { cardStore } from '$lib/stores/cards.svelte';
	import { countDueCards, countNewCards } from '$lib/engine/scheduler';
	import { getCurrentLevelInfo, getNextLevelXP } from '$lib/engine/progression';

	const profile = $derived(userStore.profile);
	const todayStats = $derived(userStore.getTodayStats());
	const streak = $derived(userStore.getStreak());
	const masteryStats = $derived(cardStore.getMasteryStats());
	const dueCount = $derived(
		cardStore.loaded
			? countDueCards(
					cardStore.getCardsForLevel(profile?.currentLevel ?? 1),
					cardStore.progressMap
				)
			: 0
	);
	const newCount = $derived(
		cardStore.loaded
			? countNewCards(
					cardStore.getCardsForLevel(profile?.currentLevel ?? 1),
					cardStore.progressMap
				)
			: 0
	);
	const levelInfo = $derived(getCurrentLevelInfo(profile?.currentLevel ?? 1));
	const nextXP = $derived(getNextLevelXP(profile?.currentLevel ?? 1));
	const xpProgress = $derived(
		profile ? Math.min(100, ((profile.totalXP - levelInfo.requiredXP) / (nextXP - levelInfo.requiredXP)) * 100) : 0
	);

	const recentStats = $derived(userStore.getRecentDailyStats(90));
	const goalProgress = $derived(
		profile ? Math.min(100, (todayStats.cardsReviewed / profile.dailyGoal) * 100) : 0
	);

	const totalMastery = $derived(
		masteryStats.new + masteryStats.learning + masteryStats.reviewing + masteryStats.mastered
	);
</script>

{#if profile}
	<div class="mx-auto max-w-2xl p-4 md:p-6">
		<!-- Greeting -->
		<div class="mb-6">
			<h1 class="text-2xl font-bold">Ciao, {profile.name}!</h1>
			<p class="text-on-surface-muted">
				{#if dueCount > 0}
					You have {dueCount} card{dueCount !== 1 ? 's' : ''} to review today.
				{:else if todayStats.cardsReviewed > 0}
					Great work today! All caught up.
				{:else}
					Ready to practice some Italian?
				{/if}
			</p>
		</div>

		<!-- Streak + Daily Goal Row -->
		<div class="mb-6 grid grid-cols-2 gap-3">
			<div class="rounded-xl border border-border bg-surface p-4">
				<div class="flex items-center gap-2">
					<span class="text-2xl">{streak > 0 ? '🔥' : '💤'}</span>
					<div>
						<div class="text-2xl font-bold">{streak}</div>
						<div class="text-xs text-on-surface-muted">day streak</div>
					</div>
				</div>
			</div>
			<div class="rounded-xl border border-border bg-surface p-4">
				<div class="mb-2 flex items-baseline justify-between">
					<span class="text-sm font-medium">Daily Goal</span>
					<span class="text-xs text-on-surface-muted">{todayStats.cardsReviewed}/{profile.dailyGoal}</span>
				</div>
				<div class="h-2 overflow-hidden rounded-full bg-surface-bright">
					<div
						class="h-full rounded-full bg-primary transition-all duration-500"
						style="width: {goalProgress}%"
					></div>
				</div>
			</div>
		</div>

		<!-- Quick Actions -->
		<div class="mb-6 grid grid-cols-2 gap-3">
			<button
				onclick={() => goto(`${base}/practice`)}
				class="rounded-xl bg-primary px-4 py-4 text-left text-white transition-colors hover:bg-primary-dark"
			>
				<div class="text-lg font-semibold">Start Practice</div>
				<div class="mt-1 text-sm opacity-80">
					{dueCount > 0 ? `${dueCount} due` : `${newCount} new available`}
				</div>
			</button>
			<button
				onclick={() => goto(`${base}/practice?mode=weak`)}
				class="rounded-xl border border-border bg-surface px-4 py-4 text-left transition-colors hover:bg-surface-dim"
			>
				<div class="text-lg font-semibold">Weak Cards</div>
				<div class="mt-1 text-sm text-on-surface-muted">Focus on trouble spots</div>
			</button>
		</div>

		<!-- Level Progress -->
		<div class="mb-6 rounded-xl border border-border bg-surface p-4">
			<div class="mb-2 flex items-baseline justify-between">
				<div>
					<span class="font-semibold">Level {profile.currentLevel}</span>
					<span class="ml-2 text-sm text-on-surface-muted">{levelInfo.name}</span>
				</div>
				<span class="text-xs text-on-surface-muted">{profile.totalXP} XP</span>
			</div>
			<div class="h-2.5 overflow-hidden rounded-full bg-surface-bright">
				<div
					class="h-full rounded-full bg-info transition-all duration-500"
					style="width: {xpProgress}%"
				></div>
			</div>
			<p class="mt-1 text-xs text-on-surface-muted">
				{nextXP - profile.totalXP} XP to Level {profile.currentLevel + 1}
			</p>
		</div>

		<!-- Mastery Breakdown -->
		{#if totalMastery > 0}
			<div class="mb-6 rounded-xl border border-border bg-surface p-4">
				<h2 class="mb-3 font-semibold">Card Mastery</h2>
				<div class="mb-2 flex h-4 overflow-hidden rounded-full">
					{#if masteryStats.mastered > 0}
						<div
							class="bg-success"
							style="width: {(masteryStats.mastered / totalMastery) * 100}%"
							title="Mastered: {masteryStats.mastered}"
						></div>
					{/if}
					{#if masteryStats.reviewing > 0}
						<div
							class="bg-info"
							style="width: {(masteryStats.reviewing / totalMastery) * 100}%"
							title="Reviewing: {masteryStats.reviewing}"
						></div>
					{/if}
					{#if masteryStats.learning > 0}
						<div
							class="bg-warning"
							style="width: {(masteryStats.learning / totalMastery) * 100}%"
							title="Learning: {masteryStats.learning}"
						></div>
					{/if}
					{#if masteryStats.new > 0}
						<div
							class="bg-surface-bright"
							style="width: {(masteryStats.new / totalMastery) * 100}%"
							title="New: {masteryStats.new}"
						></div>
					{/if}
				</div>
				<div class="grid grid-cols-4 gap-2 text-center text-xs">
					<div>
						<div class="font-medium text-success">{masteryStats.mastered}</div>
						<div class="text-on-surface-muted">Mastered</div>
					</div>
					<div>
						<div class="font-medium text-info">{masteryStats.reviewing}</div>
						<div class="text-on-surface-muted">Reviewing</div>
					</div>
					<div>
						<div class="font-medium text-warning">{masteryStats.learning}</div>
						<div class="text-on-surface-muted">Learning</div>
					</div>
					<div>
						<div class="font-medium">{masteryStats.new}</div>
						<div class="text-on-surface-muted">New</div>
					</div>
				</div>
			</div>
		{/if}

		<!-- Streak Calendar (last 90 days) -->
		<div class="rounded-xl border border-border bg-surface p-4">
			<h2 class="mb-3 font-semibold">Activity</h2>
			<div class="grid grid-cols-[repeat(13,1fr)] gap-1">
				{#each recentStats as day}
					{@const intensity = day.cardsReviewed === 0 ? 0 : Math.min(4, Math.ceil(day.cardsReviewed / 5))}
					<div
						class="aspect-square rounded-sm {intensity === 0
							? 'bg-surface-bright'
							: intensity === 1
								? 'bg-success/25'
								: intensity === 2
									? 'bg-success/50'
									: intensity === 3
										? 'bg-success/75'
										: 'bg-success'}"
						title="{day.date}: {day.cardsReviewed} cards"
					></div>
				{/each}
			</div>
			<div class="mt-2 flex items-center justify-end gap-1 text-xs text-on-surface-muted">
				<span>Less</span>
				<div class="h-3 w-3 rounded-sm bg-surface-bright"></div>
				<div class="h-3 w-3 rounded-sm bg-success/25"></div>
				<div class="h-3 w-3 rounded-sm bg-success/50"></div>
				<div class="h-3 w-3 rounded-sm bg-success/75"></div>
				<div class="h-3 w-3 rounded-sm bg-success"></div>
				<span>More</span>
			</div>
		</div>
	</div>
{/if}
