<script lang="ts">
	export let title = '';
	export let description = '';
</script>

<div
	class="bg-parchment-50 border-crust-200 flex flex-col items-center rounded-sm border border-dashed px-8 py-16 text-center md:py-24"
>
	<svg
		viewBox="0 0 80 80"
		class="text-crust-300 mb-6 h-16 w-16"
		fill="none"
		stroke="currentColor"
		stroke-width="1.5"
	>
		<path
			d="M16 44c0-14 11-24 24-24s24 10 24 24c0 8-4 14-12 16H28c-8-2-12-8-12-16z"
			stroke-linejoin="round"
		/>
		<path d="M28 36l8 8M40 32l8 10M52 36l6 6" stroke-linecap="round" />
	</svg>

	<h3
		class="font-display text-crust-700 text-3xl font-medium tracking-tight-display"
		style="font-variation-settings: 'opsz' 36, 'SOFT' 80;"
	>
		{title}
	</h3>
	{#if description}
		<p class="text-crust-600 mt-3 max-w-sm text-base leading-relaxed">{description}</p>
	{/if}

	<div class="mt-8">
		<slot />
	</div>
</div>
