<script lang="ts">
	import { getSeminarEventData } from '$lib/helpers';

	let { seminar }: { seminar: Seminar } = $props();
	let event = $derived(getSeminarEventData(seminar));
</script>

<div itemscope itemtype="https://schema.org/Event">
	<meta itemprop="name" content={event.name} />
	{#if event.startDate}
		<meta itemprop="startDate" content={event.startDate} />
	{/if}
	{#if event.endDate}
		<meta itemprop="endDate" content={event.endDate} />
	{/if}
	<link itemprop="eventAttendanceMode" href="https://schema.org/OfflineEventAttendanceMode" />
	<link itemprop="eventStatus" href="https://schema.org/EventScheduled" />

	{#if event.venueAddress}
		<div itemprop="location" itemscope itemtype="https://schema.org/Place">
			<meta itemprop="name" content={event.venueAddress} />
			<div itemprop="address" itemscope itemtype="https://schema.org/PostalAddress">
				<meta itemprop="streetAddress" content={event.venueAddress} />
				<meta itemprop="addressCountry" content="DE" />
			</div>
		</div>
	{/if}

	{#if event.imageUrl}
		<link itemprop="image" href={event.imageUrl} />
	{/if}
	<meta itemprop="description" content={event.description} />

	<div itemprop="offers" itemscope itemtype="https://schema.org/Offer">
		<link itemprop="url" href={event.bookingUrl} />
		{#if event.price !== undefined}
			<meta itemprop="price" content={event.price} />
		{/if}
		<meta itemprop="priceCurrency" content="EUR" />
		<link itemprop="availability" href="https://schema.org/InStock" />
	</div>

	<div itemprop="performer" itemscope itemtype="https://schema.org/PerformingGroup">
		<meta itemprop="name" content={event.performerName} />
	</div>

	<div itemprop="organizer" itemscope itemtype="https://schema.org/Organization">
		<meta itemprop="name" content="TANZIMPULSE – Institut für Tanzpädagogik" />
		<link itemprop="url" href="https://tanzimpulse.de/" />
	</div>
</div>
