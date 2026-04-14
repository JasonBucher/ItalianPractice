import type { UserProfile, DailyStats } from '$lib/types';
import { getLevelForXP } from '$lib/engine/progression';

const PROFILE_KEY = 'italian_user_profile';
const DAILY_STATS_KEY = 'italian_daily_stats';

function loadProfile(): UserProfile | null {
	if (typeof localStorage === 'undefined') return null;
	const raw = localStorage.getItem(PROFILE_KEY);
	if (!raw) return null;
	try {
		return JSON.parse(raw);
	} catch {
		return null;
	}
}

function saveProfile(profile: UserProfile): void {
	localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

function loadDailyStats(): Record<string, DailyStats> {
	if (typeof localStorage === 'undefined') return {};
	const raw = localStorage.getItem(DAILY_STATS_KEY);
	if (!raw) return {};
	try {
		return JSON.parse(raw);
	} catch {
		return {};
	}
}

function saveDailyStats(stats: Record<string, DailyStats>): void {
	localStorage.setItem(DAILY_STATS_KEY, JSON.stringify(stats));
}

function todayString(): string {
	return new Date().toISOString().split('T')[0];
}

class UserStore {
	profile = $state<UserProfile | null>(null);
	dailyStats = $state<Record<string, DailyStats>>({});
	isOnboarded = $derived(this.profile !== null);

	constructor() {
		this.profile = loadProfile();
		this.dailyStats = loadDailyStats();
	}

	createProfile(name: string, startDate: string, dailyGoal: number) {
		this.profile = {
			name,
			startDate,
			dailyGoal,
			currentLevel: 1,
			totalXP: 0,
			preferences: {
				theme: 'auto',
				cardDirection: 'mixed',
				sessionSize: 20,
				newCardsPerDay: 5
			}
		};
		saveProfile(this.profile);
	}

	updateProfile(updates: Partial<UserProfile>) {
		if (!this.profile) return;
		this.profile = { ...this.profile, ...updates };
		saveProfile(this.profile);
	}

	updatePreferences(updates: Partial<UserProfile['preferences']>) {
		if (!this.profile) return;
		this.profile = {
			...this.profile,
			preferences: { ...this.profile.preferences, ...updates }
		};
		saveProfile(this.profile);
	}

	addXP(amount: number) {
		if (!this.profile) return;
		this.profile.totalXP += amount;
		const newLevel = getLevelForXP(this.profile.totalXP);
		const leveledUp = newLevel > this.profile.currentLevel;
		this.profile.currentLevel = newLevel;
		saveProfile(this.profile);
		return leveledUp ? newLevel : null;
	}

	getTodayStats(): DailyStats {
		const today = todayString();
		return (
			this.dailyStats[today] ?? {
				date: today,
				cardsReviewed: 0,
				correctCount: 0,
				timeSpentSeconds: 0,
				newCardsIntroduced: 0,
				goalMet: false
			}
		);
	}

	recordReview(correct: boolean, timeMs: number, isNewCard: boolean) {
		const today = todayString();
		const existing = this.getTodayStats();
		const updated: DailyStats = {
			...existing,
			date: today,
			cardsReviewed: existing.cardsReviewed + 1,
			correctCount: existing.correctCount + (correct ? 1 : 0),
			timeSpentSeconds: existing.timeSpentSeconds + Math.round(timeMs / 1000),
			newCardsIntroduced: existing.newCardsIntroduced + (isNewCard ? 1 : 0),
			goalMet: existing.cardsReviewed + 1 >= (this.profile?.dailyGoal ?? 20)
		};
		this.dailyStats = { ...this.dailyStats, [today]: updated };
		saveDailyStats(this.dailyStats);
	}

	getStreak(): number {
		let streak = 0;
		const d = new Date();
		// Check if today has activity; if not, start from yesterday
		const todayStats = this.dailyStats[todayString()];
		if (!todayStats || todayStats.cardsReviewed === 0) {
			d.setDate(d.getDate() - 1);
		}
		while (true) {
			const dateStr = d.toISOString().split('T')[0];
			const stats = this.dailyStats[dateStr];
			if (stats && stats.cardsReviewed > 0) {
				streak++;
				d.setDate(d.getDate() - 1);
			} else {
				break;
			}
		}
		return streak;
	}

	getRecentDailyStats(days: number): DailyStats[] {
		const result: DailyStats[] = [];
		const d = new Date();
		for (let i = 0; i < days; i++) {
			const dateStr = d.toISOString().split('T')[0];
			result.push(
				this.dailyStats[dateStr] ?? {
					date: dateStr,
					cardsReviewed: 0,
					correctCount: 0,
					timeSpentSeconds: 0,
					newCardsIntroduced: 0,
					goalMet: false
				}
			);
			d.setDate(d.getDate() - 1);
		}
		return result.reverse();
	}

	clearAll() {
		this.profile = null;
		this.dailyStats = {};
		localStorage.removeItem(PROFILE_KEY);
		localStorage.removeItem(DAILY_STATS_KEY);
	}
}

export const userStore = new UserStore();
