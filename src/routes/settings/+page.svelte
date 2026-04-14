<script lang="ts">
	import { base } from '$app/paths';
	import { goto } from '$app/navigation';
	import { userStore } from '$lib/stores/user.svelte';
	import { cardStore } from '$lib/stores/cards.svelte';
	import { getAllProgress, getReviewRecords, clearAllData, putCards, putProgressBatch } from '$lib/db';
	import { getCurrentLevelInfo, LEVELS } from '$lib/engine/progression';
	import type { Card, CardProgress, ReviewRecord, DailyStats, UserProfile } from '$lib/types';

	const profile = $derived(userStore.profile);
	const levelInfo = $derived(getCurrentLevelInfo(profile?.currentLevel ?? 1));

	let showResetConfirm = $state(false);
	let showResetAllConfirm = $state(false);
	let importStatus = $state('');

	function updateName(e: Event) {
		const input = e.target as HTMLInputElement;
		userStore.updateProfile({ name: input.value });
	}

	function updateDailyGoal(goal: number) {
		userStore.updateProfile({ dailyGoal: goal });
	}

	function updateSessionSize(size: number) {
		userStore.updatePreferences({ sessionSize: size });
	}

	function updateNewCardsPerDay(n: number) {
		userStore.updatePreferences({ newCardsPerDay: n });
	}

	function updateDirection(dir: 'it-to-en' | 'en-to-it' | 'mixed') {
		userStore.updatePreferences({ cardDirection: dir });
	}

	function updateTheme(theme: 'light' | 'dark' | 'auto') {
		userStore.updatePreferences({ theme });
		if (theme === 'dark') {
			document.documentElement.classList.add('dark');
		} else if (theme === 'light') {
			document.documentElement.classList.remove('dark');
		} else {
			if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
				document.documentElement.classList.add('dark');
			} else {
				document.documentElement.classList.remove('dark');
			}
		}
	}

	function overrideLevel(level: number) {
		userStore.updateProfile({ currentLevel: level });
	}

	async function exportData() {
		const progress = await getAllProgress();
		const reviews = await getReviewRecords();
		const data = {
			version: 1,
			exportedAt: new Date().toISOString(),
			profile: userStore.profile,
			dailyStats: userStore.dailyStats,
			cards: cardStore.cards.filter((c) => c.source === 'custom'),
			progress,
			reviews
		};
		const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = `italian-practice-backup-${new Date().toISOString().split('T')[0]}.json`;
		a.click();
		URL.revokeObjectURL(url);
	}

	async function importData(e: Event) {
		const input = e.target as HTMLInputElement;
		const file = input.files?.[0];
		if (!file) return;

		try {
			const text = await file.text();
			const data = JSON.parse(text);

			if (!data.version || !data.profile) {
				importStatus = 'Invalid backup file.';
				return;
			}

			// Restore profile
			if (data.profile) {
				userStore.updateProfile(data.profile);
			}
			if (data.dailyStats) {
				localStorage.setItem('italian_daily_stats', JSON.stringify(data.dailyStats));
			}

			// Restore custom cards and progress
			if (data.cards && data.cards.length > 0) {
				await putCards(data.cards);
			}
			if (data.progress && data.progress.length > 0) {
				await putProgressBatch(data.progress);
			}

			await cardStore.load();
			importStatus = 'Data imported successfully!';
		} catch {
			importStatus = 'Failed to import data. Invalid file format.';
		}
		input.value = '';
	}

	async function resetProgress() {
		const progress = await getAllProgress();
		const resetItems = progress.map((p) => ({
			...p,
			easeFactor: 2.5,
			interval: 0,
			repetitions: 0,
			nextReviewDate: new Date().toISOString().split('T')[0],
			totalReviews: 0,
			correctCount: 0,
			incorrectCount: 0,
			lastReviewedAt: null,
			lastRating: null,
			masteryLevel: 'new' as const,
			currentStreak: 0,
			bestStreak: 0
		}));
		await putProgressBatch(resetItems);
		userStore.updateProfile({ totalXP: 0, currentLevel: 1 });
		localStorage.setItem('italian_daily_stats', '{}');
		await cardStore.load();
		showResetConfirm = false;
	}

	async function resetEverything() {
		await clearAllData();
		userStore.clearAll();
		showResetAllConfirm = false;
		goto(`${base}/onboarding`);
	}
