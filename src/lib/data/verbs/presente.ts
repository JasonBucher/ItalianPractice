import type { VerbDefinition } from '$lib/types';

export const presenteVerbs: VerbDefinition[] = [
	// ===== Level 1: Essential verbs (essere/avere) =====
	{
		infinitive: 'essere',
		english: 'to be',
		tense: 'presente',
		category: 'verbs/presente/essential',
		level: 1,
		tags: ['essential', 'irregular', 'auxiliary'],
		conjugations: {
			io: 'sono',
			tu: 'sei',
			lui_lei: 'è',
			noi: 'siamo',
			voi: 'siete',
			loro: 'sono'
		},
		contexts: {
			io: 'Io sono italiano. (I am Italian.)',
			tu: 'Tu sei molto gentile. (You are very kind.)',
			lui_lei: 'Lei è una professoressa. (She is a professor.)',
			noi: 'Noi siamo amici. (We are friends.)',
			voi: 'Voi siete studenti? (Are you students?)',
			loro: 'Loro sono di Roma. (They are from Rome.)'
		}
	},
	{
		infinitive: 'avere',
		english: 'to have',
		tense: 'presente',
		category: 'verbs/presente/essential',
		level: 1,
		tags: ['essential', 'irregular', 'auxiliary'],
		conjugations: {
			io: 'ho',
			tu: 'hai',
			lui_lei: 'ha',
			noi: 'abbiamo',
			voi: 'avete',
			loro: 'hanno'
		},
		contexts: {
			io: 'Io ho un cane. (I have a dog.)',
			tu: 'Tu hai fame? (Are you hungry?)',
			lui_lei: 'Lui ha vent\'anni. (He is twenty years old.)',
			noi: 'Noi abbiamo una casa grande. (We have a big house.)',
			voi: 'Voi avete ragione. (You are right.)',
			loro: 'Loro hanno molto tempo. (They have a lot of time.)'
		}
	},

	// ===== Level 2: Regular -are verbs =====
	{
		infinitive: 'parlare',
		english: 'to speak',
		tense: 'presente',
		category: 'verbs/presente/regular-are',
		level: 2,
		tags: ['regular', '-are', 'communication'],
		conjugations: {
			io: 'parlo',
			tu: 'parli',
			lui_lei: 'parla',
			noi: 'parliamo',
			voi: 'parlate',
			loro: 'parlano'
		},
		contexts: {
			io: 'Io parlo italiano. (I speak Italian.)',
			lui_lei: 'Lei parla tre lingue. (She speaks three languages.)'
		}
	},
	{
		infinitive: 'mangiare',
		english: 'to eat',
		tense: 'presente',
		category: 'verbs/presente/regular-are',
		level: 2,
		tags: ['regular', '-are', 'food'],
		conjugations: {
			io: 'mangio',
			tu: 'mangi',
			lui_lei: 'mangia',
			noi: 'mangiamo',
			voi: 'mangiate',
			loro: 'mangiano'
		},
		contexts: {
			io: 'Io mangio la pizza. (I eat pizza.)',
			noi: 'Noi mangiamo alle otto. (We eat at eight.)'
		}
	},
	{
		infinitive: 'lavorare',
		english: 'to work',
		tense: 'presente',
		category: 'verbs/presente/regular-are',
		level: 2,
		tags: ['regular', '-are', 'work'],
		conjugations: {
			io: 'lavoro',
			tu: 'lavori',
			lui_lei: 'lavora',
			noi: 'lavoriamo',
			voi: 'lavorate',
			loro: 'lavorano'
		},
		contexts: {
			io: 'Io lavoro in un ufficio. (I work in an office.)',
			lui_lei: 'Lui lavora troppo. (He works too much.)'
		}
	},
	{
		infinitive: 'guardare',
		english: 'to look/watch',
		tense: 'presente',
		category: 'verbs/presente/regular-are',
		level: 2,
		tags: ['regular', '-are', 'senses'],
		conjugations: {
			io: 'guardo',
			tu: 'guardi',
			lui_lei: 'guarda',
			noi: 'guardiamo',
			voi: 'guardate',
			loro: 'guardano'
		},
		contexts: {
			io: 'Io guardo un film. (I watch a movie.)',
			tu: 'Tu guardi la televisione? (Do you watch television?)'
		}
	},
	{
		infinitive: 'comprare',
		english: 'to buy',
		tense: 'presente',
		category: 'verbs/presente/regular-are',
		level: 2,
		tags: ['regular', '-are', 'shopping'],
		conjugations: {
			io: 'compro',
			tu: 'compri',
			lui_lei: 'compra',
			noi: 'compriamo',
			voi: 'comprate',
			loro: 'comprano'
		},
		contexts: {
			io: 'Io compro il pane ogni giorno. (I buy bread every day.)',
			noi: 'Noi compriamo la frutta al mercato. (We buy fruit at the market.)'
		}
	},

	// ===== Level 3: Regular -ere verbs =====
	{
		infinitive: 'scrivere',
		english: 'to write',
		tense: 'presente',
		category: 'verbs/presente/regular-ere',
		level: 3,
		tags: ['regular', '-ere', 'communication'],
		conjugations: {
			io: 'scrivo',
			tu: 'scrivi',
			lui_lei: 'scrive',
			noi: 'scriviamo',
			voi: 'scrivete',
			loro: 'scrivono'
		},
		contexts: {
			io: 'Io scrivo una lettera. (I write a letter.)',
			lui_lei: 'Lei scrive un libro. (She writes a book.)'
		}
	},
	{
		infinitive: 'leggere',
		english: 'to read',
		tense: 'presente',
		category: 'verbs/presente/regular-ere',
		level: 3,
		tags: ['regular', '-ere', 'education'],
		conjugations: {
			io: 'leggo',
			tu: 'leggi',
			lui_lei: 'legge',
			noi: 'leggiamo',
			voi: 'leggete',
			loro: 'leggono'
		},
		contexts: {
			io: 'Io leggo il giornale. (I read the newspaper.)',
			noi: 'Noi leggiamo molti libri. (We read many books.)'
		}
	},
	{
		infinitive: 'prendere',
		english: 'to take',
		tense: 'presente',
		category: 'verbs/presente/regular-ere',
		level: 3,
		tags: ['regular', '-ere', 'action'],
		conjugations: {
			io: 'prendo',
			tu: 'prendi',
			lui_lei: 'prende',
			noi: 'prendiamo',
			voi: 'prendete',
			loro: 'prendono'
		},
		contexts: {
			io: 'Io prendo un caffè. (I take/have a coffee.)',
			tu: 'Tu prendi l\'autobus? (Do you take the bus?)'
		}
	},
	{
		infinitive: 'vivere',
		english: 'to live',
		tense: 'presente',
		category: 'verbs/presente/regular-ere',
		level: 3,
		tags: ['regular', '-ere', 'life'],
		conjugations: {
			io: 'vivo',
			tu: 'vivi',
			lui_lei: 'vive',
			noi: 'viviamo',
			voi: 'vivete',
			loro: 'vivono'
		},
		contexts: {
			io: 'Io vivo a Milano. (I live in Milan.)',
			loro: 'Loro vivono in campagna. (They live in the countryside.)'
		}
	},
	{
		infinitive: 'credere',
		english: 'to believe',
		tense: 'presente',
		category: 'verbs/presente/regular-ere',
		level: 3,
		tags: ['regular', '-ere', 'thought'],
		conjugations: {
			io: 'credo',
			tu: 'credi',
			lui_lei: 'crede',
			noi: 'crediamo',
			voi: 'credete',
			loro: 'credono'
		},
		contexts: {
			io: 'Io credo di sì. (I believe so.)',
			tu: 'Tu credi a tutto? (Do you believe everything?)'
		}
	},

	// ===== Level 3: Regular -ire verbs =====
	{
		infinitive: 'dormire',
		english: 'to sleep',
		tense: 'presente',
		category: 'verbs/presente/regular-ire',
		level: 3,
		tags: ['regular', '-ire', 'daily-life'],
		conjugations: {
			io: 'dormo',
			tu: 'dormi',
			lui_lei: 'dorme',
			noi: 'dormiamo',
			voi: 'dormite',
			loro: 'dormono'
		},
		contexts: {
			io: 'Io dormo otto ore. (I sleep eight hours.)',
			lui_lei: 'Il bambino dorme. (The child sleeps.)'
		}
	},
	{
		infinitive: 'partire',
		english: 'to leave',
		tense: 'presente',
		category: 'verbs/presente/regular-ire',
		level: 3,
		tags: ['regular', '-ire', 'travel'],
		conjugations: {
			io: 'parto',
			tu: 'parti',
			lui_lei: 'parte',
			noi: 'partiamo',
			voi: 'partite',
			loro: 'partono'
		},
		contexts: {
			io: 'Io parto domani. (I leave tomorrow.)',
			noi: 'Noi partiamo alle sei. (We leave at six.)'
		}
	},
	{
		infinitive: 'capire',
		english: 'to understand',
		tense: 'presente',
		category: 'verbs/presente/regular-ire',
		level: 3,
		tags: ['regular', '-ire', '-isc-', 'communication'],
		conjugations: {
			io: 'capisco',
			tu: 'capisci',
			lui_lei: 'capisce',
			noi: 'capiamo',
			voi: 'capite',
			loro: 'capiscono'
		},
		contexts: {
			io: 'Io capisco l\'italiano. (I understand Italian.)',
			tu: 'Tu capisci quello che dico? (Do you understand what I am saying?)'
		}
	},
	{
		infinitive: 'finire',
		english: 'to finish',
		tense: 'presente',
		category: 'verbs/presente/regular-ire',
		level: 3,
		tags: ['regular', '-ire', '-isc-', 'action'],
		conjugations: {
			io: 'finisco',
			tu: 'finisci',
			lui_lei: 'finisce',
			noi: 'finiamo',
			voi: 'finite',
			loro: 'finiscono'
		},
		contexts: {
			io: 'Io finisco il lavoro alle cinque. (I finish work at five.)',
			lui_lei: 'Il film finisce tardi. (The movie finishes late.)'
		}
	},
	{
		infinitive: 'preferire',
		english: 'to prefer',
		tense: 'presente',
		category: 'verbs/presente/regular-ire',
		level: 3,
		tags: ['regular', '-ire', '-isc-', 'opinion'],
		conjugations: {
			io: 'preferisco',
			tu: 'preferisci',
			lui_lei: 'preferisce',
			noi: 'preferiamo',
			voi: 'preferite',
			loro: 'preferiscono'
		},
		contexts: {
			io: 'Io preferisco il tè. (I prefer tea.)',
			noi: 'Noi preferiamo restare a casa. (We prefer to stay at home.)'
		}
	},

	// ===== Level 4: Irregular verbs =====
	{
		infinitive: 'fare',
		english: 'to do/make',
		tense: 'presente',
		category: 'verbs/presente/irregular',
		level: 4,
		tags: ['irregular', 'essential', 'action'],
		conjugations: {
			io: 'faccio',
			tu: 'fai',
			lui_lei: 'fa',
			noi: 'facciamo',
			voi: 'fate',
			loro: 'fanno'
		},
		contexts: {
			io: 'Io faccio colazione. (I have breakfast.)',
			tu: 'Che cosa fai? (What are you doing?)',
			lui_lei: 'Fa bel tempo oggi. (The weather is nice today.)'
		}
	},
	{
		infinitive: 'andare',
		english: 'to go',
		tense: 'presente',
		category: 'verbs/presente/irregular',
		level: 4,
		tags: ['irregular', 'essential', 'movement'],
		conjugations: {
			io: 'vado',
			tu: 'vai',
			lui_lei: 'va',
			noi: 'andiamo',
			voi: 'andate',
			loro: 'vanno'
		},
		contexts: {
			io: 'Io vado al lavoro. (I go to work.)',
			noi: 'Noi andiamo al cinema. (We go to the cinema.)'
		}
	},
	{
		infinitive: 'venire',
		english: 'to come',
		tense: 'presente',
		category: 'verbs/presente/irregular',
		level: 4,
		tags: ['irregular', 'essential', 'movement'],
		conjugations: {
			io: 'vengo',
			tu: 'vieni',
			lui_lei: 'viene',
			noi: 'veniamo',
			voi: 'venite',
			loro: 'vengono'
		},
		contexts: {
			io: 'Io vengo da Napoli. (I come from Naples.)',
			tu: 'Vieni alla festa? (Are you coming to the party?)'
		}
	},
	{
		infinitive: 'potere',
		english: 'can/to be able',
		tense: 'presente',
		category: 'verbs/presente/irregular',
		level: 4,
		tags: ['irregular', 'modal', 'essential'],
		conjugations: {
			io: 'posso',
			tu: 'puoi',
			lui_lei: 'può',
			noi: 'possiamo',
			voi: 'potete',
			loro: 'possono'
		},
		contexts: {
			io: 'Io posso aiutarti. (I can help you.)',
			tu: 'Puoi venire domani? (Can you come tomorrow?)'
		}
	},
	{
		infinitive: 'volere',
		english: 'to want',
		tense: 'presente',
		category: 'verbs/presente/irregular',
		level: 4,
		tags: ['irregular', 'modal', 'essential'],
		conjugations: {
			io: 'voglio',
			tu: 'vuoi',
			lui_lei: 'vuole',
			noi: 'vogliamo',
			voi: 'volete',
			loro: 'vogliono'
		},
		contexts: {
			io: 'Io voglio un gelato. (I want an ice cream.)',
			tu: 'Vuoi un caffè? (Do you want a coffee?)'
		}
	},
	{
		infinitive: 'dovere',
		english: 'must/to have to',
		tense: 'presente',
		category: 'verbs/presente/irregular',
		level: 4,
		tags: ['irregular', 'modal', 'essential'],
		conjugations: {
			io: 'devo',
			tu: 'devi',
			lui_lei: 'deve',
			noi: 'dobbiamo',
			voi: 'dovete',
			loro: 'devono'
		},
		contexts: {
			io: 'Io devo studiare. (I must study.)',
			noi: 'Noi dobbiamo partire presto. (We must leave early.)'
		}
	},
	{
		infinitive: 'sapere',
		english: 'to know (facts)',
		tense: 'presente',
		category: 'verbs/presente/irregular',
		level: 4,
		tags: ['irregular', 'knowledge'],
		conjugations: {
			io: 'so',
			tu: 'sai',
			lui_lei: 'sa',
			noi: 'sappiamo',
			voi: 'sapete',
			loro: 'sanno'
		},
		contexts: {
			io: 'Io so parlare italiano. (I know how to speak Italian.)',
			tu: 'Lo sai già? (Do you already know?)'
		}
	},
	{
		infinitive: 'dire',
		english: 'to say/tell',
		tense: 'presente',
		category: 'verbs/presente/irregular',
		level: 4,
		tags: ['irregular', 'communication'],
		conjugations: {
			io: 'dico',
			tu: 'dici',
			lui_lei: 'dice',
			noi: 'diciamo',
			voi: 'dite',
			loro: 'dicono'
		},
		contexts: {
			io: 'Io dico la verità. (I tell the truth.)',
			lui_lei: 'Che cosa dice? (What does he/she say?)'
		}
	},
	{
		infinitive: 'stare',
		english: 'to stay/be',
		tense: 'presente',
		category: 'verbs/presente/irregular',
		level: 4,
		tags: ['irregular', 'essential', 'state'],
		conjugations: {
			io: 'sto',
			tu: 'stai',
			lui_lei: 'sta',
			noi: 'stiamo',
			voi: 'state',
			loro: 'stanno'
		},
		contexts: {
			io: 'Io sto bene. (I am fine.)',
			tu: 'Come stai? (How are you?)',
			lui_lei: 'Sta piovendo. (It is raining.)'
		}
	},
	{
		infinitive: 'dare',
		english: 'to give',
		tense: 'presente',
		category: 'verbs/presente/irregular',
		level: 4,
		tags: ['irregular', 'action'],
		conjugations: {
			io: 'do',
			tu: 'dai',
			lui_lei: 'dà',
			noi: 'diamo',
			voi: 'date',
			loro: 'danno'
		},
		contexts: {
			io: 'Io do un regalo a Maria. (I give a gift to Maria.)',
			tu: 'Mi dai una mano? (Can you give me a hand?)'
		}
	}
];
