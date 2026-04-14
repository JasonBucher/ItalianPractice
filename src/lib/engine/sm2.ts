import type { CardProgress, MasteryLevel } from '$lib/types';

function addDays(date: Date, days: number): Date {
	const result = new Date(date);
	result.setDate(result.getDate() + days);
	return result;
}

function toDateString(date: Date): string {
	return date.toISOString().split('T')[0];
}

export function deriveMastery(repetitions: number, interval: number): MasteryLevel {
	if (repetitions === 0 && interval <= 1) return 'new';
	if (interval < 7) return 'learning';
	if (interval < 21) return 'reviewing';
	return 'mastered';
}

export function createInitialProgress(cardId: string): CardProgress {
	return {
		cardId,
		easeFactor: 2.5,
		interval: 0,
		repetitions: 0,
		nextReviewDate: toDateString(new Date()),
		totalReviews: 0,
		correctCount: 0,
		incorrectCount: 0,
		lastReviewedAt: null,
		lastRating: null,
		masteryLevel: 'new',
		currentStreak: 0,
		bestStreak: 0
	};
}

/**
 * SM-2 spaced repetition algorithm.
 *
 * Rating scale (user-facing -> SM-2):
 *   Blackout = 0: complete failure, re-queue in session
 *   Wrong = 2: incorrect but recognized answer
 *   Hard = 3: correct with difficulty
 *   Good = 4: correct after hesitation
 *   Easy = 5: perfect recall
 */
export function sm2(progress: CardProgress, rating: number): CardProgress {
	let { easeFactor, interval, repetitions } = progress;
	const isCorrect = rating >= 3;

	if (isCorrect) {
		if (repetitions === 0) {
			interval = 1;
		} else if (repetitions === 1) {
			interval = 6;
		} else {
			interval = Math.round(interval * easeFactor);
		}
		repetitions += 1;
	} else {
		repetitions = 0;
		interval = rating === 0 ? 0 : 1;
	}

	// Update ease factor
	easeFactor = easeFactor + (0.1 - (5 - rating) * (0.08 + (5 - rating) * 0.02));
	easeFactor = Math.max(1.3, easeFactor);

	// Cap interval
	interval = Math.min(interval, 365);

	const now = new Date();
	const nextReviewDate =
		interval === 0 ? toDateString(now) : toDateString(addDays(now, interval));

	const newStreak = isCorrect ? progress.currentStreak + 1 : 0;

	return {
		cardId: progress.cardId,
		easeFactor,
		interval,
		repetitions,
		nextReviewDate,
		totalReviews: progress.totalReviews + 1,
		correctCount: progress.correctCount + (isCorrect ? 1 : 0),
		incorrectCount: progress.incorrectCount + (isCorrect ? 0 : 1),
		lastReviewedAt: now.toISOString(),
		lastRating: rating,
		masteryLevel: deriveMastery(repetitions, interval),
		currentStreak: newStreak,
		bestStreak: Math.max(progress.bestStreak, newStreak)
	};
}

/**
 * Calculate XP earned from a review rating.
 */
export function xpForRating(rating: number): number {
	switch (rating) {
		case 5:
			return 10;
		case 4:
			return 8;
		case 3:
			return 5;
		case 2:
			return 2;
		default:
			return 1;
	}
}
