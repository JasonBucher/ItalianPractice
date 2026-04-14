import type { CardDefinition } from '$lib/types';

export const prepositionDaCards: CardDefinition[] = [
	{
		type: 'preposition',
		category: 'prepositions/da',
		level: 3,
		tags: ['preposition', 'da', 'origin', 'from'],
		front: 'I come from Rome',
		back: 'Vengo da Roma',
		context: 'Vengo da Roma ma abito a Milano. (I come from Rome but I live in Milan.)',
		notes: '"Da" indicates origin or provenance with verbs of movement like venire, arrivare, partire',
		prepositionData: { preposition: 'da', usage: 'origin/from' }
	},
	{
		type: 'preposition',
		category: 'prepositions/da',
		level: 3,
		tags: ['preposition', 'da', 'place', 'someone'],
		front: "at Mario's place",
		back: 'da Mario',
		context: 'Stasera mangiamo da Mario. (Tonight we eat at Mario\'s place.)',
		notes: '"Da" + person\'s name means "at someone\'s place" or "to someone\'s place"',
		prepositionData: { preposition: 'da', usage: 'at someone\'s place' }
	},
	{
		type: 'preposition',
		category: 'prepositions/da',
		level: 3,
		tags: ['preposition', 'da', 'purpose', 'function'],
		front: 'sunglasses',
		back: 'occhiali da sole',
		context: 'Ho dimenticato gli occhiali da sole. (I forgot my sunglasses.)',
		notes: '"Da" indicates purpose or function: occhiali da sole, scarpe da ginnastica, costume da bagno',
		prepositionData: { preposition: 'da', usage: 'purpose/function' }
	},
	{
		type: 'preposition',
		category: 'prepositions/da',
		level: 3,
		tags: ['preposition', 'da', 'passive', 'agent'],
		front: 'made by hand / made by an artisan',
		back: 'fatto a mano / fatto da un artigiano',
		context: 'Questo formaggio è fatto da un artigiano locale. (This cheese is made by a local artisan.)',
		notes: '"Da" introduces the agent in passive constructions (like English "by")',
		prepositionData: { preposition: 'da', usage: 'agent in passive voice' }
	},
	{
		type: 'preposition',
		category: 'prepositions/da',
		level: 3,
		tags: ['preposition', 'da', 'duration', 'since'],
		front: 'for three years',
		back: 'da tre anni',
		context: 'Studio italiano da tre anni. (I have been studying Italian for three years.)',
		notes: '"Da" expresses duration from a starting point to the present; Italian uses present tense where English uses present perfect',
		prepositionData: { preposition: 'da', usage: 'duration/since' }
	},
	{
		type: 'preposition',
		category: 'prepositions/da',
		level: 3,
		tags: ['preposition', 'da', 'articulated', 'dal', 'dalla'],
		front: 'from the station / from the window',
		back: 'dal treno / dalla finestra',
		context: 'Guardo il paesaggio dalla finestra. (I watch the landscape from the window.)',
		notes: 'Articulated forms: da + il = dal, da + la = dalla',
		prepositionData: { preposition: 'dal / dalla', usage: 'origin with definite article' }
	},
	{
		type: 'preposition',
		category: 'prepositions/da',
		level: 3,
		tags: ['preposition', 'da', 'articulated', 'dallo', "dall'"],
		front: "from the dentist / from the other side",
		back: "dallo psicologo / dall'altra parte",
		context: "Devo andare dallo psicologo. (I have to go to the psychologist's.)",
		notes: "Articulated forms: da + lo = dallo (before s+consonant, z, ps), da + l' = dall' (before vowel)",
		prepositionData: { preposition: 'dallo / dall\'', usage: 'from/at with definite article (da + lo / da + l\')' }
	},
	{
		type: 'preposition',
		category: 'prepositions/da',
		level: 3,
		tags: ['preposition', 'da', 'articulated', 'dai', 'dagli', 'dalle'],
		front: 'from the parents / from the friends / from the girls',
		back: 'dai genitori / dagli amici / dalle ragazze',
		context: 'Torno dai genitori per Natale. (I go back to my parents\' for Christmas.)',
		notes: 'Articulated forms plural: da + i = dai, da + gli = dagli, da + le = dalle',
		prepositionData: { preposition: 'dai / dagli / dalle', usage: 'from/at with definite article (plural)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/da',
		level: 3,
		tags: ['preposition', 'da', 'characteristic', 'description'],
		front: 'something to drink / something to do',
		back: 'qualcosa da bere / qualcosa da fare',
		context: 'Hai qualcosa da bere? (Do you have something to drink?)',
		notes: '"Da" + infinitive indicates something that needs to be done',
		prepositionData: { preposition: 'da', usage: 'obligation/purpose with infinitive' }
	}
];
