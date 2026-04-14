import type { VerbDefinition } from '$lib/types';

export const futuroVerbs: VerbDefinition[] = [
	{
		infinitive: 'essere',
		english: 'to be',
		tense: 'futuro',
		category: 'verbs/futuro',
		level: 7,
		tags: ['irregular', 'essential', 'auxiliary'],
		conjugations: {
			io: 'sarò',
			tu: 'sarai',
			lui_lei: 'sarà',
			noi: 'saremo',
			voi: 'sarete',
			loro: 'saranno'
		},
		contexts: {
			io: 'Sarò a casa alle otto. (I will be home at eight.)',
			lui_lei: 'Sarà una bella esperienza. (It will be a nice experience.)',
			noi: 'Saremo pronti domani. (We will be ready tomorrow.)'
		}
	},
	{
		infinitive: 'avere',
		english: 'to have',
		tense: 'futuro',
		category: 'verbs/futuro',
		level: 7,
		tags: ['irregular', 'essential', 'auxiliary'],
		conjugations: {
			io: 'avrò',
			tu: 'avrai',
			lui_lei: 'avrà',
			noi: 'avremo',
			voi: 'avrete',
			loro: 'avranno'
		},
		contexts: {
			io: 'Avrò tempo domani. (I will have time tomorrow.)',
			tu: 'Avrai bisogno di aiuto. (You will need help.)',
			loro: 'Avranno molto da fare. (They will have a lot to do.)'
		}
	},
	{
		infinitive: 'parlare',
		english: 'to speak',
		tense: 'futuro',
		category: 'verbs/futuro',
		level: 7,
		tags: ['regular', '-are', 'communication'],
		conjugations: {
			io: 'parlerò',
			tu: 'parlerai',
			lui_lei: 'parlerà',
			noi: 'parleremo',
			voi: 'parlerete',
			loro: 'parleranno'
		},
		contexts: {
			io: 'Parlerò con il direttore. (I will speak with the director.)',
			noi: 'Ne parleremo domani. (We will talk about it tomorrow.)'
		}
	},
	{
		infinitive: 'scrivere',
		english: 'to write',
		tense: 'futuro',
		category: 'verbs/futuro',
		level: 7,
		tags: ['regular', '-ere', 'communication'],
		conjugations: {
			io: 'scriverò',
			tu: 'scriverai',
			lui_lei: 'scriverà',
			noi: 'scriveremo',
			voi: 'scriverete',
			loro: 'scriveranno'
		},
		contexts: {
			io: 'Ti scriverò una lettera. (I will write you a letter.)',
			lui_lei: 'Scriverà un articolo. (He/She will write an article.)'
		}
	},
	{
		infinitive: 'andare',
		english: 'to go',
		tense: 'futuro',
		category: 'verbs/futuro',
		level: 7,
		tags: ['irregular', 'movement'],
		conjugations: {
			io: 'andrò',
			tu: 'andrai',
			lui_lei: 'andrà',
			noi: 'andremo',
			voi: 'andrete',
			loro: 'andranno'
		},
		contexts: {
			io: 'Andrò in Italia quest\'estate. (I will go to Italy this summer.)',
			noi: 'Andremo al cinema stasera. (We will go to the cinema tonight.)'
		}
	},
	{
		infinitive: 'fare',
		english: 'to do/make',
		tense: 'futuro',
		category: 'verbs/futuro',
		level: 7,
		tags: ['irregular', 'essential', 'action'],
		conjugations: {
			io: 'farò',
			tu: 'farai',
			lui_lei: 'farà',
			noi: 'faremo',
			voi: 'farete',
			loro: 'faranno'
		},
		contexts: {
			io: 'Farò del mio meglio. (I will do my best.)',
			tu: 'Che cosa farai domani? (What will you do tomorrow?)'
		}
	},
	{
		infinitive: 'venire',
		english: 'to come',
		tense: 'futuro',
		category: 'verbs/futuro',
		level: 7,
		tags: ['irregular', 'movement'],
		conjugations: {
			io: 'verrò',
			tu: 'verrai',
			lui_lei: 'verrà',
			noi: 'verremo',
			voi: 'verrete',
			loro: 'verranno'
		},
		contexts: {
			io: 'Verrò alla festa. (I will come to the party.)',
			tu: 'Verrai con noi? (Will you come with us?)'
		}
	},
	{
		infinitive: 'potere',
		english: 'can/to be able',
		tense: 'futuro',
		category: 'verbs/futuro',
		level: 7,
		tags: ['irregular', 'modal'],
		conjugations: {
			io: 'potrò',
			tu: 'potrai',
			lui_lei: 'potrà',
			noi: 'potremo',
			voi: 'potrete',
			loro: 'potranno'
		},
		contexts: {
			io: 'Potrò venire domani. (I will be able to come tomorrow.)',
			noi: 'Potremo farcela. (We will be able to make it.)'
		}
	},
	{
		infinitive: 'volere',
		english: 'to want',
		tense: 'futuro',
		category: 'verbs/futuro',
		level: 7,
		tags: ['irregular', 'modal'],
		conjugations: {
			io: 'vorrò',
			tu: 'vorrai',
			lui_lei: 'vorrà',
			noi: 'vorremo',
			voi: 'vorrete',
			loro: 'vorranno'
		},
		contexts: {
			io: 'Vorrò sapere i risultati. (I will want to know the results.)',
			tu: 'Vorrai venire con noi. (You will want to come with us.)'
		}
	},
	{
		infinitive: 'dovere',
		english: 'must/to have to',
		tense: 'futuro',
		category: 'verbs/futuro',
		level: 7,
		tags: ['irregular', 'modal'],
		conjugations: {
			io: 'dovrò',
			tu: 'dovrai',
			lui_lei: 'dovrà',
			noi: 'dovremo',
			voi: 'dovrete',
			loro: 'dovranno'
		},
		contexts: {
			io: 'Dovrò studiare di più. (I will have to study more.)',
			noi: 'Dovremo partire presto. (We will have to leave early.)'
		}
	}
];
