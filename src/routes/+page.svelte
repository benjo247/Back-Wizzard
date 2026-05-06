<script lang="ts">
	const sections = [
		{
			no: '01',
			title: 'Sauerteig',
			subtitle: 'Anstellgut führen',
			body: 'Mehrere Kulturen verwalten, Fütterungen protokollieren, Reife abschätzen.',
			href: '/sauerteig',
			status: 'in arbeit'
		},
		{
			no: '02',
			title: 'Rezepte',
			subtitle: 'Bäckerprozent rechnet mit',
			body: 'Hydration, Teigausbeute, Skalierung – alles automatisch beim Tippen.',
			href: '/rezepte',
			status: 'in arbeit'
		},
		{
			no: '03',
			title: 'Backjournal',
			subtitle: 'Was, wann, wie gut',
			body: 'Jeden Backtag dokumentieren mit Notizen, Fotos, Variationen.',
			href: '/journal',
			status: 'in arbeit'
		},
		{
			no: '04',
			title: 'Wiki',
			subtitle: 'Glossar, Mehlkunde, Methoden',
			body: 'Autolyse bis Vollkorn-Quellstück – nachschlagen, nicht wegklicken.',
			href: '/wiki',
			status: 'in arbeit'
		}
	];
</script>

<svelte:head>
	<title>Brot — Backen & Sauerteig</title>
</svelte:head>

<main class="mx-auto max-w-6xl px-6 pb-32 pt-12 md:px-10 md:pt-20">
	<!-- Kleine Brot-Marke oben links -->
	<header class="mb-20 flex items-center justify-between md:mb-32">
		<div class="flex items-center gap-3">
			<svg
				viewBox="0 0 40 40"
				class="text-ember-500 h-7 w-7"
				fill="none"
				stroke="currentColor"
				stroke-width="1.6"
			>
				<path
					d="M8 22c0-7 5-12 12-12s12 5 12 12c0 4-2 7-6 8H14c-4-1-6-4-6-8z"
					stroke-linejoin="round"
				/>
				<path d="M14 18l4 4M20 16l4 5M26 18l3 3" stroke-linecap="round" />
			</svg>
			<span class="font-display text-crust-700 text-lg tracking-tight-display">Brot</span>
		</div>
		<span class="text-crust-500 font-mono text-xs uppercase tracking-widest">v 0.1 · pwa</span>
	</header>

	<!-- Hero -->
	<section class="grid grid-cols-12 gap-6 md:gap-10">
		<div class="col-span-12 md:col-span-9 md:col-start-1">
			<p
				class="text-ember-500 mb-6 font-mono text-xs uppercase tracking-[0.25em]"
			>
				· Sauerteig — Kruste — Krume ·
			</p>
			<h1
				class="font-display text-crust-700 text-[clamp(3rem,11vw,9rem)] font-light leading-[0.92] tracking-tight-display"
				style="font-variation-settings: 'opsz' 144, 'SOFT' 80, 'WONK' 1;"
			>
				Mehl,<br />
				Wasser,<br />
				<span class="text-ember-500 italic" style="font-variation-settings: 'opsz' 144, 'SOFT' 100, 'WONK' 1;"
					>Geduld.</span
				>
			</h1>
		</div>

		<div class="col-span-12 mt-6 md:col-span-4 md:col-start-9 md:mt-20">
			<div class="divider-rule mb-6"></div>
			<p class="font-sans text-crust-600 text-base leading-relaxed md:text-lg">
				Eine offline-fähige PWA fürs Brotbacken. Anstellgut führen, Rezepte mit
				Bäckerprozent rechnen, jeden Laib dokumentieren — und nachlesen, was
				eigentlich „Bassinage" bedeutet.
			</p>
		</div>
	</section>

	<!-- Sektionen-Grid -->
	<section class="mt-28 md:mt-40">
		<div class="mb-10 flex items-baseline justify-between">
			<h2
				class="font-display text-crust-700 text-2xl font-medium tracking-tight-display md:text-3xl"
			>
				Was hier wachsen soll
			</h2>
			<span class="text-crust-500 font-mono text-xs uppercase tracking-widest"
				>04 module</span
			>
		</div>

		<ul class="grid grid-cols-1 gap-px bg-crust-200/60 md:grid-cols-2">
			{#each sections as section}
				<li class="bg-parchment-100 group relative">
					<a
						href={section.href}
						class="block px-7 py-10 transition-colors duration-300 hover:bg-parchment-50 md:px-10 md:py-12"
					>
						<div class="flex items-start justify-between gap-6">
							<div class="flex-1">
								<span
									class="text-crust-400 font-mono text-xs tracking-widest"
									>{section.no}</span
								>
								<h3
									class="font-display text-crust-700 mt-2 text-3xl font-medium tracking-tight-display md:text-4xl"
								>
									{section.title}
								</h3>
								<p
									class="font-display text-ember-500 mt-1 text-lg italic"
									style="font-variation-settings: 'opsz' 36, 'SOFT' 80;"
								>
									{section.subtitle}
								</p>
								<p
									class="text-crust-600 mt-4 max-w-md text-sm leading-relaxed md:text-base"
								>
									{section.body}
								</p>
							</div>
							<svg
								viewBox="0 0 24 24"
								class="text-crust-400 group-hover:text-ember-500 mt-2 h-5 w-5 shrink-0 -translate-x-1 transition-all duration-300 group-hover:translate-x-0"
								fill="none"
								stroke="currentColor"
								stroke-width="1.5"
								stroke-linecap="round"
							>
								<path d="M5 12h14M13 5l7 7-7 7" />
							</svg>
						</div>
						<div class="mt-8 flex items-center gap-2">
							<span class="bg-ember-500 inline-block h-1.5 w-1.5 rounded-full"></span>
							<span
								class="text-crust-500 font-mono text-[10px] uppercase tracking-widest"
								>{section.status}</span
							>
						</div>
					</a>
				</li>
			{/each}
		</ul>
	</section>

	<!-- Status Footer -->
	<footer class="mt-32 md:mt-44">
		<div class="divider-rule mb-8"></div>
		<div
			class="text-crust-500 flex flex-col gap-3 font-mono text-xs uppercase tracking-widest md:flex-row md:items-center md:justify-between"
		>
			<span>Lokal · Offline-first · Kein Tracking</span>
			<span>Built with SvelteKit on Vercel</span>
		</div>
	</footer>
</main>
