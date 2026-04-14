import type { CardDefinition } from '$lib/types';

export const prepositionPerCards: CardDefinition[] = [
	{
		type: 'preposition',
		category: 'prepositions/per',
		level: 4,
		tags: ['preposition', 'per', 'purpose'],
		front: "I study for the exam",
		back: "Studio per l'esame",
		context: "Devo studiare molto per l'esame di domani. (I have to study a lot for tomorrow's exam.)",
		notes: '"Per" indicates purpose or goal, equivalent to English "for"',
		prepositionData: { preposition: 'per', usage: 'purpose/goal' }
	},
	{
		type: 'preposition',
		category: 'prepositions/per',
		level: 4,
		tags: ['preposition', 'per', 'through', 'movement'],
		front: 'to pass through the center',
		back: 'passare per il centro',
		context: 'Per andare a casa passo per il centro. (To go home I pass through the center.)',
		notes: '"Per" indicates movement through a place',
		prepositionData: { preposition: 'per', usage: 'through/via' }
	},
	{
		type: 'preposition',
		category: 'prepositions/per',
		level: 4,
		tags: ['preposition', 'per', 'duration'],
		front: 'for two hours',
		back: 'per due ore',
		context: 'Ho studiato per due ore. (I studied for two hours.)',
		notes: '"Per" indicates duration of time; sometimes omitted in informal speech',
		prepositionData: { preposition: 'per', usage: 'duration' }
	},
	{
		type: 'preposition',
		category: 'prepositions/per',
		level: 4,
		tags: ['preposition', 'per', 'reason', 'cause'],
		front: 'for this reason',
		back: 'per questo motivo',
		context: 'Per questo motivo ho deciso di restare. (For this reason I decided to stay.)',
		notes: '"Per" indicates reason or cause: per questo, per colpa di, per fortuna',
		prepositionData: { preposition: 'per', usage: 'reason/cause' }
	},
	{
		type: 'preposition',
		category: 'prepositions/per',
		level: 4,
		tags: ['preposition', 'per', 'infinitive', 'in-order-to'],
		front: 'in order to understand',
		back: 'per capire',
		context: 'Leggo il giornale per capire le notizie. (I read the newspaper in order to understand the news.)',
		notes: '"Per" + infinitive means "in order to"; very common construction',
		prepositionData: { preposition: 'per', usage: 'in order to (+ infinitive)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/per',
		level: 4,
		tags: ['preposition', 'per', 'destination'],
		front: 'the train for Naples',
		back: 'il treno per Napoli',
		context: 'Il treno per Napoli parte alle dieci. (The train for Naples leaves at ten.)',
		notes: '"Per" indicates destination with means of transport: il volo per Londra, il treno per Milano',
		prepositionData: { preposition: 'per', usage: 'destination (transport)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/per',
		level: 4,
		tags: ['preposition', 'per', 'recipient', 'for-someone'],
		front: 'a gift for you',
		back: 'un regalo per te',
		context: 'Ho un regalo per te. (I have a gift for you.)',
		notes: '"Per" indicates the recipient or beneficiary of an action',
		prepositionData: { preposition: 'per', usage: 'recipient/beneficiary' }
	},
	{
		type: 'preposition',
		category: 'prepositions/per',
		level: 4,
		tags: ['preposition', 'per', 'opinion'],
		front: 'in my opinion',
		back: 'per me',
		context: 'Per me, questo ristorante è il migliore. (In my opinion, this restaurant is the best.)',
		notes: '"Per" + pronoun expresses opinion: per me, per lui, per noi',
		prepositionData: { preposition: 'per', usage: 'opinion/point of view' }
	},
	{
		type: 'preposition',
		category: 'prepositions/per',
		level: 4,
		tags: ['preposition', 'per', 'deadline'],
		front: 'by Monday / for Monday',
		back: 'per lunedì',
		context: 'Devo finire il progetto per lunedì. (I have to finish the project by Monday.)',
		notes: '"Per" indicates a deadline or target date',
		prepositionData: { preposition: 'per', usage: 'deadline/by (a date)' }
	}
];
