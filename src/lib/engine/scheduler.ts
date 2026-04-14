import type { Card, CardProgress, PracticeFilter } from '$lib/types';

function todayString(): string {
	return new Date().toISOString().split('T')[0];
}

function tomorrowString(): string {
	const d = new Date();
	d.setDate(d.getDate() + 2);
	return d.toISOString().split('T')[0];
}

export interface ScheduledCard {
	card: Card;
	progress: CardProgress | null;
	priority: 'overdue' | 'due' | 'new' | 'almost_due';
}

/**
 * Select cards for a practice session based on filters and SM-2 state.
 */
export function selectSessionCards(
	cards: Card[],
	progressMap: Map<string, CardProgress>,
	filter: PracticeFilter,
	newCardsToday: number,
	newCardsPerDay: number
): ScheduledCard[] {
	const today = todayString();
	const soonCutoff = tomorrowString();

	// Apply category/type filters
	let filtered = cards;

	if (filter.categories.length > 0) {
		filtered = filtered.filter((c) =>
			filter.categories.some((cat) => c.category === cat || c.category.startsWith(cat + '/'))
		);
	}

	if (filter.types.length > 0) {
		filtered = filtered.filter((c) => filter.types.includes(c.type));
	}

	if (filter.tags.length > 0) {
		filtered = filtered.filter((c) => filter.tags.some((t) => c.tags.includes(t)));
	}

	// Categorize cards by priority
	const overdue: ScheduledCard[] = [];
	const due: ScheduledCard[] = [];
	const newCards: ScheduledCard[] = [];
	const almostDue: ScheduledCard[] = [];

	for (const card of filtered) {
		const progress = progressMap.get(card.id) ?? null;

		if (!progress || progress.totalReviews === 0) {
			// New card
			if (filter.mode === 'weak') continue;
			newCards.push({ card, progress, priority: 'new' });
		} else if (progress.nextReviewDate < today) {
			if (filter.mode === 'new') continue;
			overdue.push({ card, progress, priority: 'overdue' });
		} else if (progress.nextReviewDate === today) {
			if (filter.mode === 'new') continue;
			due.push({ card, progress, priority: 'due' });
		} else if (progress.nextReviewDate <= soonCutoff) {
			if (filter.mode === 'new') continue;
			almostDue.push({ card, progress, priority: 'almost_due' });
		}
	}

	// Sort within each bucket
	overdue.sort((a, b) => {
		const aDate = a.progress!.nextReviewDate;
		const bDate = b.progress!.nextReviewDate;
		return aDate.localeCompare(bDate); // Most overdue first
	});

	due.sort((a, b) => {
		return (a.progress!.easeFactor ?? 2.5) - (b.progress!.easeFactor ?? 2.5); // Hardest first
	});

	// For weak mode, filter to low-accuracy cards
	if (filter.mode === 'weak') {
		const weakOverdue = overdue.filter(
			(sc) => sc.progress && sc.progress.totalReviews >= 3 && sc.progress.correctCount / sc.progress.totalReviews < 0.6
		);
		const weakDue = due.filter(
			(sc) => sc.progress && sc.progress.totalReviews >= 3 && sc.progress.correctCount / sc.progress.totalReviews < 0.6
		);
		const result = [...weakOverdue, ...weakDue];
		return result.slice(0, filter.maxCards);
	}

	// Limit new cards per day
	const remainingNew = Math.max(0, newCardsPerDay - newCardsToday);
	const allowedNewCards = filter.mode === 'new' ? newCards : newCards.slice(0, remainingNew);

	// Assemble session
	const result: ScheduledCard[] = [...overdue, ...due];

	if (result.length < filter.maxCards) {
		const spotsLeft = filter.maxCards - result.length;
		result.push(...allowedNewCards.slice(0, spotsLeft));
	}

	if (result.length < filter.maxCards) {
		const spotsLeft = filter.maxCards - result.length;
		result.push(...almostDue.slice(0, spotsLeft));
	}

	return result.slice(0, filter.maxCards);
}

/**
 * Count cards that are due for review today.
 */
export function countDueCards(
	cards: Card[],
	progressMap: Map<string, CardProgress>
): number {
	const today = todayString();
	let count = 0;
	for (const card of cards) {
		const progress = progressMap.get(card.id);
		if (progress && progress.nextReviewDate <= today && progress.totalReviews > 0) {
			count++;
		}
	}
	return count;
}

/**
 * Count new (never reviewed) cards available at the user's level.
 */
export function countNewCards(
	cards: Card[],
	progressMap: Map<string, CardProgress>
): number {
	let count = 0;
	for (const card of cards) {
		const progress = progressMap.get(card.id);
		if (!progress || progress.totalReviews === 0) {
			count++;
		}
	}
	return count;
}
