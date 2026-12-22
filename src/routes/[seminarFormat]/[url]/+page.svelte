<script lang="ts">
	import type { PageProps } from './$types';
	import SeminarAnmeldung from '#lib/components/SeminarAnmeldung/SeminarAnmeldung.svelte';
	import SeminarStructuredData from '#lib/components/SeminarStructuredData.svelte';

	let { data }: PageProps = $props();
	let seminar = $derived(data.seminar);
</script>

<SeminarStructuredData {seminar} />
<SeminarAnmeldung {seminar} />
