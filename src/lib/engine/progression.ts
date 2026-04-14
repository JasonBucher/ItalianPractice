import type { ContentLevel } from '$lib/types';

export const LEVELS: ContentLevel[] = [
	{
		level: 1,
		name: 'Foundations',
		description: 'Greetings, numbers, colors, essere & avere',
		requiredXP: 0,
		categories: [
			'vocabulary/greetings',
			'vocabulary/numbers',
			'vocabulary/colors',
			'verbs/presente/essere',
			'verbs/presente/avere'
		]
	},
	{
		level: 2,
		name: 'Basics',
		description: 'Family, food & drink, regular -are verbs, basic prepositions',
		requiredXP: 200,
		categories: [
			'vocabulary/family',
			'vocabulary/food-drink',
			'verbs/presente/regular-are',
			'prepositions/a',
			'prepositions/di',
			'prepositions/in'
		]
	},
	{
		level: 3,
		name: 'Elementary',
		description: 'Travel, time & dates, -ere/-ire verbs, more prepositions',
		requiredXP: 600,
		categories: [
			'vocabulary/travel',
			'vocabulary/time-dates',
			'verbs/presente/regular-ere',
			'verbs/presente/regular-ire',
			'prepositions/da',
			'prepositions/con',
			'prepositions/su'
		]
	},
	{
		level: 4,
		name: 'Pre-Intermediate',
		description: 'House & home, body & health, irregular verbs, common phrases',
		requiredXP: 1200,
		categories: [
			'vocabulary/house-home',
			'vocabulary/body-health',
			'verbs/presente/irregular',
			'prepositions/per',
			'prepositions/tra-fra',
			'phrases/common-expressions'
		]
	},
	{
		level: 5,
		name: 'Intermediate',
		description: 'Work & school, passato prossimo (regular), polite forms',
		requiredXP: 2000,
		categories: [
			'vocabulary/work-school',
			'verbs/passato-prossimo/regular',
			'phrases/polite-forms'
		]
	},
	{
		level: 6,
		name: 'Upper-Intermediate',
		description: 'Passato prossimo (irregular), imperfetto, idioms',
		requiredXP: 3200,
		categories: [
			'verbs/passato-prossimo/irregular',
			'verbs/imperfetto',
			'phrases/idioms'
		]
	},
	{
		level: 7,
		name: 'Pre-Advanced',
		description: 'Futuro semplice, expanded vocabulary',
		requiredXP: 5000,
		categories: ['verbs/futuro']
	},
	{
		level: 8,
		name: 'Advanced',
		description: 'Condizionale, complex preposition usage',
		requiredXP: 7500,
		categories: ['verbs/condizionale']
	},
	{
		level: 9,
		name: 'Upper-Advanced',
		description: 'Congiuntivo presente',
		requiredXP: 10000,
		categories: ['verbs/congiuntivo']
	},
	{
		level: 10,
		name: 'Mastery',
		description: 'All remaining advanced content',
		requiredXP: 15000,
		categories: []
	}
];

export function getLevelForXP(xp: number): number {
	let level = 1;
	for (const l of LEVELS) {
		if (xp >= l.requiredXP) {
			level = l.level;
		} else {
			break;
		}
	}
	return level;
}

export function getNextLevelXP(currentLevel: number): number {
	const next = LEVELS.find((l) => l.level === currentLevel + 1);
	return next ? next.requiredXP : LEVELS[LEVELS.length - 1].requiredXP;
}

export function getCurrentLevelInfo(level: number): ContentLevel {
	return LEVELS.find((l) => l.level === level) ?? LEVELS[0];
}

export function getUnlockedCategories(level: number): string[] {
	const categories: string[] = [];
	for (const l of LEVELS) {
		if (l.level <= level) {
			categories.push(...l.categories);
		}
	}
	return categories;
}

export function isCardUnlocked(cardLevel: number, userLevel: number): boolean {
	return cardLevel <= userLevel;
}
