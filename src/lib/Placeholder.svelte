<script lang="ts">
	export let title: string;
	export let no: string;
	export let description: string = '';
</script>

<main class="mx-auto max-w-4xl px-6 pb-32 pt-12 md:px-10 md:pt-20">
	<a
		href="/"
		class="text-crust-500 hover:text-ember-500 mb-12 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest transition-colors"
	>
		<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.5">
			<path d="M19 12H5M12 19l-7-7 7-7" stroke-linecap="round" stroke-linejoin="round" />
		</svg>
		zurück
	</a>

	<span class="text-crust-400 font-mono text-xs tracking-widest">{no}</span>
	<h1
		class="font-display text-crust-700 mt-3 text-6xl font-light tracking-tight-display md:text-7xl"
		style="font-variation-settings: 'opsz' 144, 'SOFT' 80, 'WONK' 0;"
	>
		{title}
	</h1>

	{#if description}
		<p class="text-crust-600 mt-6 max-w-xl text-lg leading-relaxed">{description}</p>
	{/if}

	<div class="divider-rule my-12"></div>

	<div class="bg-parchment-50 border-crust-200 rounded-sm border p-8 md:p-10">
		<div class="flex items-center gap-2">
			<span class="bg-ember-500 inline-block h-1.5 w-1.5 animate-pulse rounded-full"></span>
			<span class="text-ember-500 font-mono text-xs uppercase tracking-widest"
				>in arbeit</span
			>
		</div>
		<p class="text-crust-600 mt-4 max-w-xl text-base leading-relaxed">
			Diese Sektion entsteht gerade. Die Foundation steht — Datenmodell, Bäckerprozent-Logik
			und IndexedDB sind bereits einsatzbereit. Hier wachsen als Nächstes die Komponenten und
			Workflows.
		</p>
	</div>
</main>
