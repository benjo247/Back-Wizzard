<script lang="ts">
	import type { SourdoughStarter, FeedingRecord } from '$lib/types';
	import {
		hoursSince,
		starterStatus,
		statusLabel,
		statusDotColor,
		starterTypeLabel,
		timeAgo
	} from '$lib/format';
	import { createEventDispatcher } from 'svelte';

	export let starter: SourdoughStarter;
	export let lastFeeding: FeedingRecord | undefined;

	const dispatch = createEventDispatcher<{ feed: string; deactivate: string }>();

	$: hours = lastFeeding ? hoursSince(lastFeeding.timestamp) : null;
	$: status = starterStatus(hours);
	$: isHungry = status === 'hungry' || status === 'unfed';
</script>

<article
	class="bg-parchment-50 border-crust-200 hover:border-crust-300 group relative rounded-sm border p-6 transition-all md:p-8"
>
	<div class="flex items-start justify-between gap-4">
		<div class="min-w-0 flex-1">
			<div class="flex items-center gap-2">
				<span class="text-crust-400 font-mono text-[10px] uppercase tracking-widest">
					{starterTypeLabel(starter.type)} · {starter.hydration}% TA
				</span>
			</div>
			<h3
				class="font-display text-crust-700 mt-2 truncate text-3xl font-medium tracking-tight-display"
				style="font-variation-settings: 'opsz' 36, 'SOFT' 80;"
			>
				{starter.name}
			</h3>

			<div class="mt-4 flex items-center gap-2">
				<span class="inline-block h-2 w-2 rounded-full {statusDotColor(status)}"></span>
				<span class="text-crust-600 font-mono text-xs uppercase tracking-widest">
					{statusLabel(status)}
				</span>
			</div>

			{#if lastFeeding}
				<p class="text-crust-500 mt-2 text-sm">
					Zuletzt gefüttert {timeAgo(lastFeeding.timestamp)}
				</p>
			{:else}
				<p class="text-crust-500 mt-2 text-sm italic">Noch keine Fütterung erfasst</p>
			{/if}

			{#if starter.notes}
				<p class="text-crust-600 mt-3 max-w-md text-sm leading-relaxed">{starter.notes}</p>
			{/if}
		</div>
	</div>

	<div class="mt-6 flex items-center gap-3">
		<button
			type="button"
			on:click={() => dispatch('feed', starter.id)}
			class="bg-crust-700 text-parchment-50 hover:bg-ember-500 inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-sm font-medium transition-colors {isHungry
				? 'bg-ember-500 hover:bg-ember-600'
				: ''}"
		>
			<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.6">
				<path
					d="M12 5v14M5 12h14"
					stroke-linecap="round"
				/>
			</svg>
			Füttern
		</button>
	</div>
</article>
