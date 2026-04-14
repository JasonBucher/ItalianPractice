import type { CardDefinition } from '$lib/types';

export const prepositionInCards: CardDefinition[] = [
	{
		type: 'preposition',
		category: 'prepositions/in',
		level: 2,
		tags: ['preposition', 'in', 'location', 'country'],
		front: 'in Italy',
		back: 'in Italia',
		context: 'Vivo in Italia da cinque anni. (I have been living in Italy for five years.)',
		notes: '"In" is used with countries, regions, and continents without an article: in Italia, in Europa, in Toscana',
		prepositionData: { preposition: 'in', usage: 'location (countries/regions)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/in',
		level: 2,
		tags: ['preposition', 'in', 'transport'],
		front: 'by car',
		back: 'in macchina',
		context: 'Andiamo in macchina o in treno? (Do we go by car or by train?)',
		notes: '"In" is used with means of transport: in macchina, in treno, in aereo, in bicicletta',
		prepositionData: { preposition: 'in', usage: 'means of transport' }
	},
	{
		type: 'preposition',
		category: 'prepositions/in',
		level: 2,
		tags: ['preposition', 'in', 'time', 'season'],
		front: 'in summer',
		back: 'in estate',
		context: 'In estate andiamo al mare. (In summer we go to the sea.)',
		notes: '"In" is used with seasons and months: in estate, in inverno, in gennaio',
		prepositionData: { preposition: 'in', usage: 'time (seasons/months)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/in',
		level: 2,
		tags: ['preposition', 'in', 'entering'],
		front: 'to enter the house',
		back: 'entrare in casa',
		context: 'Entra in casa, fa freddo fuori! (Come into the house, it\'s cold outside!)',
		notes: '"In" is used with entrare to indicate entering a place',
		prepositionData: { preposition: 'in', usage: 'entering/going into' }
	},
	{
		type: 'preposition',
		category: 'prepositions/in',
		level: 2,
		tags: ['preposition', 'in', 'location', 'place'],
		front: 'in the office / in the kitchen',
		back: 'in ufficio / in cucina',
		context: 'Sono in ufficio fino alle cinque. (I am in the office until five.)',
		notes: '"In" without article is used with certain common places: in ufficio, in cucina, in centro, in chiesa',
		prepositionData: { preposition: 'in', usage: 'location (common places without article)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/in',
		level: 2,
		tags: ['preposition', 'in', 'articulated', 'nel', 'nella'],
		front: 'in the garden / in the room',
		back: 'nel giardino / nella stanza',
		context: 'I bambini giocano nel giardino. (The children play in the garden.)',
		notes: 'Articulated forms: in + il = nel, in + la = nella',
		prepositionData: { preposition: 'nel / nella', usage: 'location with definite article' }
	},
	{
		type: 'preposition',
		category: 'prepositions/in',
		level: 2,
		tags: ['preposition', 'in', 'articulated', 'nello', "nell'"],
		front: 'in the mirror / in the water',
		back: "nello specchio / nell'acqua",
		context: "Mi guardo nello specchio. (I look at myself in the mirror.)",
		notes: "Articulated forms: in + lo = nello (before s+consonant, z), in + l' = nell' (before vowel)",
		prepositionData: { preposition: 'nello / nell\'', usage: 'location with definite article (in + lo / in + l\')' }
	},
	{
		type: 'preposition',
		category: 'prepositions/in',
		level: 2,
		tags: ['preposition', 'in', 'articulated', 'nei', 'negli', 'nelle'],
		front: 'in the shops / in the eyes / in the streets',
		back: 'nei negozi / negli occhi / nelle strade',
		context: 'Ci sono molte persone nei negozi oggi. (There are many people in the shops today.)',
		notes: 'Articulated forms plural: in + i = nei, in + gli = negli, in + le = nelle',
		prepositionData: { preposition: 'nei / negli / nelle', usage: 'location with definite article (plural)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/in',
		level: 2,
		tags: ['preposition', 'in', 'time', 'duration'],
		front: 'in two hours',
		back: 'in due ore',
		context: 'Ho finito il lavoro in due ore. (I finished the work in two hours.)',
		notes: '"In" indicates the time it takes to complete something',
		prepositionData: { preposition: 'in', usage: 'duration (time to complete)' }
	}
];
