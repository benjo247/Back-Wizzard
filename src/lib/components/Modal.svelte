<script lang="ts">
	import { createEventDispatcher, onMount, onDestroy } from 'svelte';

	export let open = false;
	export let title = '';

	const dispatch = createEventDispatcher<{ close: void }>();

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape' && open) {
			dispatch('close');
		}
	}

	function close() {
		dispatch('close');
	}

	let originalOverflow = '';

	$: if (typeof document !== 'undefined') {
		if (open) {
			originalOverflow = document.body.style.overflow;
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = originalOverflow;
		}
	}

	onMount(() => {
		window.addEventListener('keydown', handleKeydown);
	});

	onDestroy(() => {
		if (typeof window !== 'undefined') {
			window.removeEventListener('keydown', handleKeydown);
		}
		if (typeof document !== 'undefined') {
			document.body.style.overflow = '';
		}
	});
</script>

{#if open}
	<!-- svelte-ignore a11y-click-events-have-key-events -->
	<!-- svelte-ignore a11y-no-static-element-interactions -->
	<div
		class="fixed inset-0 z-50 flex items-end justify-center bg-crust-700/40 backdrop-blur-sm md:items-center"
		on:click={close}
		on:keydown={handleKeydown}
		role="presentation"
	>
		<!-- svelte-ignore a11y-click-events-have-key-events -->
		<!-- svelte-ignore a11y-no-static-element-interactions -->
		<!-- svelte-ignore a11y-no-noninteractive-element-interactions -->
		<div
			class="bg-parchment-50 border-crust-200 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-lg border md:rounded-lg"
			on:click|stopPropagation
			role="dialog"
			aria-modal="true"
			aria-label={title}
		>
			<div class="border-crust-200 flex items-center justify-between border-b px-6 py-5">
				<h2
					class="font-display text-crust-700 text-2xl font-medium tracking-tight-display"
				>
					{title}
				</h2>
				<button
					type="button"
					on:click={close}
					class="text-crust-500 hover:text-crust-700 -mr-2 p-2 transition-colors"
					aria-label="Schließen"
				>
					<svg
						viewBox="0 0 24 24"
						class="h-5 w-5"
						fill="none"
						stroke="currentColor"
						stroke-width="1.5"
						stroke-linecap="round"
					>
						<path d="M6 6l12 12M18 6l-12 12" />
					</svg>
				</button>
			</div>

			<div class="px-6 py-6">
				<slot />
			</div>
		</div>
	</div>
{/if}
