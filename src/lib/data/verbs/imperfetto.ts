import type { VerbDefinition } from '$lib/types';

export const imperfettoVerbs: VerbDefinition[] = [
	{
		infinitive: 'essere',
		english: 'to be',
		tense: 'imperfetto',
		category: 'verbs/imperfetto',
		level: 6,
		tags: ['irregular', 'essential', 'auxiliary'],
		conjugations: {
			io: 'ero',
			tu: 'eri',
			lui_lei: 'era',
			noi: 'eravamo',
			voi: 'eravate',
			loro: 'erano'
		},
		contexts: {
			io: 'Quando ero giovane, giocavo a calcio. (When I was young, I played soccer.)',
			lui_lei: 'Era una bella giornata. (It was a beautiful day.)',
			loro: 'Erano molto felici. (They were very happy.)'
		}
	},
	{
		infinitive: 'avere',
		english: 'to have',
		tense: 'imperfetto',
		category: 'verbs/imperfetto',
		level: 6,
		tags: ['regular', 'essential', 'auxiliary'],
		conjugations: {
			io: 'avevo',
			tu: 'avevi',
			lui_lei: 'aveva',
			noi: 'avevamo',
			voi: 'avevate',
			loro: 'avevano'
		},
		contexts: {
			io: 'Avevo dieci anni. (I was ten years old.)',
			lui_lei: 'Aveva sempre fame. (He/She was always hungry.)',
			noi: 'Avevamo una casa in campagna. (We had a house in the countryside.)'
		}
	},
	{
		infinitive: 'parlare',
		english: 'to speak',
		tense: 'imperfetto',
		category: 'verbs/imperfetto',
		level: 6,
		tags: ['regular', '-are', 'communication'],
		conjugations: {
			io: 'parlavo',
			tu: 'parlavi',
			lui_lei: 'parlava',
			noi: 'parlavamo',
			voi: 'parlavate',
			loro: 'parlavano'
		},
		contexts: {
			io: 'Parlavo spesso con i vicini. (I often spoke with the neighbors.)',
			loro: 'Parlavano sempre di politica. (They always talked about politics.)'
		}
	},
	{
		infinitive: 'scrivere',
		english: 'to write',
		tense: 'imperfetto',
		category: 'verbs/imperfetto',
		level: 6,
		tags: ['regular', '-ere', 'communication'],
		conjugations: {
			io: 'scrivevo',
			tu: 'scrivevi',
			lui_lei: 'scriveva',
			noi: 'scrivevamo',
			voi: 'scrivevate',
			loro: 'scrivevano'
		},
		contexts: {
			io: 'Scrivevo lettere ogni settimana. (I used to write letters every week.)',
			lui_lei: 'Scriveva poesie da giovane. (He/She used to write poems when young.)'
		}
	},
	{
		infinitive: 'dormire',
		english: 'to sleep',
		tense: 'imperfetto',
		category: 'verbs/imperfetto',
		level: 6,
		tags: ['regular', '-ire', 'daily-life'],
		conjugations: {
			io: 'dormivo',
			tu: 'dormivi',
			lui_lei: 'dormiva',
			noi: 'dormivamo',
			voi: 'dormivate',
			loro: 'dormivano'
		},
		contexts: {
			io: 'Dormivo sempre fino a tardi. (I always slept until late.)',
			noi: 'Dormivamo in tenda. (We used to sleep in a tent.)'
		}
	},
	{
		infinitive: 'fare',
		english: 'to do/make',
		tense: 'imperfetto',
		category: 'verbs/imperfetto',
		level: 6,
		tags: ['irregular', 'essential', 'action'],
		conjugations: {
			io: 'facevo',
			tu: 'facevi',
			lui_lei: 'faceva',
			noi: 'facevamo',
			voi: 'facevate',
			loro: 'facevano'
		},
		contexts: {
			io: 'Facevo sport ogni giorno. (I used to play sports every day.)',
			lui_lei: 'Faceva sempre freddo in inverno. (It was always cold in winter.)'
		}
	},
	{
		infinitive: 'dire',
		english: 'to say/tell',
		tense: 'imperfetto',
		category: 'verbs/imperfetto',
		level: 6,
		tags: ['irregular', 'communication'],
		conjugations: {
			io: 'dicevo',
			tu: 'dicevi',
			lui_lei: 'diceva',
			noi: 'dicevamo',
			voi: 'dicevate',
			loro: 'dicevano'
		},
		contexts: {
			io: 'Dicevo sempre la verità. (I always used to tell the truth.)',
			lui_lei: 'Mia nonna diceva che... (My grandmother used to say that...)'
		}
	},
	{
		infinitive: 'andare',
		english: 'to go',
		tense: 'imperfetto',
		category: 'verbs/imperfetto',
		level: 6,
		tags: ['regular', 'movement'],
		conjugations: {
			io: 'andavo',
			tu: 'andavi',
			lui_lei: 'andava',
			noi: 'andavamo',
			voi: 'andavate',
			loro: 'andavano'
		},
		contexts: {
			io: 'Andavo a scuola a piedi. (I used to walk to school.)',
			noi: 'Andavamo al mare ogni estate. (We used to go to the beach every summer.)'
		}
	}
];
