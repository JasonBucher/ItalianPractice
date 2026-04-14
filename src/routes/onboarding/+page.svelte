<script lang="ts">
	import { base } from '$app/paths';
	import { goto } from '$app/navigation';
	import { userStore } from '$lib/stores/user.svelte';
	import { cardStore } from '$lib/stores/cards.svelte';
	import { getAllBuiltinCards } from '$lib/data';

	let step = $state(1);
	let name = $state('');
	let startDate = $state(new Date().toISOString().split('T')[0]);
	let dailyGoal = $state(20);
	let loading = $state(false);

	async function finish() {
		if (!name.trim()) return;
		loading = true;
		userStore.createProfile(name.trim(), startDate, dailyGoal);

		// Seed built-in cards
		const existingCount = cardStore.cards.length;
		if (existingCount === 0) {
			const cards = getAllBuiltinCards();
			await cardStore.seedCards(cards);
		}

		goto(`${base}/`);
	}
</script>

<div class="flex min-h-dvh items-center justify-center bg-surface p-4">
	<div class="w-full max-w-md">
		<div class="mb-8 text-center">
			<div class="mb-3 text-5xl">🇮🇹</div>
			<h1 class="text-2xl font-bold">Italian Practice</h1>
			<p class="mt-1 text-on-surface-muted">Let's set up your learning journey</p>
		</div>

		<!-- Progress dots -->
		<div class="mb-8 flex justify-center gap-2">
			{#each [1, 2, 3] as s}
				<div
					class="h-2 w-2 rounded-full transition-colors {s <= step
						? 'bg-primary'
						: 'bg-border'}"
				></div>
			{/each}
		</div>

		{#if step === 1}
			<div class="space-y-4">
				<h2 class="text-lg font-semibold">What's your name?</h2>
				<input
					type="text"
					bind:value={name}
					placeholder="Enter your name"
					class="w-full rounded-xl border border-border bg-surface px-4 py-3 text-lg outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
					autofocus
					onkeydown={(e) => {
						if (e.key === 'Enter' && name.trim()) step = 2;
					}}
				/>
				<button
					onclick={() => (step = 2)}
					disabled={!name.trim()}
					class="w-full rounded-xl bg-primary px-4 py-3 text-lg font-medium text-white transition-colors hover:bg-primary-dark disabled:opacity-50"
				>
					Continue
				</button>
			</div>
		{:else if step === 2}
			<div class="space-y-4">
				<h2 class="text-lg font-semibold">When did you start learning Italian?</h2>
				<p class="text-sm text-on-surface-muted">
					This helps us track your overall journey. Pick today if you're just starting!
				</p>
				<input
					type="date"
					bind:value={startDate}
					class="w-full rounded-xl border border-border bg-surface px-4 py-3 text-lg outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
				/>
				<div class="flex gap-3">
					<button
						onclick={() => (step = 1)}
						class="flex-1 rounded-xl border border-border px-4 py-3 font-medium transition-colors hover:bg-surface-dim"
					>
						Back
					</button>
					<button
						onclick={() => (step = 3)}
						class="flex-1 rounded-xl bg-primary px-4 py-3 font-medium text-white transition-colors hover:bg-primary-dark"
					>
						Continue
					</button>
				</div>
			</div>
		{:else}
			<div class="space-y-4">
				<h2 class="text-lg font-semibold">Daily practice goal?</h2>
				<p class="text-sm text-on-surface-muted">
					How many cards would you like to review each day?
				</p>
				<div class="flex justify-center gap-3">
					{#each [10, 20, 30, 50] as goal}
						<button
							onclick={() => (dailyGoal = goal)}
							class="flex h-16 w-16 items-center justify-center rounded-xl border-2 text-lg font-semibold transition-colors
								{dailyGoal === goal
								? 'border-primary bg-primary/10 text-primary'
								: 'border-border hover:border-primary/50'}"
						>
							{goal}
						</button>
					{/each}
				</div>
				<div class="flex gap-3">
					<button
						onclick={() => (step = 2)}
						class="flex-1 rounded-xl border border-border px-4 py-3 font-medium transition-colors hover:bg-surface-dim"
					>
						Back
					</button>
					<button
						onclick={finish}
						disabled={loading}
						class="flex-1 rounded-xl bg-primary px-4 py-3 font-medium text-white transition-colors hover:bg-primary-dark disabled:opacity-50"
					>
						{loading ? 'Setting up...' : "Let's go!"}
					</button>
				</div>
			</div>
		{/if}
	</div>
</div>
