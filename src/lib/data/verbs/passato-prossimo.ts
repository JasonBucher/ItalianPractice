import type { VerbDefinition } from '$lib/types';

export const passatoProssimoVerbs: VerbDefinition[] = [
	// ===== Level 5: Regular passato prossimo =====
	{
		infinitive: 'parlare',
		english: 'to speak',
		tense: 'passato_prossimo',
		category: 'verbs/passato-prossimo/regular',
		level: 5,
		tags: ['regular', '-are', 'communication', 'avere'],
		auxiliary: 'avere',
		conjugations: {
			io: 'ho parlato',
			tu: 'hai parlato',
			lui_lei: 'ha parlato',
			noi: 'abbiamo parlato',
			voi: 'avete parlato',
			loro: 'hanno parlato'
		},
		contexts: {
			io: 'Io ho parlato con Marco ieri. (I spoke with Marco yesterday.)',
			noi: 'Noi abbiamo parlato per ore. (We spoke for hours.)'
		}
	},
	{
		infinitive: 'mangiare',
		english: 'to eat',
		tense: 'passato_prossimo',
		category: 'verbs/passato-prossimo/regular',
		level: 5,
		tags: ['regular', '-are', 'food', 'avere'],
		auxiliary: 'avere',
		conjugations: {
			io: 'ho mangiato',
			tu: 'hai mangiato',
			lui_lei: 'ha mangiato',
			noi: 'abbiamo mangiato',
			voi: 'avete mangiato',
			loro: 'hanno mangiato'
		},
		contexts: {
			io: 'Io ho mangiato una pizza. (I ate a pizza.)',
			noi: 'Abbiamo mangiato al ristorante. (We ate at the restaurant.)'
		}
	},
	{
		infinitive: 'lavorare',
		english: 'to work',
		tense: 'passato_prossimo',
		category: 'verbs/passato-prossimo/regular',
		level: 5,
		tags: ['regular', '-are', 'work', 'avere'],
		auxiliary: 'avere',
		conjugations: {
			io: 'ho lavorato',
			tu: 'hai lavorato',
			lui_lei: 'ha lavorato',
			noi: 'abbiamo lavorato',
			voi: 'avete lavorato',
			loro: 'hanno lavorato'
		},
		contexts: {
			io: 'Ho lavorato tutto il giorno. (I worked all day.)',
			lui_lei: 'Ha lavorato in banca per dieci anni. (He/She worked at a bank for ten years.)'
		}
	},
	{
		infinitive: 'scrivere',
		english: 'to write',
		tense: 'passato_prossimo',
		category: 'verbs/passato-prossimo/regular',
		level: 5,
		tags: ['-ere', 'communication', 'avere', 'irregular-participle'],
		auxiliary: 'avere',
		conjugations: {
			io: 'ho scritto',
			tu: 'hai scritto',
			lui_lei: 'ha scritto',
			noi: 'abbiamo scritto',
			voi: 'avete scritto',
			loro: 'hanno scritto'
		},
		contexts: {
			io: 'Ho scritto un\'email. (I wrote an email.)',
			lui_lei: 'Ha scritto un libro famoso. (He/She wrote a famous book.)'
		}
	},
	{
		infinitive: 'leggere',
		english: 'to read',
		tense: 'passato_prossimo',
		category: 'verbs/passato-prossimo/regular',
		level: 5,
		tags: ['-ere', 'education', 'avere', 'irregular-participle'],
		auxiliary: 'avere',
		conjugations: {
			io: 'ho letto',
			tu: 'hai letto',
			lui_lei: 'ha letto',
			noi: 'abbiamo letto',
			voi: 'avete letto',
			loro: 'hanno letto'
		},
		contexts: {
			io: 'Ho letto quel libro. (I read that book.)',
			tu: 'Hai letto il giornale oggi? (Did you read the newspaper today?)'
		}
	},
	{
		infinitive: 'dormire',
		english: 'to sleep',
		tense: 'passato_prossimo',
		category: 'verbs/passato-prossimo/regular',
		level: 5,
		tags: ['regular', '-ire', 'daily-life', 'avere'],
		auxiliary: 'avere',
		conjugations: {
			io: 'ho dormito',
			tu: 'hai dormito',
			lui_lei: 'ha dormito',
			noi: 'abbiamo dormito',
			voi: 'avete dormito',
			loro: 'hanno dormito'
		},
		contexts: {
			io: 'Ho dormito bene. (I slept well.)',
			tu: 'Hai dormito abbastanza? (Did you sleep enough?)'
		}
	},
	{
		infinitive: 'partire',
		english: 'to leave',
		tense: 'passato_prossimo',
		category: 'verbs/passato-prossimo/regular',
		level: 5,
		tags: ['regular', '-ire', 'travel', 'essere', 'agreement'],
		auxiliary: 'essere',
		conjugations: {
			io: 'sono partito/a',
			tu: 'sei partito/a',
			lui_lei: 'è partito/a',
			noi: 'siamo partiti/e',
			voi: 'siete partiti/e',
			loro: 'sono partiti/e'
		},
		contexts: {
			io: 'Sono partito/a ieri mattina. (I left yesterday morning.)',
			loro: 'Sono partiti/e per le vacanze. (They left for vacation.)'
		}
	},
	{
		infinitive: 'andare',
		english: 'to go',
		tense: 'passato_prossimo',
		category: 'verbs/passato-prossimo/regular',
		level: 5,
		tags: ['irregular', 'movement', 'essere', 'agreement'],
		auxiliary: 'essere',
		conjugations: {
			io: 'sono andato/a',
			tu: 'sei andato/a',
			lui_lei: 'è andato/a',
			noi: 'siamo andati/e',
			voi: 'siete andati/e',
			loro: 'sono andati/e'
		},
		contexts: {
			io: 'Sono andato/a al supermercato. (I went to the supermarket.)',
			noi: 'Siamo andati/e in Italia. (We went to Italy.)'
		}
	},
	{
		infinitive: 'venire',
		english: 'to come',
		tense: 'passato_prossimo',
		category: 'verbs/passato-prossimo/regular',
		level: 5,
		tags: ['irregular', 'movement', 'essere', 'agreement'],
		auxiliary: 'essere',
		conjugations: {
			io: 'sono venuto/a',
			tu: 'sei venuto/a',
			lui_lei: 'è venuto/a',
			noi: 'siamo venuti/e',
			voi: 'siete venuti/e',
			loro: 'sono venuti/e'
		},
		contexts: {
			io: 'Sono venuto/a a trovarti. (I came to visit you.)',
			loro: 'Sono venuti/e alla festa. (They came to the party.)'
		}
	},

	// ===== Level 6: Irregular passato prossimo =====
	{
		infinitive: 'fare',
		english: 'to do/make',
		tense: 'passato_prossimo',
		category: 'verbs/passato-prossimo/irregular',
		level: 6,
		tags: ['irregular', 'irregular-participle', 'avere', 'essential'],
		auxiliary: 'avere',
		conjugations: {
			io: 'ho fatto',
			tu: 'hai fatto',
			lui_lei: 'ha fatto',
			noi: 'abbiamo fatto',
			voi: 'avete fatto',
			loro: 'hanno fatto'
		},
		contexts: {
			io: 'Ho fatto i compiti. (I did the homework.)',
			tu: 'Che cosa hai fatto ieri? (What did you do yesterday?)'
		}
	},
	{
		infinitive: 'dire',
		english: 'to say/tell',
		tense: 'passato_prossimo',
		category: 'verbs/passato-prossimo/irregular',
		level: 6,
		tags: ['irregular', 'irregular-participle', 'avere', 'communication'],
		auxiliary: 'avere',
		conjugations: {
			io: 'ho detto',
			tu: 'hai detto',
			lui_lei: 'ha detto',
			noi: 'abbiamo detto',
			voi: 'avete detto',
			loro: 'hanno detto'
		},
		contexts: {
			io: 'Ho detto la verità. (I told the truth.)',
			lui_lei: 'Ha detto di no. (He/She said no.)'
		}
	},
	{
		infinitive: 'essere',
		english: 'to be',
		tense: 'passato_prossimo',
		category: 'verbs/passato-prossimo/irregular',
		level: 6,
		tags: ['irregular', 'irregular-participle', 'essere', 'essential', 'agreement'],
		auxiliary: 'essere',
		conjugations: {
			io: 'sono stato/a',
			tu: 'sei stato/a',
			lui_lei: 'è stato/a',
			noi: 'siamo stati/e',
			voi: 'siete stati/e',
			loro: 'sono stati/e'
		},
		contexts: {
			io: 'Sono stato/a in Italia. (I was/have been in Italy.)',
			noi: 'Siamo stati/e molto fortunati/e. (We were very lucky.)'
		}
	},
	{
		infinitive: 'prendere',
		english: 'to take',
		tense: 'passato_prossimo',
		category: 'verbs/passato-prossimo/irregular',
		level: 6,
		tags: ['irregular', 'irregular-participle', 'avere', 'action'],
		auxiliary: 'avere',
		conjugations: {
			io: 'ho preso',
			tu: 'hai preso',
			lui_lei: 'ha preso',
			noi: 'abbiamo preso',
			voi: 'avete preso',
			loro: 'hanno preso'
		},
		contexts: {
			io: 'Ho preso un caffè al bar. (I had a coffee at the cafe.)',
			tu: 'Hai preso l\'autobus? (Did you take the bus?)'
		}
	},
	{
		infinitive: 'vedere',
		english: 'to see',
		tense: 'passato_prossimo',
		category: 'verbs/passato-prossimo/irregular',
		level: 6,
		tags: ['irregular', 'irregular-participle', 'avere', 'senses'],
		auxiliary: 'avere',
		conjugations: {
			io: 'ho visto',
			tu: 'hai visto',
			lui_lei: 'ha visto',
			noi: 'abbiamo visto',
			voi: 'avete visto',
			loro: 'hanno visto'
		},
		contexts: {
			io: 'Ho visto un bel film. (I saw a nice movie.)',
			tu: 'Hai visto Maria? (Have you seen Maria?)'
		}
	},
	{
		infinitive: 'mettere',
		english: 'to put',
		tense: 'passato_prossimo',
		category: 'verbs/passato-prossimo/irregular',
		level: 6,
		tags: ['irregular', 'irregular-participle', 'avere', 'action'],
		auxiliary: 'avere',
		conjugations: {
			io: 'ho messo',
			tu: 'hai messo',
			lui_lei: 'ha messo',
			noi: 'abbiamo messo',
			voi: 'avete messo',
			loro: 'hanno messo'
		},
		contexts: {
			io: 'Ho messo le chiavi sul tavolo. (I put the keys on the table.)',
			tu: 'Dove hai messo il libro? (Where did you put the book?)'
		}
	},
	{
		infinitive: 'chiudere',
		english: 'to close',
		tense: 'passato_prossimo',
		category: 'verbs/passato-prossimo/irregular',
		level: 6,
		tags: ['irregular', 'irregular-participle', 'avere', 'action'],
		auxiliary: 'avere',
		conjugations: {
			io: 'ho chiuso',
			tu: 'hai chiuso',
			lui_lei: 'ha chiuso',
			noi: 'abbiamo chiuso',
			voi: 'avete chiuso',
			loro: 'hanno chiuso'
		},
		contexts: {
			io: 'Ho chiuso la porta. (I closed the door.)',
			lui_lei: 'Ha chiuso il negozio presto. (He/She closed the shop early.)'
		}
	},
	{
		infinitive: 'aprire',
		english: 'to open',
		tense: 'passato_prossimo',
		category: 'verbs/passato-prossimo/irregular',
		level: 6,
		tags: ['irregular', 'irregular-participle', 'avere', 'action'],
		auxiliary: 'avere',
		conjugations: {
			io: 'ho aperto',
			tu: 'hai aperto',
			lui_lei: 'ha aperto',
			noi: 'abbiamo aperto',
			voi: 'avete aperto',
			loro: 'hanno aperto'
		},
		contexts: {
			io: 'Ho aperto la finestra. (I opened the window.)',
			tu: 'Hai aperto il regalo? (Did you open the present?)'
		}
	}
];
