<script lang="ts">
	import { onMount } from 'svelte';
	import {
		listActiveStarters,
		saveStarter,
		lastFeeding,
		logFeeding
	} from '$lib/db';
	import type { SourdoughStarter, FeedingRecord, StarterType } from '$lib/types';
	import { calcFeeding } from '$lib/baker-math';
	import StarterCard from '$lib/components/StarterCard.svelte';
	import EmptyState from '$lib/components/EmptyState.svelte';
	import Modal from '$lib/components/Modal.svelte';

	let starters: SourdoughStarter[] = [];
	let lastFeedings: Record<string, FeedingRecord | undefined> = {};
	let loading = true;

	// "Neues Anstellgut"-Modal
	let showNewModal = false;
	let newName = '';
	let newType: StarterType = 'rye';
	let newHydration = 100;
	let newNotes = '';
	let creating = false;

	// "Füttern"-Modal
	let feedTargetId: string | null = null;
	type FeedRatio = '1:1:1' | '1:5:5' | '1:10:10' | 'custom';
	const feedRatioOptions: FeedRatio[] = ['1:1:1', '1:5:5', '1:10:10', 'custom'];
	let feedRatio: FeedRatio = '1:5:5';
	let feedTargetAmount = 60;
	let feedStarter = 0;
	let feedFlour = 0;
	let feedWater = 0;
	let feedTemp: number | undefined = undefined;
	let feedFloat = false;
	let feedNotes = '';
	let feeding = false;

	$: feedTargetStarter = feedTargetId
		? starters.find((s) => s.id === feedTargetId)
		: undefined;

	// Vorberechnung der Fütterungs-Mengen aus Verhältnis
	$: if (feedRatio !== 'custom' && feedTargetStarter) {
		const [s, f, w] = feedRatio.split(':').map(Number) as [number, number, number];
		const plan = calcFeeding(feedTargetAmount, [s, f, w], feedTargetStarter.hydration);
		feedStarter = plan.starter;
		feedFlour = plan.flour;
		feedWater = plan.water;
	}

	async function refresh() {
		try {
			starters = await listActiveStarters();
			const map: Record<string, FeedingRecord | undefined> = {};
			for (const s of starters) {
				map[s.id] = await lastFeeding(s.id);
			}
			lastFeedings = map;
		} catch (err) {
			console.error('Fehler beim Laden der Anstellgüter:', err);
		} finally {
			loading = false;
		}
	}

	onMount(refresh);

	function openNew() {
		newName = '';
		newType = 'rye';
		newHydration = 100;
		newNotes = '';
		showNewModal = true;
	}

	async function handleCreate() {
		if (!newName.trim()) return;
		creating = true;
		try {
			await saveStarter({
				id: '',
				name: newName.trim(),
				type: newType,
				hydration: newHydration,
				createdAt: 0,
				notes: newNotes.trim() || undefined,
				isActive: true
			});
			showNewModal = false;
			await refresh();
		} catch (err) {
			console.error(err);
			alert('Konnte das Anstellgut nicht speichern.');
		} finally {
			creating = false;
		}
	}

	function openFeed(starterId: string) {
		feedTargetId = starterId;
		feedRatio = '1:5:5';
		feedTargetAmount = 60;
		feedTemp = undefined;
		feedFloat = false;
		feedNotes = '';
	}

	async function handleFeed() {
		if (!feedTargetId) return;
		feeding = true;
		try {
			await logFeeding({
				starterId: feedTargetId,
				timestamp: Date.now(),
				starterAmount: feedStarter,
				flourAmount: feedFlour,
				waterAmount: feedWater,
				ambientTempC: feedTemp,
				floatTestPassed: feedFloat,
				notes: feedNotes.trim() || undefined
			});
			feedTargetId = null;
			await refresh();
		} catch (err) {
			console.error(err);
			alert('Konnte die Fütterung nicht speichern.');
		} finally {
			feeding = false;
		}
	}
