import type { CardDefinition } from '$lib/types';

export const prepositionACards: CardDefinition[] = [
	{
		type: 'preposition',
		category: 'prepositions/a',
		level: 2,
		tags: ['preposition', 'a', 'destination', 'direction'],
		front: 'I go to Rome',
		back: 'Vado a Roma',
		context: 'Domani vado a Roma per lavoro. (Tomorrow I go to Rome for work.)',
		notes: '"A" indicates destination or direction with city names',
		prepositionData: { preposition: 'a', usage: 'destination/direction' }
	},
	{
		type: 'preposition',
		category: 'prepositions/a',
		level: 2,
		tags: ['preposition', 'a', 'indirect-object'],
		front: 'I give the book to Marco',
		back: 'Do il libro a Marco',
		context: 'Do il libro a Marco perché gli piace leggere. (I give the book to Marco because he likes to read.)',
		notes: '"A" introduces the indirect object (the recipient)',
		prepositionData: { preposition: 'a', usage: 'indirect object' }
	},
	{
		type: 'preposition',
		category: 'prepositions/a',
		level: 2,
		tags: ['preposition', 'a', 'time'],
		front: 'at noon',
		back: 'a mezzogiorno',
		context: 'Pranziamo a mezzogiorno. (We have lunch at noon.)',
		notes: '"A" is used for specific times of day: a mezzogiorno, a mezzanotte',
		prepositionData: { preposition: 'a', usage: 'time' }
	},
	{
		type: 'preposition',
		category: 'prepositions/a',
		level: 2,
		tags: ['preposition', 'a', 'manner'],
		front: 'on foot',
		back: 'a piedi',
		context: 'Vado a scuola a piedi. (I go to school on foot.)',
		notes: '"A" indicates manner or means in fixed expressions: a piedi, a mano, a voce alta',
		prepositionData: { preposition: 'a', usage: 'manner' }
	},
	{
		type: 'preposition',
		category: 'prepositions/a',
		level: 2,
		tags: ['preposition', 'a', 'location'],
		front: 'at home',
		back: 'a casa',
		context: 'Stasera resto a casa. (Tonight I stay at home.)',
		notes: '"A" indicates location with certain nouns: a casa, a scuola, a letto',
		prepositionData: { preposition: 'a', usage: 'location' }
	},
	{
		type: 'preposition',
		category: 'prepositions/a',
		level: 2,
		tags: ['preposition', 'a', 'articulated', 'al'],
		front: 'I go to the cinema',
		back: 'Vado al cinema',
		context: 'Sabato sera andiamo al cinema. (Saturday evening we go to the cinema.)',
		notes: 'Articulated form: a + il = al',
		prepositionData: { preposition: 'al', usage: 'destination with definite article (a + il)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/a',
		level: 2,
		tags: ['preposition', 'a', 'articulated', 'alla'],
		front: 'at the station',
		back: 'alla stazione',
		context: 'Ti aspetto alla stazione. (I will wait for you at the station.)',
		notes: 'Articulated form: a + la = alla',
		prepositionData: { preposition: 'alla', usage: 'location with definite article (a + la)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/a',
		level: 2,
		tags: ['preposition', 'a', 'articulated', 'ai', 'agli', 'alle'],
		front: 'to the children',
		back: 'ai bambini',
		context: 'Racconto una storia ai bambini. (I tell a story to the children.)',
		notes: 'Articulated forms plural: a + i = ai, a + gli = agli, a + le = alle',
		prepositionData: { preposition: 'ai', usage: 'indirect object plural (a + i)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/a',
		level: 2,
		tags: ['preposition', 'a', 'articulated', 'allo', "all'"],
		front: 'at the stadium / at the hospital',
		back: "allo stadio / all'ospedale",
		context: "Domenica andiamo allo stadio. Poi passo all'ospedale. (Sunday we go to the stadium. Then I stop by the hospital.)",
		notes: "Articulated forms: a + lo = allo (before s+consonant, z), a + l' = all' (before vowel)",
		prepositionData: { preposition: 'allo / all\'', usage: 'location with definite article (a + lo / a + l\')' }
	},
	{
		type: 'preposition',
		category: 'prepositions/a',
		level: 2,
		tags: ['preposition', 'a', 'time', 'age'],
		front: 'at eight o\'clock',
		back: 'alle otto',
		context: 'La lezione comincia alle otto. (The lesson starts at eight o\'clock.)',
		notes: 'Articulated form: a + le = alle; used for clock times (le ore)',
		prepositionData: { preposition: 'alle', usage: 'time with definite article (a + le)' }
	}
];
