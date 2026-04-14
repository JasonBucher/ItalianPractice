import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { Card, CardProgress, ReviewRecord } from '$lib/types';

interface ItalianPracticeDB extends DBSchema {
	cards: {
		key: string;
		value: Card;
		indexes: {
			'by-category': string;
			'by-type': string;
			'by-level': number;
			'by-source': string;
		};
	};
	cardProgress: {
		key: string;
		value: CardProgress;
		indexes: {
			'by-nextReviewDate': string;
			'by-masteryLevel': string;
		};
	};
	reviewRecords: {
		key: string;
		value: ReviewRecord;
		indexes: {
			'by-cardId': string;
			'by-reviewedAt': string;
			'by-sessionId': string;
		};
	};
}

let dbInstance: IDBPDatabase<ItalianPracticeDB> | null = null;

export async function getDB(): Promise<IDBPDatabase<ItalianPracticeDB>> {
	if (dbInstance) return dbInstance;

	dbInstance = await openDB<ItalianPracticeDB>('italian-practice', 1, {
		upgrade(db) {
			const cardStore = db.createObjectStore('cards', { keyPath: 'id' });
			cardStore.createIndex('by-category', 'category');
			cardStore.createIndex('by-type', 'type');
			cardStore.createIndex('by-level', 'level');
			cardStore.createIndex('by-source', 'source');

			const progressStore = db.createObjectStore('cardProgress', { keyPath: 'cardId' });
			progressStore.createIndex('by-nextReviewDate', 'nextReviewDate');
			progressStore.createIndex('by-masteryLevel', 'masteryLevel');

			const reviewStore = db.createObjectStore('reviewRecords', { keyPath: 'id' });
			reviewStore.createIndex('by-cardId', 'cardId');
			reviewStore.createIndex('by-reviewedAt', 'reviewedAt');
			reviewStore.createIndex('by-sessionId', 'sessionId');
		}
	});

	return dbInstance;
}

// Card operations
export async function getAllCards(): Promise<Card[]> {
	const db = await getDB();
	return db.getAll('cards');
}

export async function getCardsByCategory(category: string): Promise<Card[]> {
	const db = await getDB();
	return db.getAllFromIndex('cards', 'by-category', category);
}

export async function getCardsByLevel(maxLevel: number): Promise<Card[]> {
	const db = await getDB();
	const all = await db.getAll('cards');
	return all.filter((c) => c.level <= maxLevel);
}

export async function getCard(id: string): Promise<Card | undefined> {
	const db = await getDB();
	return db.get('cards', id);
}

export async function putCard(card: Card): Promise<void> {
	const db = await getDB();
	await db.put('cards', card);
}

export async function putCards(cards: Card[]): Promise<void> {
	const db = await getDB();
	const tx = db.transaction('cards', 'readwrite');
	for (const card of cards) {
		tx.store.put(card);
	}
	await tx.done;
}

export async function deleteCard(id: string): Promise<void> {
	const db = await getDB();
	await db.delete('cards', id);
}

// CardProgress operations
export async function getAllProgress(): Promise<CardProgress[]> {
	const db = await getDB();
	return db.getAll('cardProgress');
}

export async function getProgress(cardId: string): Promise<CardProgress | undefined> {
	const db = await getDB();
	return db.get('cardProgress', cardId);
}

export async function putProgress(progress: CardProgress): Promise<void> {
	const db = await getDB();
	await db.put('cardProgress', progress);
}

export async function putProgressBatch(items: CardProgress[]): Promise<void> {
	const db = await getDB();
	const tx = db.transaction('cardProgress', 'readwrite');
	for (const item of items) {
		tx.store.put(item);
	}
	await tx.done;
}

// ReviewRecord operations
export async function addReviewRecord(record: ReviewRecord): Promise<void> {
	const db = await getDB();
	await db.put('reviewRecords', record);
}

export async function getReviewRecords(): Promise<ReviewRecord[]> {
	const db = await getDB();
	return db.getAll('reviewRecords');
}

export async function getReviewRecordsByCard(cardId: string): Promise<ReviewRecord[]> {
	const db = await getDB();
	return db.getAllFromIndex('reviewRecords', 'by-cardId', cardId);
}

export async function getReviewRecordsBySession(sessionId: string): Promise<ReviewRecord[]> {
	const db = await getDB();
	return db.getAllFromIndex('reviewRecords', 'by-sessionId', sessionId);
}

// Utility: count cards
export async function getCardCount(): Promise<number> {
	const db = await getDB();
	return db.count('cards');
}

// Utility: clear all data
export async function clearAllData(): Promise<void> {
	const db = await getDB();
	const tx1 = db.transaction('cards', 'readwrite');
	await tx1.store.clear();
	await tx1.done;
	const tx2 = db.transaction('cardProgress', 'readwrite');
	await tx2.store.clear();
	await tx2.done;
	const tx3 = db.transaction('reviewRecords', 'readwrite');
	await tx3.store.clear();
	await tx3.done;
}
