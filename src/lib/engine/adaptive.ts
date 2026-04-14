import type { Card, CardProgress, ReviewRecord } from '$lib/types';

export interface CategoryWeakness {
	category: string;
	accuracy: number;
	totalReviews: number;
	trend: 'improving' | 'stable' | 'declining';
}

export interface TroubleCard {
	card: Card;
	progress: CardProgress;
	recentRatings: number[];
}

export interface WeaknessReport {
	weakCategories: CategoryWeakness[];
	troubleCards: TroubleCard[];
	encouragements: string[];
}

function getDaysAgo(days: number): string {
	const d = new Date();
	d.setDate(d.getDate() - days);
	return d.toISOString().split('T')[0];
}

export function analyzeWeaknesses(
	cards: Card[],
	progressMap: Map<string, CardProgress>,
	reviews: ReviewRecord[]
): WeaknessReport {
	const cardMap = new Map(cards.map((c) => [c.id, c]));

	// Group reviews by category
	const categoryStats = new Map<
		string,
		{ total: number; correct: number; recentTotal: number; recentCorrect: number; olderTotal: number; olderCorrect: number }
	>();

	const sevenDaysAgo = getDaysAgo(7);
	const fourteenDaysAgo = getDaysAgo(14);

	for (const review of reviews) {
		const card = cardMap.get(review.cardId);
		if (!card) continue;

		const cat = card.category.split('/').slice(0, 2).join('/');
		if (!categoryStats.has(cat)) {
			categoryStats.set(cat, { total: 0, correct: 0, recentTotal: 0, recentCorrect: 0, olderTotal: 0, olderCorrect: 0 });
		}
		const stats = categoryStats.get(cat)!;
		stats.total++;
		if (review.wasCorrect) stats.correct++;

		const reviewDate = review.reviewedAt.split('T')[0];
		if (reviewDate >= sevenDaysAgo) {
			stats.recentTotal++;
			if (review.wasCorrect) stats.recentCorrect++;
		} else if (reviewDate >= fourteenDaysAgo) {
			stats.olderTotal++;
			if (review.wasCorrect) stats.olderCorrect++;
		}
	}

	// Find weak categories
	const weakCategories: CategoryWeakness[] = [];
	for (const [category, stats] of categoryStats) {
		if (stats.total < 10) continue;
		const accuracy = stats.correct / stats.total;
		if (accuracy >= 0.6) continue;

		let trend: 'improving' | 'stable' | 'declining' = 'stable';
		if (stats.recentTotal >= 5 && stats.olderTotal >= 5) {
			const recentAcc = stats.recentCorrect / stats.recentTotal;
			const olderAcc = stats.olderCorrect / stats.olderTotal;
			if (recentAcc > olderAcc + 0.1) trend = 'improving';
			else if (recentAcc < olderAcc - 0.1) trend = 'declining';
		}

		weakCategories.push({ category, accuracy, totalReviews: stats.total, trend });
	}
	weakCategories.sort((a, b) => a.accuracy - b.accuracy);

	// Find trouble cards
	const troubleCards: TroubleCard[] = [];
	const reviewsByCard = new Map<string, ReviewRecord[]>();
	for (const r of reviews) {
		if (!reviewsByCard.has(r.cardId)) reviewsByCard.set(r.cardId, []);
		reviewsByCard.get(r.cardId)!.push(r);
	}

	for (const [cardId, cardReviews] of reviewsByCard) {
		const card = cardMap.get(cardId);
		const progress = progressMap.get(cardId);
		if (!card || !progress) continue;
		if (progress.totalReviews < 5) continue;

		const accuracy = progress.correctCount / progress.totalReviews;
		const sorted = cardReviews.sort((a, b) => b.reviewedAt.localeCompare(a.reviewedAt));
		const recentRatings = sorted.slice(0, 5).map((r) => r.rating);
		const lastThreeAllWrong =
			recentRatings.length >= 3 && recentRatings.slice(0, 3).every((r) => r < 3);

		if (accuracy < 0.4 || lastThreeAllWrong) {
			troubleCards.push({ card, progress, recentRatings });
		}
	}
	troubleCards.sort(
		(a, b) =>
			a.progress.correctCount / a.progress.totalReviews -
			b.progress.correctCount / b.progress.totalReviews
	);

	// Generate encouragements
	const encouragements: string[] = [];
	if (weakCategories.length > 0) {
		const worst = weakCategories[0];
		const catName = formatCategoryName(worst.category);
		if (worst.trend === 'improving') {
			encouragements.push(`Your ${catName} are improving! Keep practicing.`);
		} else {
			encouragements.push(`${catName} could use some extra practice (${Math.round(worst.accuracy * 100)}% accuracy).`);
		}
	}
	if (troubleCards.length > 0) {
		encouragements.push(
			`You have ${troubleCards.length} card${troubleCards.length > 1 ? 's' : ''} that need extra attention.`
		);
	}

	return { weakCategories, troubleCards, encouragements };
}

function formatCategoryName(category: string): string {
	return category
		.split('/')
		.map((part) =>
			part
				.split('-')
				.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
				.join(' ')
		)
		.join(' > ');
}

export function getWeakCategoryIds(report: WeaknessReport): string[] {
	return report.weakCategories.map((w) => w.category);
}
