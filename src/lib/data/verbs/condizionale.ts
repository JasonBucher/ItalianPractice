import type { VerbDefinition } from '$lib/types';

export const condizionaleVerbs: VerbDefinition[] = [
	{
		infinitive: 'essere',
		english: 'to be',
		tense: 'condizionale',
		category: 'verbs/condizionale',
		level: 8,
		tags: ['irregular', 'essential', 'auxiliary'],
		conjugations: {
			io: 'sarei',
			tu: 'saresti',
			lui_lei: 'sarebbe',
			noi: 'saremmo',
			voi: 'sareste',
			loro: 'sarebbero'
		},
		contexts: {
			io: 'Sarei felice di aiutarti. (I would be happy to help you.)',
			lui_lei: 'Sarebbe una buona idea. (It would be a good idea.)',
			noi: 'Saremmo contenti di venire. (We would be happy to come.)'
		}
	},
	{
		infinitive: 'avere',
		english: 'to have',
		tense: 'condizionale',
		category: 'verbs/condizionale',
		level: 8,
		tags: ['irregular', 'essential', 'auxiliary'],
		conjugations: {
			io: 'avrei',
			tu: 'avresti',
			lui_lei: 'avrebbe',
			noi: 'avremmo',
			voi: 'avreste',
			loro: 'avrebbero'
		},
		contexts: {
			io: 'Avrei bisogno di un favore. (I would need a favor.)',
			tu: 'Avresti tempo per un caffè? (Would you have time for a coffee?)'
		}
	},
	{
		infinitive: 'parlare',
		english: 'to speak',
		tense: 'condizionale',
		category: 'verbs/condizionale',
		level: 8,
		tags: ['regular', '-are', 'communication'],
		conjugations: {
			io: 'parlerei',
			tu: 'parleresti',
			lui_lei: 'parlerebbe',
			noi: 'parleremmo',
			voi: 'parlereste',
			loro: 'parlerebbero'
		},
		contexts: {
			io: 'Parlerei volentieri con lui. (I would gladly speak with him.)',
			noi: 'Parleremmo italiano tutto il giorno. (We would speak Italian all day.)'
		}
	},
	{
		infinitive: 'volere',
		english: 'to want',
		tense: 'condizionale',
		category: 'verbs/condizionale',
		level: 8,
		tags: ['irregular', 'modal', 'polite-requests'],
		conjugations: {
			io: 'vorrei',
			tu: 'vorresti',
			lui_lei: 'vorrebbe',
			noi: 'vorremmo',
			voi: 'vorreste',
			loro: 'vorrebbero'
		},
		contexts: {
			io: 'Vorrei un caffè, per favore. (I would like a coffee, please.)',
			tu: 'Cosa vorresti fare? (What would you like to do?)',
			noi: 'Vorremmo prenotare un tavolo. (We would like to book a table.)'
		}
	},
	{
		infinitive: 'potere',
		english: 'can/to be able',
		tense: 'condizionale',
		category: 'verbs/condizionale',
		level: 8,
		tags: ['irregular', 'modal', 'polite-requests'],
		conjugations: {
			io: 'potrei',
			tu: 'potresti',
			lui_lei: 'potrebbe',
			noi: 'potremmo',
			voi: 'potreste',
			loro: 'potrebbero'
		},
		contexts: {
			io: 'Potrei avere il conto? (Could I have the bill?)',
			tu: 'Potresti aiutarmi? (Could you help me?)',
			lui_lei: 'Potrebbe piovere domani. (It could rain tomorrow.)'
		}
	},
	{
		infinitive: 'andare',
		english: 'to go',
		tense: 'condizionale',
		category: 'verbs/condizionale',
		level: 8,
		tags: ['irregular', 'movement'],
		conjugations: {
			io: 'andrei',
			tu: 'andresti',
			lui_lei: 'andrebbe',
			noi: 'andremmo',
			voi: 'andreste',
			loro: 'andrebbero'
		},
		contexts: {
			io: 'Andrei volentieri in vacanza. (I would gladly go on vacation.)',
			noi: 'Andremmo al ristorante stasera. (We would go to the restaurant tonight.)'
		}
	},
	{
		infinitive: 'fare',
		english: 'to do/make',
		tense: 'condizionale',
		category: 'verbs/condizionale',
		level: 8,
		tags: ['irregular', 'essential', 'action'],
		conjugations: {
			io: 'farei',
			tu: 'faresti',
			lui_lei: 'farebbe',
			noi: 'faremmo',
			voi: 'fareste',
			loro: 'farebbero'
		},
		contexts: {
			io: 'Io farei diversamente. (I would do it differently.)',
			tu: 'Cosa faresti al mio posto? (What would you do in my place?)'
		}
	},
	{
		infinitive: 'venire',
		english: 'to come',
		tense: 'condizionale',
		category: 'verbs/condizionale',
		level: 8,
		tags: ['irregular', 'movement'],
		conjugations: {
			io: 'verrei',
			tu: 'verresti',
			lui_lei: 'verrebbe',
			noi: 'verremmo',
			voi: 'verreste',
			loro: 'verrebbero'
		},
		contexts: {
			io: 'Verrei volentieri alla festa. (I would gladly come to the party.)',
			tu: 'Verresti con me al cinema? (Would you come with me to the cinema?)'
		}
	}
];
