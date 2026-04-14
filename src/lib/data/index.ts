import type { Card, CardDefinition, VerbDefinition, Person } from '$lib/types';

// Vocabulary
import { greetingsCards } from './vocabulary/greetings';
import { numbersCards } from './vocabulary/numbers';
import { colorsCards } from './vocabulary/colors';
import { familyCards } from './vocabulary/family';
import { foodDrinkCards } from './vocabulary/food-drink';
import { travelCards } from './vocabulary/travel';
import { timeDatesCards } from './vocabulary/time-dates';
import { bodyHealthCards } from './vocabulary/body-health';
import { houseHomeCards } from './vocabulary/house-home';
import { workSchoolCards } from './vocabulary/work-school';

// Verbs
import { presenteVerbs } from './verbs/presente';
import { passatoProssimoVerbs } from './verbs/passato-prossimo';
import { imperfettoVerbs } from './verbs/imperfetto';
import { futuroVerbs } from './verbs/futuro';
import { condizionaleVerbs } from './verbs/condizionale';
import { congiuntivoVerbs } from './verbs/congiuntivo';

// Prepositions
import { prepositionACards } from './prepositions/a';
import { prepositionDiCards } from './prepositions/di';
import { prepositionInCards } from './prepositions/in';
import { prepositionDaCards } from './prepositions/da';
import { prepositionConCards } from './prepositions/con';
import { prepositionSuCards } from './prepositions/su';
import { prepositionPerCards } from './prepositions/per';
import { prepositionTraFraCards } from './prepositions/tra-fra';

// Phrases
import { commonExpressionsCards } from './phrases/common-expressions';
import { politeFormsCards } from './phrases/polite-forms';
import { idiomsCards } from './phrases/idioms';

const PERSON_LABELS: Record<Person, string> = {
	io: 'io (I)',
	tu: 'tu (you)',
	lui_lei: 'lui/lei (he/she)',
	noi: 'noi (we)',
	voi: 'voi (you all)',
	loro: 'loro (they)'
};

const PERSONS: Person[] = ['io', 'tu', 'lui_lei', 'noi', 'voi', 'loro'];

let cardCounter = 0;

function generateId(prefix: string): string {
	cardCounter++;
	return `${prefix}_${cardCounter.toString().padStart(4, '0')}`;
}

function cardFromDefinition(def: CardDefinition, idPrefix: string): Card {
	return {
		id: generateId(idPrefix),
		type: def.type,
		category: def.category,
		tags: def.tags,
		level: def.level,
		front: def.front,
		back: def.back,
		context: def.context,
		notes: def.notes,
		source: 'builtin',
		createdAt: '2024-01-01T00:00:00.000Z',
		prepositionData: def.prepositionData
	};
}

function cardsFromVerbDefinition(verb: VerbDefinition): Card[] {
	return PERSONS.map((person) => ({
		id: generateId('vrb'),
		type: 'verb_conjugation' as const,
		category: verb.category,
		tags: verb.tags,
		level: verb.level,
		front: `${verb.infinitive} (${verb.english}) - ${PERSON_LABELS[person]} [${verb.tense.replace(/_/g, ' ')}]`,
		back: verb.conjugations[person],
		context: verb.contexts?.[person],
		notes: verb.auxiliary ? `Uses "${verb.auxiliary}" as auxiliary` : undefined,
		source: 'builtin' as const,
		createdAt: '2024-01-01T00:00:00.000Z',
		verbData: {
			infinitive: verb.infinitive,
			tense: verb.tense,
			person,
			auxiliary: verb.auxiliary
		}
	}));
}

// All card definitions (non-verb)
const allCardDefinitions: CardDefinition[] = [
	...greetingsCards,
	...numbersCards,
	...colorsCards,
	...familyCards,
	...foodDrinkCards,
	...travelCards,
	...timeDatesCards,
	...bodyHealthCards,
	...houseHomeCards,
	...workSchoolCards,
	...prepositionACards,
	...prepositionDiCards,
	...prepositionInCards,
	...prepositionDaCards,
	...prepositionConCards,
	...prepositionSuCards,
	...prepositionPerCards,
	...prepositionTraFraCards,
	...commonExpressionsCards,
	...politeFormsCards,
	...idiomsCards
];

// All verb definitions
const allVerbDefinitions: VerbDefinition[] = [
	...presenteVerbs,
	...passatoProssimoVerbs,
	...imperfettoVerbs,
	...futuroVerbs,
	...condizionaleVerbs,
	...congiuntivoVerbs
];

export function getAllBuiltinCards(): Card[] {
	cardCounter = 0;
	const cards: Card[] = [];

	for (const def of allCardDefinitions) {
		cards.push(cardFromDefinition(def, def.type.slice(0, 3)));
	}

	for (const verb of allVerbDefinitions) {
		cards.push(...cardsFromVerbDefinition(verb));
	}

	return cards;
}

export function getBuiltinCardCount(): number {
	return allCardDefinitions.length + allVerbDefinitions.length * 6;
}

export interface CategoryTree {
	id: string;
	label: string;
	children: CategoryTree[];
	cardCount: number;
	level: number;
}

export function getCategoryTree(): CategoryTree[] {
	const cards = getAllBuiltinCards();
	const catCounts = new Map<string, { count: number; minLevel: number }>();

	for (const card of cards) {
		const existing = catCounts.get(card.category);
		if (existing) {
			existing.count++;
			existing.minLevel = Math.min(existing.minLevel, card.level);
		} else {
			catCounts.set(card.category, { count: 1, minLevel: card.level });
		}
	}

	const roots: CategoryTree[] = [];
	const nodeMap = new Map<string, CategoryTree>();

	for (const [cat, info] of catCounts) {
		const parts = cat.split('/');
		let currentPath = '';

		for (let i = 0; i < parts.length; i++) {
			const parentPath = currentPath;
			currentPath = currentPath ? `${currentPath}/${parts[i]}` : parts[i];

			if (!nodeMap.has(currentPath)) {
				const node: CategoryTree = {
					id: currentPath,
					label: parts[i]
						.split('-')
						.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
						.join(' '),
					children: [],
					cardCount: 0,
					level: info.minLevel
				};
				nodeMap.set(currentPath, node);

				if (parentPath && nodeMap.has(parentPath)) {
					nodeMap.get(parentPath)!.children.push(node);
				} else if (i === 0) {
					const existingRoot = roots.find((r) => r.id === currentPath);
					if (!existingRoot) {
						roots.push(node);
					}
				}
			}
		}

		// Add count to the leaf node
		const leaf = nodeMap.get(cat);
		if (leaf) {
			leaf.cardCount = info.count;
		}
	}

	// Propagate counts up
	function sumCounts(node: CategoryTree): number {
		if (node.children.length === 0) return node.cardCount;
		let total = node.cardCount;
		for (const child of node.children) {
			total += sumCounts(child);
		}
		node.cardCount = total;
		return total;
	}

	for (const root of roots) {
		sumCounts(root);
	}

	return roots;
}
