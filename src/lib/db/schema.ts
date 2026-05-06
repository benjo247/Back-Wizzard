/**
 * IndexedDB-Schema via Dexie.
 */

import Dexie, { type EntityTable } from 'dexie';
import type {
	Recipe,
	SourdoughStarter,
	FeedingRecord,
	JournalEntry,
	PhotoRecord
} from '../types';

export class BrotDB extends Dexie {
	recipes!: EntityTable<Recipe, 'id'>;
	starters!: EntityTable<SourdoughStarter, 'id'>;
	feedings!: EntityTable<FeedingRecord, 'id'>;
	journalEntries!: EntityTable<JournalEntry, 'id'>;
	photos!: EntityTable<PhotoRecord, 'id'>;

	constructor() {
		super('brot-app');

		this.version(1).stores({
			recipes: '&id, slug, name, type, updatedAt, *tags',
			starters: '&id, name, type, isActive, createdAt',
			feedings: '&id, starterId, timestamp',
			journalEntries: '&id, date, starterId, updatedAt',
			photos: '&id, createdAt'
		});
	}
}