</script>

<svelte:head>
	<title>Sauerteig — Brot</title>
</svelte:head>

<main class="mx-auto max-w-5xl px-6 pb-32 pt-12 md:px-10 md:pt-20">
	<a
		href="/"
		class="text-crust-500 hover:text-ember-500 mb-12 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest transition-colors"
	>
		<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.5">
			<path d="M19 12H5M12 19l-7-7 7-7" stroke-linecap="round" stroke-linejoin="round" />
		</svg>
		zurück
	</a>

	<header class="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
		<div>
			<span class="text-crust-400 font-mono text-xs tracking-widest">01</span>
			<h1
				class="font-display text-crust-700 mt-3 text-6xl font-light tracking-tight-display md:text-7xl"
				style="font-variation-settings: 'opsz' 144, 'SOFT' 80, 'WONK' 0;"
			>
				Sauerteig
			</h1>
			<p class="text-crust-600 mt-4 max-w-xl text-base leading-relaxed md:text-lg">
				Deine Anstellgüter, ihre Fütterungen und ihr Zustand.
			</p>
		</div>

		{#if starters.length > 0}
			<button
				type="button"
				on:click={openNew}
				class="bg-crust-700 text-parchment-50 hover:bg-ember-500 inline-flex shrink-0 items-center gap-2 rounded-sm px-5 py-3 text-sm font-medium transition-colors"
			>
				<svg
					viewBox="0 0 24 24"
					class="h-4 w-4"
					fill="none"
					stroke="currentColor"
					stroke-width="1.6"
					stroke-linecap="round"
				>
					<path d="M12 5v14M5 12h14" />
				</svg>
				Neues Anstellgut
			</button>
		{/if}
	</header>

	<div class="divider-rule mb-10"></div>

	{#if loading}
		<p class="text-crust-500 font-mono text-xs uppercase tracking-widest">lädt…</p>
	{:else if starters.length === 0}
		<EmptyState
			title="Noch kein Anstellgut"
			description="Lege dein erstes Anstellgut an – ob Roggen, Weizen oder Lievito Madre. Du kannst später beliebig viele führen."
		>
			<button
				type="button"
				on:click={openNew}
				class="bg-crust-700 text-parchment-50 hover:bg-ember-500 inline-flex items-center gap-2 rounded-sm px-6 py-3 text-sm font-medium transition-colors"
			>
				Erstes Anstellgut anlegen
			</button>
		</EmptyState>
	{:else}
		<ul class="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
			{#each starters as starter (starter.id)}
				<li>
					<StarterCard
						{starter}
						lastFeeding={lastFeedings[starter.id]}
						on:feed={(e) => openFeed(e.detail)}
					/>
				</li>
			{/each}
		</ul>
	{/if}
</main>

<!-- Neues Anstellgut -->
<Modal open={showNewModal} title="Neues Anstellgut" on:close={() => (showNewModal = false)}>
	<form on:submit|preventDefault={handleCreate} class="space-y-5">
		<div>
			<label for="new-name" class="text-crust-700 mb-1.5 block text-sm font-medium">
				Name
			</label>
			<input
				id="new-name"
				type="text"
				bind:value={newName}
				placeholder="z.B. Bertha, Roggen-ASG, Lievito"
				required
				class="border-crust-200 bg-parchment-100 focus:border-ember-500 focus:ring-ember-500/20 w-full rounded-sm border px-3 py-2.5 text-base focus:outline-none focus:ring-4"
			/>
		</div>

		<div class="grid grid-cols-2 gap-4">
			<div>
				<label for="new-type" class="text-crust-700 mb-1.5 block text-sm font-medium">
					Sorte
				</label>
				<select
					id="new-type"
					bind:value={newType}
					class="border-crust-200 bg-parchment-100 focus:border-ember-500 focus:ring-ember-500/20 w-full rounded-sm border px-3 py-2.5 text-base focus:outline-none focus:ring-4"
				>
					<option value="rye">Roggen</option>
					<option value="wheat">Weizen</option>
					<option value="spelt">Dinkel</option>
					<option value="lievito-madre">Lievito Madre</option>
					<option value="other">Sonstiges</option>
				</select>
			</div>

			<div>
				<label
					for="new-hydration"
					class="text-crust-700 mb-1.5 block text-sm font-medium"
				>
					Hydration ({newHydration}%)
				</label>
				<input
					id="new-hydration"
					type="number"
					min="40"
					max="200"
					step="5"
					bind:value={newHydration}
					class="border-crust-200 bg-parchment-100 focus:border-ember-500 focus:ring-ember-500/20 w-full rounded-sm border px-3 py-2.5 text-base focus:outline-none focus:ring-4"
				/>
			</div>
		</div>

		<div>
			<label for="new-notes" class="text-crust-700 mb-1.5 block text-sm font-medium">
				Notizen <span class="text-crust-400 font-normal">(optional)</span>
			</label>
			<textarea
				id="new-notes"
				bind:value={newNotes}
				rows="3"
				placeholder="Herkunft, Eigenheiten, Lieblings-Auffrischverhältnis…"
				class="border-crust-200 bg-parchment-100 focus:border-ember-500 focus:ring-ember-500/20 w-full rounded-sm border px-3 py-2.5 text-base focus:outline-none focus:ring-4"
			></textarea>
		</div>

		<div class="flex items-center justify-end gap-3 pt-2">
			<button
				type="button"
				on:click={() => (showNewModal = false)}
				class="text-crust-600 hover:text-crust-700 px-4 py-2.5 text-sm font-medium transition-colors"
			>
				Abbrechen
			</button>
			<button
				type="submit"
				disabled={creating || !newName.trim()}
				class="bg-crust-700 text-parchment-50 hover:bg-ember-500 disabled:bg-crust-400 rounded-sm px-5 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed"
			>
				{creating ? 'Speichert…' : 'Anlegen'}
			</button>
		</div>
	</form>
</Modal>

<!-- Füttern -->
<Modal
	open={feedTargetId !== null}
	title={feedTargetStarter ? `Füttern: ${feedTargetStarter.name}` : 'Füttern'}
	on:close={() => (feedTargetId = null)}
>
	<form on:submit|preventDefault={handleFeed} class="space-y-5">
		<div>
			<span class="text-crust-700 mb-2 block text-sm font-medium">Verhältnis</span>
			<div class="grid grid-cols-4 gap-2">
				{#each feedRatioOptions as r}
					<button
						type="button"
						on:click={() => (feedRatio = r)}
						class="rounded-sm border px-2 py-2 font-mono text-xs uppercase tracking-widest transition-colors {feedRatio ===
						r
							? 'border-crust-700 bg-crust-700 text-parchment-50'
							: 'border-crust-200 bg-parchment-100 text-crust-600 hover:border-crust-300'}"
					>
						{r === 'custom' ? 'frei' : r}
					</button>
				{/each}
			</div>
		</div>

		{#if feedRatio !== 'custom'}
			<div>
				<label
					for="feed-target"
					class="text-crust-700 mb-1.5 block text-sm font-medium"
				>
					Zielmenge: <span class="font-mono">{feedTargetAmount} g</span>
				</label>
				<input
					id="feed-target"
					type="range"
					min="20"
					max="500"
					step="10"
					bind:value={feedTargetAmount}
					class="w-full accent-ember-500"
				/>
			</div>
		{/if}

		<div class="bg-parchment-100 border-crust-200 rounded-sm border p-4">
			<div class="grid grid-cols-3 gap-4 text-center">
				<div>
					<div class="text-crust-400 font-mono text-[10px] uppercase tracking-widest">
						ASG
					</div>
					{#if feedRatio === 'custom'}
						<input
							type="number"
							min="0"
							step="1"
							bind:value={feedStarter}
							class="border-crust-200 bg-parchment-50 mt-1 w-full rounded-sm border px-2 py-1 text-center font-mono text-lg"
						/>
					{:else}
						<div class="font-display text-crust-700 mt-1 text-2xl">
							{feedStarter} <span class="text-base">g</span>
						</div>
					{/if}
				</div>
				<div>
					<div class="text-crust-400 font-mono text-[10px] uppercase tracking-widest">
						Mehl
					</div>
					{#if feedRatio === 'custom'}
						<input
							type="number"
							min="0"
							step="1"
							bind:value={feedFlour}
							class="border-crust-200 bg-parchment-50 mt-1 w-full rounded-sm border px-2 py-1 text-center font-mono text-lg"
						/>
					{:else}
						<div class="font-display text-crust-700 mt-1 text-2xl">
							{feedFlour} <span class="text-base">g</span>
						</div>
					{/if}
				</div>
				<div>
					<div class="text-crust-400 font-mono text-[10px] uppercase tracking-widest">
						Wasser
					</div>
					{#if feedRatio === 'custom'}
						<input
							type="number"
							min="0"
							step="1"
							bind:value={feedWater}
							class="border-crust-200 bg-parchment-50 mt-1 w-full rounded-sm border px-2 py-1 text-center font-mono text-lg"
						/>
					{:else}
						<div class="font-display text-crust-700 mt-1 text-2xl">
							{feedWater} <span class="text-base">g</span>
						</div>
					{/if}
				</div>
			</div>
		</div>

		<div class="grid grid-cols-2 gap-4">
			<div>
				<label
					for="feed-temp"
					class="text-crust-700 mb-1.5 block text-sm font-medium"
				>
					Raumtemp. <span class="text-crust-400 font-normal">(°C)</span>
				</label>
				<input
					id="feed-temp"
					type="number"
					min="0"
					max="40"
					step="0.5"
					bind:value={feedTemp}
					placeholder="22"
					class="border-crust-200 bg-parchment-100 focus:border-ember-500 focus:ring-ember-500/20 w-full rounded-sm border px-3 py-2.5 text-base focus:outline-none focus:ring-4"
				/>
			</div>
			<div class="flex items-end">
				<label
					class="border-crust-200 bg-parchment-100 hover:border-crust-300 flex w-full cursor-pointer items-center gap-3 rounded-sm border px-3 py-2.5 text-sm transition-colors"
				>
					<input type="checkbox" bind:checked={feedFloat} class="accent-ember-500 h-4 w-4" />
					<span class="text-crust-700">Float-Test bestanden</span>
				</label>
			</div>
		</div>

		<div>
			<label
				for="feed-notes"
				class="text-crust-700 mb-1.5 block text-sm font-medium"
			>
				Notiz <span class="text-crust-400 font-normal">(optional)</span>
			</label>
			<textarea
				id="feed-notes"
				bind:value={feedNotes}
				rows="2"
				placeholder="Riecht süßlich, hat sich nach 8h verdoppelt…"
				class="border-crust-200 bg-parchment-100 focus:border-ember-500 focus:ring-ember-500/20 w-full rounded-sm border px-3 py-2.5 text-base focus:outline-none focus:ring-4"
			></textarea>
		</div>

		<div class="flex items-center justify-end gap-3 pt-2">
			<button
				type="button"
				on:click={() => (feedTargetId = null)}
				class="text-crust-600 hover:text-crust-700 px-4 py-2.5 text-sm font-medium transition-colors"
			>
				Abbrechen
			</button>
			<button
				type="submit"
				disabled={feeding}
				class="bg-crust-700 text-parchment-50 hover:bg-ember-500 disabled:bg-crust-400 rounded-sm px-5 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed"
			>
				{feeding ? 'Speichert…' : 'Fütterung speichern'}
			</button>
		</div>
	</form>
</Modal>
