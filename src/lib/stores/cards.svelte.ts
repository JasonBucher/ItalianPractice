import type { Card, CardProgress } from '$lib/types';
import {
	getAllCards,
	getAllProgress,
	putCards,
	putCard,
	deleteCard as dbDeleteCard,
	putProgress,
	putProgressBatch
} from '$lib/db';
import { createInitialProgress } from '$lib/engine/sm2';

class CardStore {
	cards = $state<Card[]>([]);
	progressMap = $state<Map<string, CardProgress>>(new Map());
	loaded = $state(false);

	async load() {
		const [cards, progress] = await Promise.all([getAllCards(), getAllProgress()]);
		this.cards = cards;
		this.progressMap = new Map(progress.map((p) => [p.cardId, p]));
		this.loaded = true;
	}

	async seedCards(cards: Card[]) {
		await putCards(cards);
		// Create initial progress for each card
		const progressItems = cards.map((c) => createInitialProgress(c.id));
		await putProgressBatch(progressItems);
		this.cards = [...this.cards, ...cards];
		for (const p of progressItems) {
			this.progressMap.set(p.cardId, p);
		}
		this.progressMap = new Map(this.progressMap);
	}

	async addCustomCard(card: Card) {
		await putCard(card);
		const progress = createInitialProgress(card.id);
		await putProgress(progress);
		this.cards = [...this.cards, card];
		this.progressMap.set(card.id, progress);
		this.progressMap = new Map(this.progressMap);
	}

	async updateCard(card: Card) {
		await putCard(card);
		this.cards = this.cards.map((c) => (c.id === card.id ? card : c));
	}

	async deleteCard(id: string) {
		await dbDeleteCard(id);
		this.cards = this.cards.filter((c) => c.id !== id);
		this.progressMap.delete(id);
		this.progressMap = new Map(this.progressMap);
	}

	async updateProgress(progress: CardProgress) {
		await putProgress(progress);
		this.progressMap.set(progress.cardId, progress);
		this.progressMap = new Map(this.progressMap);
	}

	getCardsForLevel(level: number): Card[] {
		return this.cards.filter((c) => c.level <= level);
	}

	getCategories(): string[] {
		const cats = new Set<string>();
		for (const card of this.cards) {
			cats.add(card.category);
		}
		return [...cats].sort();
	}

	getMasteryStats() {
		let newCount = 0;
		let learning = 0;
		let reviewing = 0;
		let mastered = 0;

		for (const progress of this.progressMap.values()) {
			switch (progress.masteryLevel) {
				case 'new':
					newCount++;
					break;
				case 'learning':
					learning++;
					break;
				case 'reviewing':
					reviewing++;
					break;
				case 'mastered':
					mastered++;
					break;
			}
		}

		return { new: newCount, learning, reviewing, mastered };
	}
}

export const cardStore = new CardStore();
