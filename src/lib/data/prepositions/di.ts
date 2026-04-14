import type { CardDefinition } from '$lib/types';

export const prepositionDiCards: CardDefinition[] = [
	{
		type: 'preposition',
		category: 'prepositions/di',
		level: 2,
		tags: ['preposition', 'di', 'possession'],
		front: "Marco's book / the book of Marco",
		back: 'il libro di Marco',
		context: 'Il libro di Marco è sul tavolo. (Marco\'s book is on the table.)',
		notes: '"Di" expresses possession, equivalent to English \'s or "of"',
		prepositionData: { preposition: 'di', usage: 'possession' }
	},
	{
		type: 'preposition',
		category: 'prepositions/di',
		level: 2,
		tags: ['preposition', 'di', 'origin'],
		front: 'I am from Rome',
		back: 'Sono di Roma',
		context: 'Di dove sei? Sono di Roma. (Where are you from? I am from Rome.)',
		notes: '"Di" indicates origin or provenance with essere',
		prepositionData: { preposition: 'di', usage: 'origin' }
	},
	{
		type: 'preposition',
		category: 'prepositions/di',
		level: 2,
		tags: ['preposition', 'di', 'material'],
		front: 'a cotton shirt',
		back: 'una maglietta di cotone',
		context: 'Preferisco le magliette di cotone. (I prefer cotton shirts.)',
		notes: '"Di" indicates the material something is made of',
		prepositionData: { preposition: 'di', usage: 'material' }
	},
	{
		type: 'preposition',
		category: 'prepositions/di',
		level: 2,
		tags: ['preposition', 'di', 'partitive'],
		front: 'a bit of bread',
		back: 'un po\' di pane',
		context: 'Vorrei un po\' di pane, per favore. (I would like a bit of bread, please.)',
		notes: '"Di" is used in partitive expressions: un po\' di, un bicchiere di, un chilo di',
		prepositionData: { preposition: 'di', usage: 'partitive' }
	},
	{
		type: 'preposition',
		category: 'prepositions/di',
		level: 2,
		tags: ['preposition', 'di', 'comparison'],
		front: 'bigger than me',
		back: 'più grande di me',
		context: 'Mio fratello è più grande di me. (My brother is bigger/older than me.)',
		notes: '"Di" is used for comparisons before pronouns and nouns',
		prepositionData: { preposition: 'di', usage: 'comparison' }
	},
	{
		type: 'preposition',
		category: 'prepositions/di',
		level: 2,
		tags: ['preposition', 'di', 'articulated', 'del', 'della'],
		front: 'the color of the sky / the door of the house',
		back: 'il colore del cielo / la porta della casa',
		context: 'Il colore del cielo è bellissimo oggi. (The color of the sky is beautiful today.)',
		notes: 'Articulated forms: di + il = del, di + la = della',
		prepositionData: { preposition: 'del / della', usage: 'possession with definite article' }
	},
	{
		type: 'preposition',
		category: 'prepositions/di',
		level: 2,
		tags: ['preposition', 'di', 'articulated', 'dello', "dell'"],
		front: 'the student\'s backpack / the friend\'s opinion',
		back: "lo zaino dello studente / l'opinione dell'amico",
		context: "Lo zaino dello studente è pesante. (The student's backpack is heavy.)",
		notes: "Articulated forms: di + lo = dello (before s+consonant, z), di + l' = dell' (before vowel)",
		prepositionData: { preposition: 'dello / dell\'', usage: 'possession with definite article (di + lo / di + l\')' }
	},
	{
		type: 'preposition',
		category: 'prepositions/di',
		level: 2,
		tags: ['preposition', 'di', 'articulated', 'dei', 'degli', 'delle'],
		front: 'some books / some friends / some girls',
		back: 'dei libri / degli amici / delle ragazze',
		context: 'Ho comprato dei libri nuovi. (I bought some new books.)',
		notes: 'Articulated forms plural: di + i = dei, di + gli = degli, di + le = delle; also used as partitive articles',
		prepositionData: { preposition: 'dei / degli / delle', usage: 'partitive articles (plural)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/di',
		level: 2,
		tags: ['preposition', 'di', 'specification'],
		front: 'a glass of water',
		back: "un bicchiere d'acqua",
		context: "Mi porti un bicchiere d'acqua, per favore? (Can you bring me a glass of water, please?)",
		notes: '"Di" is elided to "d\'" before a vowel in certain fixed expressions',
		prepositionData: { preposition: 'di (d\')', usage: 'specification/content' }
	},
	{
		type: 'preposition',
		category: 'prepositions/di',
		level: 2,
		tags: ['preposition', 'di', 'topic'],
		front: 'we talk about politics',
		back: 'parliamo di politica',
		context: 'Non mi piace parlare di politica. (I don\'t like to talk about politics.)',
		notes: '"Di" indicates the topic with verbs like parlare, discutere, pensare',
		prepositionData: { preposition: 'di', usage: 'topic/argument' }
	}
];
