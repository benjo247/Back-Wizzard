/**
 * Domain-Modell der Brot-PWA
 *
 * Konvention:
 * - Mengen sind immer in Gramm (number).
 * - Hydration und Bäckerprozent als Prozentwerte (z.B. 75 für 75%).
 * - Teigausbeute (TA) als Wert (z.B. 175 für TA 175 = 75% Hydration).
 * - Zeitstempel als Unix-ms (number), nicht Date – einfacher in IndexedDB.
 */

// ─── Zutaten ──────────────────────────────────────────────────────────────

export type IngredientCategory =
	| 'flour'
	| 'water'
	| 'salt'
	| 'starter'
	| 'yeast'
	| 'fat'
	| 'sugar'
	| 'seed'
	| 'spice'
	| 'other';

export interface Ingredient {
	id: string;
	name: string;
	category: IngredientCategory;
	amount: number;
	starterHydration?: number;
	notes?: string;
}

// ─── Schritte / Phasen ────────────────────────────────────────────────────

export type StepKind =
	| 'mix'
	| 'autolyse'
	| 'knead'
	| 'fold'
	| 'bulk'
	| 'shape'
	| 'proof'
	| 'retard'
	| 'score'
	| 'bake'
	| 'cool'
	| 'wait'
	| 'note';

export interface Step {
	id: string;
	kind: StepKind;
	title: string;
	description?: string;
	durationMin?: number;
	temperatureC?: number;
	repeat?: { count: number; everyMin: number };
}

// ─── Rezepte ──────────────────────────────────────────────────────────────

export type RecipeType =
	| 'wheat'
	| 'rye'
	| 'mixed'
	| 'wholegrain'
	| 'rolls'
	| 'sweet'
	| 'flatbread'
	| 'sourdough-base'
	| 'pre-ferment'
	| 'other';

export interface Recipe {
	id: string;
	slug: string;
	name: string;
	description?: string;
	type: RecipeType;
	baseFlour: number;
	ingredients: Ingredient[];
	steps: Step[];
	tags: string[];
	source?: string;
	sourceUrl?: string;
	yieldDescription?: string;
	isCustom: boolean;
	createdAt: number;
	updatedAt: number;
}

// ─── Anstellgut ───────────────────────────────────────────────────────────

export type StarterType = 'rye' | 'wheat' | 'spelt' | 'lievito-madre' | 'other';

export interface SourdoughStarter {
	id: string;
	name: string;
	type: StarterType;
	hydration: number;
	createdAt: number;
	notes?: string;
	isActive: boolean;
}

export interface FeedingRecord {
	id: string;
	starterId: string;
	timestamp: number;
	starterAmount: number;
	flourAmount: number;
	waterAmount: number;
	ambientTempC?: number;
	notes?: string;
	floatTestPassed?: boolean;
	doublingTimeMin?: number;
	photoId?: string;
}

// ─── Backjournal ──────────────────────────────────────────────────────────

export interface JournalEntry {
	id: string;
	date: number;
	title: string;
	recipeRef?: { kind: 'custom'; id: string } | { kind: 'public'; slug: string };
	starterId?: string;
	variations?: string;
	notes?: string;
	rating?: 1 | 2 | 3 | 4 | 5;
	crustRating?: 1 | 2 | 3 | 4 | 5;
	crumbRating?: 1 | 2 | 3 | 4 | 5;
	ambientTempC?: number;
	doughTempC?: number;
	actualTimings?: Array<{ stepId: string; durationMin: number }>;
	photoIds: string[];
	createdAt: number;
	updatedAt: number;
}

// ─── Fotos ────────────────────────────────────────────────────────────────

export interface PhotoRecord {
	id: string;
	blob: Blob;
	mimeType: string;
	createdAt: number;
	caption?: string;
	owner?:
		| { kind: 'journal'; entryId: string }
		| { kind: 'feeding'; feedingId: string }
		| { kind: 'recipe'; recipeId: string };
}

// ─── Wiki ─────────────────────────────────────────────────────────────────

export interface WikiEntry {
	slug: string;
	title: string;
	category: 'glossar' | 'methode' | 'mehlkunde' | 'troubleshooting';
	tags: string[];
	excerpt: string;
	html: string;
}