</script>

<div class="mx-auto max-w-2xl p-4 md:p-6">
	<h1 class="mb-6 text-2xl font-bold">Settings</h1>

	{#if profile}
		<!-- Profile -->
		<section class="mb-6 rounded-xl border border-border bg-surface p-4">
			<h2 class="mb-3 font-semibold">Profile</h2>
			<div class="space-y-3">
				<div>
					<label for="name" class="mb-1 block text-sm font-medium">Name</label>
					<input
						id="name"
						type="text"
						value={profile.name}
						onchange={updateName}
						class="w-full rounded-lg border border-border bg-surface px-3 py-2 outline-none focus:border-primary"
					/>
				</div>
				<div class="text-sm text-on-surface-muted">
					Learning since {new Date(profile.startDate).toLocaleDateString()}
				</div>
			</div>
		</section>

		<!-- Practice Preferences -->
		<section class="mb-6 rounded-xl border border-border bg-surface p-4">
			<h2 class="mb-3 font-semibold">Practice Preferences</h2>
			<div class="space-y-4">
				<div>
					<label class="mb-1 block text-sm font-medium">Daily Goal: {profile.dailyGoal} cards</label>
					<input
						type="range"
						min="5"
						max="50"
						step="5"
						value={profile.dailyGoal}
						oninput={(e) => updateDailyGoal(+(e.target as HTMLInputElement).value)}
						class="w-full accent-primary"
					/>
				</div>
				<div>
					<label class="mb-1 block text-sm font-medium">
						New Cards Per Day: {profile.preferences.newCardsPerDay}
					</label>
					<input
						type="range"
						min="1"
						max="20"
						step="1"
						value={profile.preferences.newCardsPerDay}
						oninput={(e) => updateNewCardsPerDay(+(e.target as HTMLInputElement).value)}
						class="w-full accent-primary"
					/>
				</div>
				<div>
					<label class="mb-1 block text-sm font-medium">
						Session Size: {profile.preferences.sessionSize}
					</label>
					<input
						type="range"
						min="5"
						max="50"
						step="5"
						value={profile.preferences.sessionSize}
						oninput={(e) => updateSessionSize(+(e.target as HTMLInputElement).value)}
						class="w-full accent-primary"
					/>
				</div>
				<div>
					<label class="mb-2 block text-sm font-medium">Card Direction</label>
					<div class="flex gap-2">
						{#each [
							{ value: 'en-to-it' as const, label: 'EN → IT' },
							{ value: 'it-to-en' as const, label: 'IT → EN' },
							{ value: 'mixed' as const, label: 'Mixed' }
						] as opt}
							<button
								onclick={() => updateDirection(opt.value)}
								class="flex-1 rounded-lg border py-2 text-sm font-medium transition-colors
									{profile.preferences.cardDirection === opt.value
									? 'border-primary bg-primary/10 text-primary'
									: 'border-border'}"
							>
								{opt.label}
							</button>
						{/each}
					</div>
				</div>
			</div>
		</section>

		<!-- Appearance -->
		<section class="mb-6 rounded-xl border border-border bg-surface p-4">
			<h2 class="mb-3 font-semibold">Appearance</h2>
			<div class="flex gap-2">
				{#each [
					{ value: 'light' as const, label: '☀️ Light' },
					{ value: 'dark' as const, label: '🌙 Dark' },
					{ value: 'auto' as const, label: '💻 Auto' }
				] as opt}
					<button
						onclick={() => updateTheme(opt.value)}
						class="flex-1 rounded-lg border py-2 text-sm font-medium transition-colors
							{profile.preferences.theme === opt.value
							? 'border-primary bg-primary/10 text-primary'
							: 'border-border'}"
					>
						{opt.label}
					</button>
				{/each}
			</div>
		</section>

		<!-- Content Level -->
		<section class="mb-6 rounded-xl border border-border bg-surface p-4">
			<h2 class="mb-3 font-semibold">Content Level</h2>
			<p class="mb-2 text-sm text-on-surface-muted">
				Current: Level {profile.currentLevel} ({levelInfo.name})
			</p>
			<p class="mb-3 text-xs text-on-surface-muted">
				Override to access content from higher levels. This won't affect your XP.
			</p>
			<div class="flex flex-wrap gap-1.5">
				{#each LEVELS as level}
					<button
						onclick={() => overrideLevel(level.level)}
						class="rounded-lg border px-2.5 py-1 text-xs transition-colors
							{profile.currentLevel === level.level
							? 'border-primary bg-primary/10 text-primary font-medium'
							: profile.currentLevel >= level.level
								? 'border-border'
								: 'border-border text-on-surface-muted'}"
					>
						{level.level}. {level.name}
					</button>
				{/each}
			</div>
		</section>

		<!-- Data Management -->
		<section class="rounded-xl border border-border bg-surface p-4">
			<h2 class="mb-3 font-semibold">Data</h2>
			<div class="space-y-3">
				<button
					onclick={exportData}
					class="w-full rounded-lg border border-border py-2.5 text-sm font-medium transition-colors hover:bg-surface-dim"
				>
					Export All Data
				</button>

				<label class="block w-full cursor-pointer rounded-lg border border-border py-2.5 text-center text-sm font-medium transition-colors hover:bg-surface-dim">
					Import Data
					<input type="file" accept=".json" class="hidden" onchange={importData} />
				</label>

				{#if importStatus}
					<p class="text-sm {importStatus.includes('success') ? 'text-success' : 'text-danger'}">
						{importStatus}
					</p>
				{/if}

				<div class="border-t border-border pt-3">
					{#if showResetConfirm}
						<div class="rounded-lg bg-danger/10 p-3">
							<p class="mb-2 text-sm text-danger">Reset all review progress? Cards will be kept.</p>
							<div class="flex gap-2">
								<button
									onclick={() => (showResetConfirm = false)}
									class="flex-1 rounded-lg border border-border py-2 text-sm"
								>
									Cancel
								</button>
								<button
									onclick={resetProgress}
									class="flex-1 rounded-lg bg-danger py-2 text-sm text-white"
								>
									Reset Progress
								</button>
							</div>
						</div>
					{:else}
						<button
							onclick={() => (showResetConfirm = true)}
							class="w-full rounded-lg border border-danger/30 py-2.5 text-sm font-medium text-danger transition-colors hover:bg-danger/5"
						>
							Reset Progress
						</button>
					{/if}
				</div>

				<div>
					{#if showResetAllConfirm}
						<div class="rounded-lg bg-danger/10 p-3">
							<p class="mb-2 text-sm font-medium text-danger">
								This will delete everything and start over. This cannot be undone!
							</p>
							<div class="flex gap-2">
								<button
									onclick={() => (showResetAllConfirm = false)}
									class="flex-1 rounded-lg border border-border py-2 text-sm"
								>
									Cancel
								</button>
								<button
									onclick={resetEverything}
									class="flex-1 rounded-lg bg-danger py-2 text-sm text-white"
								>
									Delete Everything
								</button>
							</div>
						</div>
					{:else}
						<button
							onclick={() => (showResetAllConfirm = true)}
							class="w-full rounded-lg border border-danger/30 py-2.5 text-sm font-medium text-danger transition-colors hover:bg-danger/5"
						>
							Reset Everything
						</button>
					{/if}
				</div>
			</div>
		</section>
	{/if}
</div>
