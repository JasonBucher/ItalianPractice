import type { CardDefinition } from '$lib/types';

export const prepositionConCards: CardDefinition[] = [
	{
		type: 'preposition',
		category: 'prepositions/con',
		level: 3,
		tags: ['preposition', 'con', 'accompaniment'],
		front: 'I go with Maria',
		back: 'Vado con Maria',
		context: 'Vado al cinema con Maria stasera. (I go to the cinema with Maria tonight.)',
		notes: '"Con" indicates accompaniment, equivalent to English "with"',
		prepositionData: { preposition: 'con', usage: 'accompaniment' }
	},
	{
		type: 'preposition',
		category: 'prepositions/con',
		level: 3,
		tags: ['preposition', 'con', 'instrument'],
		front: 'I eat with a fork',
		back: 'Mangio con la forchetta',
		context: 'In Italia si mangia la pasta con la forchetta. (In Italy you eat pasta with a fork.)',
		notes: '"Con" indicates the instrument or tool used to perform an action',
		prepositionData: { preposition: 'con', usage: 'instrument/tool' }
	},
	{
		type: 'preposition',
		category: 'prepositions/con',
		level: 3,
		tags: ['preposition', 'con', 'manner'],
		front: 'with patience',
		back: 'con pazienza',
		context: 'Devi aspettare con pazienza. (You must wait with patience.)',
		notes: '"Con" + noun expresses manner: con calma, con attenzione, con gentilezza',
		prepositionData: { preposition: 'con', usage: 'manner' }
	},
	{
		type: 'preposition',
		category: 'prepositions/con',
		level: 3,
		tags: ['preposition', 'con', 'means', 'transport'],
		front: 'by train',
		back: 'con il treno',
		context: 'Preferisco viaggiare con il treno. (I prefer to travel by train.)',
		notes: '"Con" + article can indicate means of transport as an alternative to "in": con il treno / in treno',
		prepositionData: { preposition: 'con', usage: 'means of transport' }
	},
	{
		type: 'preposition',
		category: 'prepositions/con',
		level: 3,
		tags: ['preposition', 'con', 'weather'],
		front: 'in the rain / in the cold',
		back: 'con la pioggia / con il freddo',
		context: 'Non esco con la pioggia. (I don\'t go out in the rain.)',
		notes: '"Con" is used to describe weather conditions during an action',
		prepositionData: { preposition: 'con', usage: 'weather conditions' }
	},
	{
		type: 'preposition',
		category: 'prepositions/con',
		level: 3,
		tags: ['preposition', 'con', 'characteristic'],
		front: 'the girl with blue eyes',
		back: 'la ragazza con gli occhi azzurri',
		context: 'Conosci la ragazza con gli occhi azzurri? (Do you know the girl with blue eyes?)',
		notes: '"Con" describes a characteristic or physical feature',
		prepositionData: { preposition: 'con', usage: 'characteristic/description' }
	},
	{
		type: 'preposition',
		category: 'prepositions/con',
		level: 3,
		tags: ['preposition', 'con', 'concession'],
		front: 'despite all this work',
		back: 'con tutto questo lavoro',
		context: 'Con tutto questo lavoro, non ho tempo per uscire. (With all this work, I don\'t have time to go out.)',
		notes: '"Con" can express a concessive meaning, similar to "despite" or "with all"',
		prepositionData: { preposition: 'con', usage: 'concession/despite' }
	},
	{
		type: 'preposition',
		category: 'prepositions/con',
		level: 3,
		tags: ['preposition', 'con', 'ingredient'],
		front: 'pasta with tomato sauce',
		back: 'pasta con il sugo di pomodoro',
		context: 'Vorrei la pasta con il sugo di pomodoro. (I would like pasta with tomato sauce.)',
		notes: '"Con" indicates ingredients or additions in food',
		prepositionData: { preposition: 'con', usage: 'ingredient/addition' }
	}
];
