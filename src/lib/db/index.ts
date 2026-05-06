/**
 * Single Source of Truth für die DB-Instanz.
 *
 * SSR-Hinweis: IndexedDB existiert nur im Browser. In .svelte-Dateien
 * aus onMount oder $effect heraus aufrufen, niemals top-level in +page.server.ts.
 */

import { browser } from '$app/environment';
import { BrotDB } from './schema';
import type {
	Recipe,
	SourdoughStarter,
	FeedingRecord,
	JournalEntry,
	PhotoRecord
} from '../types';

export const db: BrotDB = browser ? new BrotDB() : (undefined as unknown as BrotDB);

// ─── Helpers ──────────────────────────────────────────────────────────────

export function newId(): string {
	if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
		return crypto.randomUUID();
	}
	return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

// ─── Recipes ──────────────────────────────────────────────────────────────

export async function listCustomRecipes(): Promise<Recipe[]> {
	return db.recipes.filter((r) => r.isCustom).toArray();
}

export async function saveRecipe(recipe: Recipe): Promise<string> {
	const now = Date.now();
	const toSave: Recipe = {
		...recipe,
		id: recipe.id || newId(),
		isCustom: true,
		createdAt: recipe.createdAt || now,
		updatedAt: now
	};
	await db.recipes.put(toSave);
	return toSave.id;
}

export async function deleteRecipe(id: string): Promise<void> {
	await db.recipes.delete(id);
}

// ─── Starters ─────────────────────────────────────────────────────────────

export async function listActiveStarters(): Promise<SourdoughStarter[]> {
	return db.starters.filter((s) => s.isActive).toArray();
}

export async function saveStarter(starter: SourdoughStarter): Promise<string> {
	const toSave: SourdoughStarter = {
		...starter,
		id: starter.id || newId(),
		createdAt: starter.createdAt || Date.now()
	};
	await db.starters.put(toSave);
	return toSave.id;
}

// ─── Feedings ─────────────────────────────────────────────────────────────

export async function logFeeding(feeding: Omit<FeedingRecord, 'id'>): Promise<string> {
	const id = newId();
	await db.feedings.add({ ...feeding, id });
	return id;
}

export async function feedingsForStarter(
	starterId: string,
	limit = 50
): Promise<FeedingRecord[]> {
	const rows = await db.feedings
		.where('starterId')
		.equals(starterId)
		.reverse()
		.sortBy('timestamp');
	return rows.slice(0, limit);
}

export async function lastFeeding(starterId: string): Promise<FeedingRecord | undefined> {
	const rows = await feedingsForStarter(starterId, 1);
	return rows[0];
}

// ─── Journal ──────────────────────────────────────────────────────────────

export async function listJournalEntries(): Promise<JournalEntry[]> {
	return db.journalEntries.orderBy('date').reverse().toArray();
}

export async function saveJournalEntry(entry: JournalEntry): Promise<string> {
	const now = Date.now();
	const toSave: JournalEntry = {
		...entry,
		id: entry.id || newId(),
		photoIds: entry.photoIds ?? [],
		createdAt: entry.createdAt || now,
		updatedAt: now
	};
	await db.journalEntries.put(toSave);
	return toSave.id;
}

// ─── Photos ───────────────────────────────────────────────────────────────

export async function savePhoto(blob: Blob, owner?: PhotoRecord['owner']): Promise<string> {
	const id = newId();
	await db.photos.add({
		id,
		blob,
		mimeType: blob.type,
		createdAt: Date.now(),
		owner
	});
	return id;
}

export async function getPhotoUrl(id: string): Promise<string | undefined> {
	const photo = await db.photos.get(id);
	if (!photo) return undefined;
	return URL.createObjectURL(photo.blob);
}

export async function deletePhoto(id: string): Promise<void> {
	await db.photos.delete(id);
}

// ─── Maintenance ──────────────────────────────────────────────────────────

export async function cleanupOrphanedPhotos(): Promise<number> {
	const allPhotos = await db.photos.toArray();
	const allEntries = await db.journalEntries.toArray();
	const allFeedings = await db.feedings.toArray();

	const referenced = new Set<string>();
	for (const e of allEntries) e.photoIds.forEach((id) => referenced.add(id));
	for (const f of allFeedings) if (f.photoId) referenced.add(f.photoId);

	let removed = 0;
	for (const photo of allPhotos) {
		if (!referenced.has(photo.id)) {
			await db.photos.delete(photo.id);
			removed++;
		}
	}
	return removed;
}
