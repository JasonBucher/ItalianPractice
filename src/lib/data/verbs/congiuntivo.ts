import type { VerbDefinition } from '$lib/types';

export const congiuntivoVerbs: VerbDefinition[] = [
	{
		infinitive: 'essere',
		english: 'to be',
		tense: 'congiuntivo_presente',
		category: 'verbs/congiuntivo',
		level: 9,
		tags: ['irregular', 'essential', 'auxiliary'],
		conjugations: {
			io: 'sia',
			tu: 'sia',
			lui_lei: 'sia',
			noi: 'siamo',
			voi: 'siate',
			loro: 'siano'
		},
		contexts: {
			io: 'Credo che io sia in ritardo. (I think I am late.)',
			lui_lei: 'Penso che sia una buona idea. (I think it is a good idea.)',
			loro: 'Spero che siano felici. (I hope they are happy.)'
		}
	},
	{
		infinitive: 'avere',
		english: 'to have',
		tense: 'congiuntivo_presente',
		category: 'verbs/congiuntivo',
		level: 9,
		tags: ['irregular', 'essential', 'auxiliary'],
		conjugations: {
			io: 'abbia',
			tu: 'abbia',
			lui_lei: 'abbia',
			noi: 'abbiamo',
			voi: 'abbiate',
			loro: 'abbiano'
		},
		contexts: {
			io: 'Credo che io abbia ragione. (I believe I am right.)',
			lui_lei: 'Penso che abbia fame. (I think he/she is hungry.)',
			loro: 'Spero che abbiano tempo. (I hope they have time.)'
		}
	},
	{
		infinitive: 'parlare',
		english: 'to speak',
		tense: 'congiuntivo_presente',
		category: 'verbs/congiuntivo',
		level: 9,
		tags: ['regular', '-are', 'communication'],
		conjugations: {
			io: 'parli',
			tu: 'parli',
			lui_lei: 'parli',
			noi: 'parliamo',
			voi: 'parliate',
			loro: 'parlino'
		},
		contexts: {
			io: 'Vuole che io parli italiano. (He/She wants me to speak Italian.)',
			lui_lei: 'Penso che parli bene. (I think he/she speaks well.)',
			loro: 'È importante che parlino chiaramente. (It is important that they speak clearly.)'
		}
	},
	{
		infinitive: 'fare',
		english: 'to do/make',
		tense: 'congiuntivo_presente',
		category: 'verbs/congiuntivo',
		level: 9,
		tags: ['irregular', 'essential', 'action'],
		conjugations: {
			io: 'faccia',
			tu: 'faccia',
			lui_lei: 'faccia',
			noi: 'facciamo',
			voi: 'facciate',
			loro: 'facciano'
		},
		contexts: {
			io: 'Vuole che io faccia i compiti. (He/She wants me to do the homework.)',
			lui_lei: 'Spero che faccia bel tempo. (I hope the weather is nice.)',
			loro: 'Bisogna che facciano attenzione. (They need to pay attention.)'
		}
	},
	{
		infinitive: 'andare',
		english: 'to go',
		tense: 'congiuntivo_presente',
		category: 'verbs/congiuntivo',
		level: 9,
		tags: ['irregular', 'movement'],
		conjugations: {
			io: 'vada',
			tu: 'vada',
			lui_lei: 'vada',
			noi: 'andiamo',
			voi: 'andiate',
			loro: 'vadano'
		},
		contexts: {
			io: 'Vuole che io vada via. (He/She wants me to go away.)',
			lui_lei: 'Penso che vada bene. (I think it is going well.)',
			loro: 'Bisogna che vadano subito. (They need to go immediately.)'
		}
	},
	{
		infinitive: 'venire',
		english: 'to come',
		tense: 'congiuntivo_presente',
		category: 'verbs/congiuntivo',
		level: 9,
		tags: ['irregular', 'movement'],
		conjugations: {
			io: 'venga',
			tu: 'venga',
			lui_lei: 'venga',
			noi: 'veniamo',
			voi: 'veniate',
			loro: 'vengano'
		},
		contexts: {
			io: 'Vuole che io venga alla riunione. (He/She wants me to come to the meeting.)',
			lui_lei: 'Spero che venga alla festa. (I hope he/she comes to the party.)',
			loro: 'È meglio che vengano presto. (It is better that they come early.)'
		}
	},
	{
		infinitive: 'potere',
		english: 'can/to be able',
		tense: 'congiuntivo_presente',
		category: 'verbs/congiuntivo',
		level: 9,
		tags: ['irregular', 'modal'],
		conjugations: {
			io: 'possa',
			tu: 'possa',
			lui_lei: 'possa',
			noi: 'possiamo',
			voi: 'possiate',
			loro: 'possano'
		},
		contexts: {
			io: 'Spero che io possa venire. (I hope I can come.)',
			lui_lei: 'Penso che possa farcela. (I think he/she can do it.)',
			loro: 'Spero che possano aiutarci. (I hope they can help us.)'
		}
	},
	{
		infinitive: 'volere',
		english: 'to want',
		tense: 'congiuntivo_presente',
		category: 'verbs/congiuntivo',
		level: 9,
		tags: ['irregular', 'modal'],
		conjugations: {
			io: 'voglia',
			tu: 'voglia',
			lui_lei: 'voglia',
			noi: 'vogliamo',
			voi: 'vogliate',
			loro: 'vogliano'
		},
		contexts: {
			io: 'Spero che io voglia ancora imparare. (I hope I still want to learn.)',
			lui_lei: 'Penso che voglia partire. (I think he/she wants to leave.)',
			loro: 'Bisogna che vogliano cambiare. (They need to want to change.)'
		}
	}
];
