<script lang="ts">
	import Logo from '#lib/components/Logo/Logo.svelte';
	import Header from '#lib/components/Header/Header.svelte';
	import Footer from '#lib/components/Footer/Footer.svelte';

	import '@fontsource/poppins/200.css';
	import '@fontsource/poppins/400.css';
	import '@fontsource/poppins/700.css';
	import '@fontsource/poppins/800.css';

	import '../app.css';

	import { asset } from '$app/paths';
	import { page } from '$app/state';
	import { pageMetadata, SITE_NAME } from '#lib/seo';

	let { children } = $props();

	let seo = $derived(pageMetadata(page.url.pathname, page.data.seminar));

	let isHomepage = $derived(page.route.id === '/');

	function scrollToContent(event: MouseEvent) {
		event.preventDefault();

		document.getElementById('CONTENT')?.scrollIntoView({
			behavior: 'smooth',
			block: 'start'
		});
	}
</script>

<svelte:head>
	<title>{seo.title}</title>

	<meta name="description" content={seo.description} />
	<link rel="canonical" href={seo.canonical} />

	<!-- Open Graph -->
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="de_DE" />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:title" content={seo.title} />
	<meta property="og:description" content={seo.description} />
	<meta property="og:url" content={seo.canonical} />
	<meta property="og:image" content={seo.image} />
	<meta property="og:image:alt" content={seo.imageAlt} />

	<!-- Twitter -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={seo.title} />
	<meta name="twitter:description" content={seo.description} />
	<meta name="twitter:image" content={seo.image} />
	<meta name="twitter:image:alt" content={seo.imageAlt} />

	{#if page.status >= 400}
		<meta name="robots" content="noindex, follow" />
	{/if}

	<!-- Apple Touch Icons -->

	<link rel="apple-touch-icon" sizes="57x57" href={asset('icons/apple-icon-57x57.png')} />
	<link rel="apple-touch-icon" sizes="60x60" href={asset('icons/apple-icon-60x60.png')} />
	<link rel="apple-touch-icon" sizes="72x72" href={asset('icons/apple-icon-72x72.png')} />
	<link rel="apple-touch-icon" sizes="76x76" href={asset('icons/apple-icon-76x76.png')} />
	<link rel="apple-touch-icon" sizes="114x114" href={asset('icons/apple-icon-114x114.png')} />
	<link rel="apple-touch-icon" sizes="120x120" href={asset('icons/apple-icon-120x120.png')} />
	<link rel="apple-touch-icon" sizes="144x144" href={asset('icons/apple-icon-144x144.png')} />
	<link rel="apple-touch-icon" sizes="152x152" href={asset('icons/apple-icon-152x152.png')} />
	<link rel="apple-touch-icon" sizes="180x180" href={asset('icons/apple-icon-180x180.png')} />

	<!-- Favicons -->
	<link
		rel="icon"
		type="image/png"
		sizes="192x192"
		href={asset('icons/android-icon-192x192.png')}
	/>

	<link rel="icon" type="image/png" sizes="32x32" href={asset('icons/favicon-32x32.png')} />
	<link rel="icon" type="image/png" sizes="96x96" href={asset('icons/favicon-96x96.png')} />
	<link rel="icon" type="image/png" sizes="16x16" href={asset('icons/favicon-16x16.png')} />

	<link rel="manifest" href={asset('icons/manifest.json')} />

	<meta name="msapplication-TileColor" content="#ffffff" />
	<meta name="msapplication-TileImage" content={asset('icons/ms-icon-144x144.png')} />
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
			<img src={asset('images/bg.svg')} alt="" />
		</div>

		<!-- Hero: nur auf der Startseite -->
		{#if isHomepage}
			<div class="relative isolate z-10 mb-[10vh] h-[70vh] w-full overflow-hidden">
				<!-- Hintergrundbild -->
				<div
					class="pointer-events-none absolute inset-0 z-0 bg-cover bg-no-repeat"
					style:background-image={`url('${asset('hero_start.webp')}')`}
					style:background-position="65% 50%"
					aria-hidden="true"
				></div>

				<!-- Textur / Overlay -->
				<div
					class="overlay pointer-events-none absolute inset-0 z-10 opacity-20"
					style:background-image={`url('${asset('overlay.png')}')`}
					aria-hidden="true"
				></div>

				<!-- Hintergrundverlauf -->
				<div
					class="bggradient_vertical pointer-events-none absolute inset-x-0 bottom-0 z-20 h-3/12"
					aria-hidden="true"
				></div>

				<div
					class="bggradient_horizontal pointer-events-none absolute bottom-0 z-20 h-1/2"
					aria-hidden="true"
				></div>

				<!-- Hero-Inhalt -->
				<div class="absolute inset-0 z-30 flex flex-col">
					<!-- Logo-Bereich -->
					<div class="logo_wrap relative flex h-[25vh]">
						<div class="relative ml-12 flex h-full flex-col items-center justify-center text-white">
							<div class="relative aspect-video h-[40%]">
								<Logo />
							</div>

							<div class="flex h-[20%] items-center">Tanzimpulse bei interKultur</div>

							<img
								class="h-[20%] w-auto"
								src={asset('images/logo_ik_weiss.png')}
								alt="Logo interKultur Bonn"
							/>
						</div>
					</div>

					<!-- Typografie und CTA -->
					<div class="flex grow flex-col items-center justify-center px-6">
						<h1
							class="relative text-center text-3xl font-bold tracking-wide
							text-white uppercase text-shadow-lg
							lg:text-6xl xl:text-7xl"
						>
							Tanz schafft Impulse
						</h1>

						<h2
							class="typo relative pt-3 pb-4 text-center text-lg/5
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
							px-6 py-3 text-xs/4 font-bold tracking-widest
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
		<div id="CONTENT" class="relative z-10">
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
		background-repeat: repeat;
	}

	.bggradient_vertical {
		background: linear-gradient(to top, rgb(45 47 50 / 30%) 0%, rgb(45 47 50 / 0%) 100%);
	}

	.bggradient_horizontal {
		position: absolute;
		top: 0;
		left: 0;
		width: 12%;
		height: 100%;
		background: linear-gradient(top right, rgb(45 47 50 / 20%) 0%, rgb(45 47 50 / 0%) 100%);
	}

	.logo_wrap::before {
		content: '';
		position: absolute;
		inset: 0 auto 0 0;
		width: 15%;
		background-color: rgb(45 47 50 / 25%);
		pointer-events: none;
		filter: blur(2em);
	}

	.typo::before {
		content: '';
		position: absolute;
		top: 20%;
		left: 10%;
		width: 80%;
		height: 60%;
		background-color: rgba(45, 47, 50,0.5);
		pointer-events: none;
		filter: blur(1em);
	}
</style>
