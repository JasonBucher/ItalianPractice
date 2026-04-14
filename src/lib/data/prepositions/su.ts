import type { CardDefinition } from '$lib/types';

export const prepositionSuCards: CardDefinition[] = [
	{
		type: 'preposition',
		category: 'prepositions/su',
		level: 3,
		tags: ['preposition', 'su', 'location', 'on'],
		front: 'the book is on the table',
		back: 'il libro è sul tavolo',
		context: 'Il libro è sul tavolo in cucina. (The book is on the table in the kitchen.)',
		notes: 'Articulated form: su + il = sul; "su" means "on" or "upon"',
		prepositionData: { preposition: 'sul', usage: 'location (on/upon) with definite article (su + il)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/su',
		level: 3,
		tags: ['preposition', 'su', 'topic', 'about'],
		front: 'a book about Rome',
		back: 'un libro su Roma',
		context: 'Ho letto un libro su Roma molto interessante. (I read a very interesting book about Rome.)',
		notes: '"Su" means "about" when referring to a topic',
		prepositionData: { preposition: 'su', usage: 'topic/about' }
	},
	{
		type: 'preposition',
		category: 'prepositions/su',
		level: 3,
		tags: ['preposition', 'su', 'approximation'],
		front: 'about thirty years old',
		back: "sui trent'anni",
		context: "È un uomo sui trent'anni. (He is a man of about thirty years old.)",
		notes: '"Su" + articulated form expresses approximation of age, weight, or quantity',
		prepositionData: { preposition: 'sui', usage: 'approximation (su + i)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/su',
		level: 3,
		tags: ['preposition', 'su', 'articulated', 'sulla'],
		front: 'on the chair / on the street',
		back: 'sulla sedia / sulla strada',
		context: 'Il gatto dorme sulla sedia. (The cat sleeps on the chair.)',
		notes: 'Articulated form: su + la = sulla',
		prepositionData: { preposition: 'sulla', usage: 'location with definite article (su + la)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/su',
		level: 3,
		tags: ['preposition', 'su', 'articulated', 'sullo', "sull'"],
		front: "on the screen / on the tree",
		back: "sullo schermo / sull'albero",
		context: "Il gatto è sull'albero. (The cat is on the tree.)",
		notes: "Articulated forms: su + lo = sullo (before s+consonant, z), su + l' = sull' (before vowel)",
		prepositionData: { preposition: 'sullo / sull\'', usage: 'location with definite article (su + lo / su + l\')' }
	},
	{
		type: 'preposition',
		category: 'prepositions/su',
		level: 3,
		tags: ['preposition', 'su', 'articulated', 'sugli', 'sulle'],
		front: 'on the shelves / on the walls',
		back: 'sugli scaffali / sulle pareti',
		context: 'I libri sono sugli scaffali. (The books are on the shelves.)',
		notes: 'Articulated forms plural: su + gli = sugli, su + le = sulle',
		prepositionData: { preposition: 'sugli / sulle', usage: 'location with definite article (plural)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/su',
		level: 3,
		tags: ['preposition', 'su', 'direction', 'upward'],
		front: 'come up! / go up',
		back: 'vieni su! / salire su',
		context: 'Vieni su, siamo al terzo piano! (Come up, we are on the third floor!)',
		notes: '"Su" as an adverb means "up/upward"; common in commands and phrasal verbs',
		prepositionData: { preposition: 'su', usage: 'direction (upward)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/su',
		level: 3,
		tags: ['preposition', 'su', 'internet'],
		front: 'on the internet / online',
		back: 'su internet',
		context: "L'ho trovato su internet. (I found it on the internet.)",
		notes: '"Su" is used for digital platforms: su internet, su Facebook, sul sito',
		prepositionData: { preposition: 'su', usage: 'on (digital platforms)' }
	}
];
