import type { CardDefinition } from '$lib/types';

export const politeFormsCards: CardDefinition[] = [
	{
		type: 'phrase',
		category: 'phrases/polite-forms',
		level: 5,
		tags: ['phrase', 'polite', 'formal', 'request'],
		front: 'Could you help me? (formal)',
		back: 'Potrebbe aiutarmi?',
		context: 'Scusi, potrebbe aiutarmi a trovare la strada? (Excuse me, could you help me find the way?)',
		notes: 'Conditional of "potere" (Lei form); much more polite than "può aiutarmi?"'
	},
	{
		type: 'phrase',
		category: 'phrases/polite-forms',
		level: 5,
		tags: ['phrase', 'polite', 'formal', 'apology'],
		front: 'Excuse me (formal)',
		back: 'Mi scusi',
		context: 'Mi scusi, dov\'è la fermata dell\'autobus? (Excuse me, where is the bus stop?)',
		notes: 'Formal imperative of "scusare" (Lei form); informal = "scusa" or "scusami"'
	},
	{
		type: 'phrase',
		category: 'phrases/polite-forms',
		level: 5,
		tags: ['phrase', 'polite', 'formal', 'permission'],
		front: 'Do you mind if...? (formal)',
		back: 'Le dispiace se...?',
		context: 'Le dispiace se apro la finestra? (Do you mind if I open the window?)',
		notes: '"Le" is the formal indirect object pronoun (to you); informal: "ti dispiace se...?"'
	},
	{
		type: 'phrase',
		category: 'phrases/polite-forms',
		level: 5,
		tags: ['phrase', 'polite', 'formal', 'desire'],
		front: 'I would like... (polite)',
		back: 'Vorrei...',
		context: 'Vorrei un cappuccino, per favore. (I would like a cappuccino, please.)',
		notes: 'Conditional of "volere"; much more polite than "voglio" (I want)'
	},
	{
		type: 'phrase',
		category: 'phrases/polite-forms',
		level: 5,
		tags: ['phrase', 'polite', 'formal', 'possibility'],
		front: 'Would it be possible...?',
		back: 'Sarebbe possibile...?',
		context: 'Sarebbe possibile cambiare la prenotazione? (Would it be possible to change the reservation?)',
		notes: 'Conditional of "essere"; very formal and polite way to make requests'
	},
	{
		type: 'phrase',
		category: 'phrases/polite-forms',
		level: 5,
		tags: ['phrase', 'polite', 'formal', 'thanks'],
		front: 'Thank you (formal, to one person)',
		back: 'La ringrazio',
		context: 'La ringrazio molto per la Sua disponibilità. (I thank you very much for your availability.)',
		notes: '"La" is the formal direct object pronoun (you); informal: "ti ringrazio"'
	},
	{
		type: 'phrase',
		category: 'phrases/polite-forms',
		level: 5,
		tags: ['phrase', 'polite', 'formal', 'introduction'],
		front: 'Pleased to meet you (formal)',
		back: 'Piacere di conoscerLa',
		context: 'Buongiorno, piacere di conoscerLa. (Good morning, pleased to meet you.)',
		notes: 'Capital "L" in "La" is optional but shows respect; informal: "piacere di conoscerti"'
	},
	{
		type: 'phrase',
		category: 'phrases/polite-forms',
		level: 5,
		tags: ['phrase', 'polite', 'formal', 'greeting'],
		front: 'How are you? (formal)',
		back: 'Come sta?',
		context: 'Buongiorno, Signor Rossi. Come sta? (Good morning, Mr. Rossi. How are you?)',
		notes: 'Uses "Lei" form (third person singular); informal: "come stai?"'
	},
	{
		type: 'phrase',
		category: 'phrases/polite-forms',
		level: 5,
		tags: ['phrase', 'polite', 'formal', 'entering'],
		front: 'May I come in? / Excuse me (entering)',
		back: 'Permesso?',
		context: 'Permesso? Posso entrare? (May I? Can I come in?)',
		notes: 'Said when entering someone\'s home or a room; literally "permission?"'
	},
	{
		type: 'phrase',
		category: 'phrases/polite-forms',
		level: 5,
		tags: ['phrase', 'polite', 'formal', 'favor'],
		front: 'Would you do me a favor? (formal)',
		back: 'Mi farebbe un favore?',
		context: 'Mi scusi, mi farebbe un favore? (Excuse me, would you do me a favor?)',
		notes: 'Conditional of "fare" (Lei form); informal: "mi faresti un favore?"'
	}
];
