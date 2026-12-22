<script lang="ts">
	import Header from '#lib/components/Header/Header.svelte';
	import Footer from '#lib/components/Footer/Footer.svelte';

	import '@fontsource/poppins/200.css';
	import '@fontsource/poppins/400.css';
	import '@fontsource/poppins/700.css';
	import '@fontsource/poppins/800.css';

	import '../app.css';

	import { asset } from '$app/paths';
	import { page } from '$app/state';
	import { errorPageMetadata, headTags, SITE_NAME } from '#lib/seo';

	let { children } = $props();
	let seo = $derived(headTags(page.url.pathname, page.error ? errorPageMetadata : page.data.seo));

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
	<title>{seo.title}</title>
	<meta name="description" content={seo.description} />
	<link rel="canonical" href={seo.canonical} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="de_DE" />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:title" content={seo.title} />
	<meta property="og:description" content={seo.description} />
	<meta property="og:url" content={seo.canonical} />
	<meta property="og:image" content={seo.image} />
	<meta property="og:image:alt" content={seo.imageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={seo.title} />
	<meta name="twitter:description" content={seo.description} />
	<meta name="twitter:image" content={seo.image} />
	<meta name="twitter:image:alt" content={seo.imageAlt} />
	{#if page.error}
		<meta name="robots" content="noindex, follow" />
	{/if}

	<link rel="apple-touch-icon" sizes="57x57" href={asset('icons/apple-icon-57x57.png')} />
	<link rel="apple-touch-icon" sizes="60x60" href={asset('icons/apple-icon-60x60.png')} />
	<link rel="apple-touch-icon" sizes="72x72" href={asset('icons/apple-icon-72x72.png')} />
	<link rel="apple-touch-icon" sizes="76x76" href={asset('icons/apple-icon-76x76.png')} />
	<link rel="apple-touch-icon" sizes="114x114" href={asset('icons/apple-icon-114x114.png')} />
	<link rel="apple-touch-icon" sizes="120x120" href={asset('icons/apple-icon-120x120.png')} />
	<link rel="apple-touch-icon" sizes="144x144" href={asset('icons/apple-icon-144x144.png')} />
	<link rel="apple-touch-icon" sizes="152x152" href={asset('icons/apple-icon-152x152.png')} />
	<link rel="apple-touch-icon" sizes="180x180" href={asset('icons/apple-icon-180x180.png')} />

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
			<div class="bg_start h-auto w-full">
				<div
					class="relative isolate z-10 mx-auto flex w-full max-w-[1490px] flex-col items-center justify-center overflow-hidden py-12 xl:py-24"
				>
					<h1
						class="  text-ti_blue_mat flex flex-col text-center
						text-2xl font-bold
						
					
						tracking-wide
						md:text-3xl/7
						 lg:text-4xl/9
						 xl:text-5xl/12"
					>
						<span class="block uppercase">Tanzpädagogik</span>
					</h1>

					<h2
						class="text-ti_blue_mat 3xl:flex-row
						flex
						flex-col
						 gap-x-2
						 pt-2
						 pb-6 text-center text-lg/5 md:text-2xl/7 lg:text-3xl/9 xl:text-4xl/10"
					>
						<span class="relative font-normal">Ob beruflich oder privat – </span>
						<span class="relative font-normal">mach einen Schritt nach vorn!</span>
					</h2>

					<a
						class="bg-ti_blue_accent hover:text-ti_blue_accent
						hover:border-ti_blue_accent relative inline-block
						w-fit rounded-full border-2 border-white
						px-4 py-3 text-center text-xs/4 font-bold tracking-widest
						text-white uppercase transition-all duration-300
						ease-in-out hover:bg-white
						lg:px-8 lg:py-5 lg:text-base/4"
						href="#CONTENT"
						onclick={scrollToContent}
					>
						Jetzt Angebote entdecken
					</a>

					<div
						class="badge absolute right-[4vw] bottom-0 aspect-square w-24 md:w-32 lg:w-48"
						style:background-image={`url('${asset('images/badge.svg')}')`}
					></div>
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
	.badge {
		background-size: cover;
		transform: rotate(9deg);
	}

	.bg_start {
		background: #ffffff;
		background: linear-gradient(-180deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%);
	}
</style>
