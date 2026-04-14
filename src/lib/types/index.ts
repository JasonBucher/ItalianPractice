export type CardType = 'vocabulary' | 'verb_conjugation' | 'preposition' | 'phrase';

export type VerbTense =
	| 'presente'
	| 'passato_prossimo'
	| 'imperfetto'
	| 'futuro'
	| 'condizionale'
	| 'congiuntivo_presente';

export type Person = 'io' | 'tu' | 'lui_lei' | 'noi' | 'voi' | 'loro';

export type MasteryLevel = 'new' | 'learning' | 'reviewing' | 'mastered';

export interface Card {
	id: string;
	type: CardType;
	category: string;
	tags: string[];
	level: number;
	front: string;
	back: string;
	context?: string;
	notes?: string;
	source: 'builtin' | 'custom';
	createdAt: string;
	verbData?: {
		infinitive: string;
		tense: VerbTense;
		person: Person;
		auxiliary?: 'avere' | 'essere';
	};
	prepositionData?: {
		preposition: string;
		usage: string;
	};
}

export interface CardProgress {
	cardId: string;
	easeFactor: number;
	interval: number;
	repetitions: number;
	nextReviewDate: string;
	totalReviews: number;
	correctCount: number;
	incorrectCount: number;
	lastReviewedAt: string | null;
	lastRating: number | null;
	masteryLevel: MasteryLevel;
	currentStreak: number;
	bestStreak: number;
}

export interface ReviewRecord {
	id: string;
	cardId: string;
	reviewedAt: string;
	rating: number;
	responseTimeMs: number;
	wasCorrect: boolean;
	sessionId: string;
}

export interface PracticeSession {
	id: string;
	startedAt: string;
	endedAt: string | null;
	filters: PracticeFilter;
	totalCards: number;
	correctCount: number;
	incorrectCount: number;
}

export type PracticeMode = 'smart' | 'weak' | 'new' | 'custom';

export interface PracticeFilter {
	categories: string[];
	types: CardType[];
	tags: string[];
	mode: PracticeMode;
	maxCards: number;
	direction: 'it-to-en' | 'en-to-it' | 'mixed';
}

export interface UserProfile {
	name: string;
	startDate: string;
	dailyGoal: number;
	currentLevel: number;
	totalXP: number;
	preferences: UserPreferences;
}

export interface UserPreferences {
	theme: 'light' | 'dark' | 'auto';
	cardDirection: 'it-to-en' | 'en-to-it' | 'mixed';
	sessionSize: number;
	newCardsPerDay: number;
}

export interface DailyStats {
	date: string;
	cardsReviewed: number;
	correctCount: number;
	timeSpentSeconds: number;
	newCardsIntroduced: number;
	goalMet: boolean;
}

export interface ContentLevel {
	level: number;
	name: string;
	description: string;
	requiredXP: number;
	categories: string[];
}

export interface CategoryInfo {
	id: string;
	name: string;
	parentId: string | null;
	cardCount: number;
	level: number;
}

export interface CardDefinition {
	type: CardType;
	category: string;
	level: number;
	tags: string[];
	front: string;
	back: string;
	context?: string;
	notes?: string;
	verbData?: Card['verbData'];
	prepositionData?: Card['prepositionData'];
}

export interface VerbDefinition {
	infinitive: string;
	english: string;
	tense: VerbTense;
	category: string;
	level: number;
	tags: string[];
	auxiliary?: 'avere' | 'essere';
	conjugations: Record<Person, string>;
	contexts?: Partial<Record<Person, string>>;
}
