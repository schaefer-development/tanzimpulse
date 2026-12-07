<script lang="ts">
	import Logo from '$lib/components/Logo/Logo.svelte';
	import Header from '$lib/components/Header/Header.svelte';
	import Footer from '$lib/components/Footer/Footer.svelte';

	import '@fontsource/poppins/200.css';
	import '@fontsource/poppins/400.css';
	import '@fontsource/poppins/700.css';
	import '@fontsource/poppins/800.css';

	import '../app.css';

	import { asset, base } from '$app/paths';
	import { page } from '$app/state';

	let { children } = $props();

	let isHomepage = $derived(page.route.id === '/');

	function scrollToContent(event: MouseEvent) {
		event.preventDefault();

		document.getElementById('CONTENT')?.scrollIntoView({
			behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
				? 'instant'
				: 'smooth',
			block: 'start'
		});
	}
</script>

<svelte:head>
	<meta
		name="description"
		content="Tanzimpulse bieten eine Berufs begleitende Zusatzqualifikation zur Tanzpädagogin / zum Tanzpädagogen an – eine Weiterbildung für LehrerInnen aller Schulformen, für ErzieherInnen, SozialpädagogInnen und alle, die als therapeutisch tätig sind, wie beispielsweise Logopäden, Physiotherapeuten, Tanztherapeuten oder Übungsleiter aus Vereinen, Referenten aus der Erwachsenenbildung, die Tanz in ihre Arbeit einbeziehen."
	/>
	<link rel="apple-touch-icon" sizes="57x57" href="{base}/icons/apple-icon-57x57.png" />
	<link rel="apple-touch-icon" sizes="60x60" href="{base}/icons/apple-icon-60x60.png" />
	<link rel="apple-touch-icon" sizes="72x72" href="{base}/icons/apple-icon-72x72.png" />
	<link rel="apple-touch-icon" sizes="76x76" href="{base}/icons/apple-icon-76x76.png" />
	<link rel="apple-touch-icon" sizes="114x114" href="{base}/icons/apple-icon-114x114.png" />
	<link rel="apple-touch-icon" sizes="120x120" href="{base}/icons/apple-icon-120x120.png" />
	<link rel="apple-touch-icon" sizes="144x144" href="{base}/icons/apple-icon-144x144.png" />
	<link rel="apple-touch-icon" sizes="152x152" href="{base}/icons/apple-icon-152x152.png" />
	<link rel="apple-touch-icon" sizes="180x180" href="{base}/icons/apple-icon-180x180.png" />
	<link rel="icon" type="image/png" sizes="192x192" href="{base}/icons/android-icon-192x192.png" />
	<link rel="icon" type="image/png" sizes="32x32" href="{base}/icons/favicon-32x32.png" />
	<link rel="icon" type="image/png" sizes="96x96" href="{base}/icons/favicon-96x96.png" />
	<link rel="icon" type="image/png" sizes="16x16" href="{base}/icons/favicon-16x16.png" />
	<link rel="manifest" href="{base}/icons/manifest.json" />
	<meta name="msapplication-TleColor" content="#ffffff" />
	<meta name="msapplication-TileImage" content="{base}/icons/ms-icon-144x144.png" />
	<meta name="theme-color" content="#ffffff" />
</svelte:head>

<!-- Layout -->
<div class="flex min-h-screen flex-col">
	<Header />

	<main class="relative isolate grow bg-neutral-100">
		<!-- Dekorativer Seitenhintergrund -->
		<div
			id="BUBBLES"
			class="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-30"
			aria-hidden="true"
		>
			<img src={asset('/images/bg.svg')} alt="" />
		</div>

		<!-- Hero: nur auf der Startseite -->
		{#if isHomepage}
			<div class="bg-ti_blue_mat-dark relative isolate z-10 w-full overflow-hidden">
				<img
					src={asset('/hero_start.webp')}
					alt=""
					fetchpriority="high"
					class="absolute inset-0 h-full w-full object-cover object-[65%_50%]"
				/>
				<div
					class="overlay pointer-events-none absolute inset-0 opacity-20"
					style:background-image={`url('${asset('/overlay.png')}')`}
					aria-hidden="true"
				></div>
				<div class="hero-shading pointer-events-none absolute inset-0" aria-hidden="true"></div>

				<div class="relative flex min-h-[70svh] flex-col">
					<!-- Logo-Bereich -->
					<div class="flex min-h-[9rem] items-center px-6 py-6 sm:px-12">
						<div class="flex flex-col items-center gap-2 text-white">
							<div class="w-28">
								<Logo />
							</div>

							<p class="text-sm">Tanzimpulse bei interKultur</p>

							<img
								class="h-8 w-auto"
								src={asset('/images/logo_ik_weiss.png')}
								alt="Logo interKultur Bonn"
							/>
						</div>
					</div>

					<!-- Typografie und CTA -->
					<div class="flex grow flex-col items-center justify-center px-6 pt-4 pb-12">
						<h1
							class="relative text-center text-3xl font-bold tracking-wide
						text-white uppercase text-shadow-lg
						lg:text-6xl xl:text-7xl"
						>
							Tanz schafft Impulse
						</h1>

						<h2
							class="relative pt-3 pb-4 text-center text-lg/5
						tracking-wide text-white uppercase text-shadow-lg
						lg:pt-3 lg:pb-8 lg:text-xl/6
						xl:pb-6 xl:text-2xl/7"
						>
							<span class="relative inline-block"> Tanzpädagogik – ob beruflich oder privat: </span>

							<span class="relative block"> mach einen Schritt nach vorn </span>
						</h2>

						<a
							class="bg-ti_blue_accent hover:text-ti_blue_accent
						hover:border-ti_blue_accent relative inline-block
						w-fit rounded-full border-2 border-white
						px-6 py-3 text-center text-xs/4 font-bold tracking-widest
						text-white uppercase transition-all duration-300
						ease-in-out hover:bg-white
						lg:px-8 lg:py-5 lg:text-base/4"
							href="#CONTENT"
							onclick={scrollToContent}
						>
							Entdecke jetzt unsere Angebote
						</a>
					</div>
				</div>
			</div>
		{/if}

		<!-- Seiteninhalt -->
		<div id="CONTENT" class="relative z-10 scroll-mt-18">
			<div class="container mx-auto mb-20 px-2 py-16 lg:px-6">
				{@render children()}
			</div>
		</div>
	</main>

	<Footer />
</div>

<style>
	.overlay {
		background-size: 36px 36px;
	}

	.hero-shading {
		background:
			linear-gradient(110deg, rgb(20 26 35 / 65%), transparent 75%),
			linear-gradient(to top, rgb(20 26 35 / 70%), transparent 85%);
	}
</style>
