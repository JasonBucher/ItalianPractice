import type { CardDefinition } from '$lib/types';

export const prepositionTraFraCards: CardDefinition[] = [
	{
		type: 'preposition',
		category: 'prepositions/tra-fra',
		level: 4,
		tags: ['preposition', 'tra', 'fra', 'between'],
		front: 'between Rome and Milan',
		back: 'tra Roma e Milano',
		context: "Firenze si trova tra Roma e Milano. (Florence is located between Rome and Milan.)",
		notes: '"Tra" and "fra" are interchangeable; both mean "between" or "among"',
		prepositionData: { preposition: 'tra', usage: 'between (two things)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/tra-fra',
		level: 4,
		tags: ['preposition', 'fra', 'tra', 'among'],
		front: 'among friends',
		back: 'fra amici',
		context: 'È bello stare fra amici. (It\'s nice to be among friends.)',
		notes: '"Fra" is sometimes preferred before words starting with "tr-" for better sound: fra tre giorni (not tra tre)',
		prepositionData: { preposition: 'fra', usage: 'among (a group)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/tra-fra',
		level: 4,
		tags: ['preposition', 'tra', 'fra', 'future-time'],
		front: "in one hour (from now)",
		back: "tra un'ora",
		context: "Il film comincia tra un'ora. (The movie starts in an hour.)",
		notes: '"Tra/fra" + time expression indicates future time: tra cinque minuti, fra una settimana',
		prepositionData: { preposition: 'tra', usage: 'future time (in... from now)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/tra-fra',
		level: 4,
		tags: ['preposition', 'tra', 'fra', 'choosing'],
		front: 'between the two',
		back: 'tra i due',
		context: 'Tra i due, preferisco il rosso. (Between the two, I prefer the red one.)',
		notes: '"Tra/fra" is used when choosing between options',
		prepositionData: { preposition: 'tra', usage: 'choosing between options' }
	},
	{
		type: 'preposition',
		category: 'prepositions/tra-fra',
		level: 4,
		tags: ['preposition', 'tra', 'fra', 'distance'],
		front: 'in a few kilometers',
		back: 'tra pochi chilometri',
		context: "La stazione è tra pochi chilometri. (The station is in a few kilometers.)",
		notes: '"Tra/fra" can also indicate distance remaining',
		prepositionData: { preposition: 'tra', usage: 'distance' }
	},
	{
		type: 'preposition',
		category: 'prepositions/tra-fra',
		level: 4,
		tags: ['preposition', 'tra', 'fra', 'relationship'],
		front: 'between you and me',
		back: 'tra me e te',
		context: 'Resta tra me e te. (Let it stay between you and me.)',
		notes: '"Tra/fra" indicates a relationship or secret between people; uses disjunctive pronouns (me, te, lui)',
		prepositionData: { preposition: 'tra', usage: 'relationship between people' }
	},
	{
		type: 'preposition',
		category: 'prepositions/tra-fra',
		level: 4,
		tags: ['preposition', 'tra', 'fra', 'expression'],
		front: 'to oneself (thinking)',
		back: 'tra sé e sé',
		context: 'Pensava tra sé e sé. (He was thinking to himself.)',
		notes: 'Fixed expression: "tra sé e sé" or "fra sé e sé" means "to oneself"',
		prepositionData: { preposition: 'tra', usage: 'fixed expression (to oneself)' }
	},
	{
		type: 'preposition',
		category: 'prepositions/tra-fra',
		level: 4,
		tags: ['preposition', 'tra', 'fra', 'alternation'],
		front: 'between one thing and another',
		back: "tra una cosa e l'altra",
		context: "Tra una cosa e l'altra, si è fatto tardi. (Between one thing and another, it got late.)",
		notes: 'Common expression meaning "what with one thing and another"',
		prepositionData: { preposition: 'tra', usage: 'alternation/accumulation' }
	}
];
