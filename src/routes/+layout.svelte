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

	const heroFrames = [asset('hero2.webp'), asset('hero4.webp'), asset('hero3.webp')];

	const heroSequence = [0, 1, 2, 1];
	const heroFrameDuration = 2000;

	let heroFrame = $state(0);
	let previousHeroFrame = $state(-1);
	let heroBackground = $state<HTMLDivElement>();

	function scrollToContent(event: MouseEvent) {
		event.preventDefault();

		document.getElementById('CONTENT')?.scrollIntoView({
			behavior: 'smooth',
			block: 'start'
		});
	}

	$effect(() => {
		const background = heroBackground;
		if (!background) return;

		const images = Array.from(background.querySelectorAll('img'));
		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

		let loaded = false;
		let disposed = false;
		let timer: number | undefined;
		let step = 0;

		function stop() {
			window.clearInterval(timer);
			timer = undefined;
		}

		function updatePlayback() {
			stop();

			if (reducedMotion.matches) {
				step = 0;
				heroFrame = 0;
				previousHeroFrame = -1;
				return;
			}

			if (!loaded || document.hidden) return;

			timer = window.setInterval(() => {
				previousHeroFrame = heroSequence[step];
				step = (step + 1) % heroSequence.length;
				heroFrame = heroSequence[step];
			}, heroFrameDuration);
		}

		reducedMotion.addEventListener('change', updatePlayback);
		document.addEventListener('visibilitychange', updatePlayback);

		// Erst abspielen, wenn alle vier Bilder angezeigt werden können.
		void Promise.all(images.map((image) => image.decode())).then(
			() => {
				if (disposed) return;
				loaded = true;
				updatePlayback();
			},
			() => {
				// Bei einem Ladefehler bleibt das erste Bild sichtbar.
			}
		);

		return () => {
			disposed = true;
			stop();
			reducedMotion.removeEventListener('change', updatePlayback);
			document.removeEventListener('visibilitychange', updatePlayback);
			heroFrame = 0;
			previousHeroFrame = -1;
		};
	});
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

	{#if page.status >= 400}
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

<div class="flex min-h-screen flex-col justify-between">
	<Header />

	<main class="relative top-0 mb-auto h-auto bg-neutral-100">
		<div id="BUBBLES" class="absolute z-0 h-full w-full overflow-hidden opacity-30">
			<img src={asset('images/bg.svg')} alt="" />
		</div>

		{#if page.route.id !== '/'}
			<div class="relative mx-auto flex w-full max-w-7xl gap-32 py-12">
				<div class="text-ti_blue_mat w-56">
					<Logo />
					<span class="w-full py-4 text-center text-xs tracking-wider uppercase"
						>Tanzimpulse bei Interkultur</span
					>
				</div>
				<div class="w-56">
					<img
						class=" relative mx-auto w-full"
						src={asset('images/logo_ik.png')}
						alt="Logo interKultur Bonn"
					/>
				</div>
			</div>
		{:else}
			<div class="relative mb-[10vh] h-[70vh] w-full overflow-hidden">
				<div
					class="hero-frames absolute -mt-[1%] -ml-[2%] h-[106%] w-[104%] blur"
					bind:this={heroBackground}
					aria-hidden="true"
				>
					{#each heroFrames as src, index (src)}
						<img
							{src}
							alt=""
							width="1500"
							height="1000"
							fetchpriority={index === 0 ? 'high' : 'auto'}
							class:active={index === heroFrame}
							class:previous={index === previousHeroFrame}
							class:fade-in={index === heroFrame && previousHeroFrame !== -1}
						/>
					{/each}

					<div
						class="from-ti_blue_accent/0 to-bg-white absolute top-0 left-0 z-50 h-full w-full bg-gradient-to-br"
					></div>
				</div>

				<!--- ----->

				<div class="absolute top-0 left-0 flex h-[60vh] w-full">
					<div class="left flex w-72 justify-center">
						<div class="relative top-12 flex w-48 flex-col text-white">
							<div class="w-full"><Logo /></div>
							<span class="w-full py-4 text-center text-xs tracking-wider uppercase"
								>Tanzimpulse bei Interkultur</span
							>
							<img
								class=" relative mx-auto w-6/12"
								src={asset('images/logo_ik_weiss.png')}
								alt="Logo interKultur Bonn"
							/>
						</div>
					</div>
					<div class="center grow">
						<div
							class="logo relative mx-auto flex h-[60vh] w-full max-w-[96rem] flex-col items-center justify-center tracking-wide"
						>
							<h1
								class="relative text-5xl font-bold tracking-wide text-white uppercase text-shadow-lg lg:text-7xl"
							>
								Tanz schafft Impulse
							</h1>
							<h2
								class="relative text-2xl tracking-wide text-white uppercase text-shadow-lg lg:text-3xl"
							>
								Egal ob beruflich oder privat – mach einen Tanzschritt nach vorn
							</h2>
							<a
								class="bg-ti_blue_accent hover:bg-ti_blue_accent-dark hover:text-ti_blue_accent hover:border-ti_blue_accent relative mt-16 inline-block w-fit rounded-full border-2 border-white px-8 py-4 font-bold text-white uppercase transition-all duration-300 ease-in-out hover:bg-white"
								href="#CONTENT"
								onclick={scrollToContent}
							>
								Entdecke jetzt unsere Angebote
							</a>
						</div>
					</div>
					<div class="right w-72"></div>
				</div>
			</div>

			<!--- ----->
		{/if}

		<div id="CONTENT">
			<div class="relative container mx-auto mb-20 p-12 px-2 lg:px-6">
				{@render children()}
			</div>
		</div>
	</main>

	<Footer />
</div>

<style>
	.hero-frames {
		pointer-events: none;
		isolation: isolate;
	}

	.hero-frames img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 0%;
		opacity: 0;
	}

	.hero-frames img.previous {
		z-index: 1;
		opacity: 1;
	}

	.hero-frames img.active {
		z-index: 2;
		opacity: 1;
	}

	.hero-frames img.fade-in {
		animation: hero-fade-in 2000ms ease-in-out;
	}
	@keyframes hero-fade-in {
		from {
			opacity: 0;
		}

		to {
			opacity: 1;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.hero-frames img.fade-in {
			animation: none;
		}
	}
</style>
