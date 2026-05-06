/**
 * UI-Formatierung – Zeit, Hydration, Anstellgut-Status.
 */

import { formatDistanceToNow, formatDistanceToNowStrict } from 'date-fns';
import { de } from 'date-fns/locale';
import type { StarterType } from './types';

/**
 * "vor 4 Stunden", "vor 2 Tagen" – kompakt und auf Deutsch.
 */
export function timeAgo(timestamp: number): string {
	return formatDistanceToNow(new Date(timestamp), { addSuffix: true, locale: de });
}

export function timeAgoStrict(timestamp: number): string {
	return formatDistanceToNowStrict(new Date(timestamp), { addSuffix: true, locale: de });
}

/**
 * Status eines Anstellguts basierend auf Stunden seit letzter Fütterung.
 * Die Werte sind grobe Richtwerte für ein typisches ASG bei Raumtemperatur ~22°C.
 */
export type StarterStatus = 'fresh' | 'ripe' | 'declining' | 'hungry' | 'unfed';

export function starterStatus(hoursSinceFed: number | null): StarterStatus {
	if (hoursSinceFed === null) return 'unfed';
	if (hoursSinceFed < 6) return 'fresh';
	if (hoursSinceFed < 14) return 'ripe';
	if (hoursSinceFed < 36) return 'declining';
	return 'hungry';
}

export function statusLabel(status: StarterStatus): string {
	switch (status) {
		case 'fresh':
			return 'wächst';
		case 'ripe':
			return 'reif';
		case 'declining':
			return 'absteigend';
		case 'hungry':
			return 'hungrig';
		case 'unfed':
			return 'noch nicht gefüttert';
	}
}

/**
 * Tailwind-Klassen für den Status-Punkt.
 */
export function statusDotColor(status: StarterStatus): string {
	switch (status) {
		case 'fresh':
			return 'bg-parchment-400';
		case 'ripe':
			return 'bg-ember-500';
		case 'declining':
			return 'bg-crust-400';
		case 'hungry':
			return 'bg-ember-600';
		case 'unfed':
			return 'bg-crust-300';
	}
}

export function hoursSince(timestamp: number): number {
	return (Date.now() - timestamp) / (1000 * 60 * 60);
}

/**
 * Lesbare Bezeichnung der Anstellgut-Sorte.
 */
export function starterTypeLabel(type: StarterType): string {
	switch (type) {
		case 'rye':
			return 'Roggen';
		case 'wheat':
			return 'Weizen';
		case 'spelt':
			return 'Dinkel';
		case 'lievito-madre':
			return 'Lievito Madre';
		case 'other':
			return 'Sonstiges';
	}
}
