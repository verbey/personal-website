<script lang="ts" generics="T">
	import type { Snippet } from 'svelte';
	import Button from '#lib/components/elements/Button.svelte';

	let {
		items,
		slide,
		getKey = (_item: T, index: number) => index,
		getSlideId,
		ariaLabel = 'Carousel',
		prevLabel = 'Previous slide',
		nextLabel = 'Next slide',
		class: className
	}: {
		items: readonly T[];
		slide: Snippet<[item: T, index: number]>;
		getKey?: (item: T, index: number) => string | number;
		getSlideId?: (item: T, index: number) => string | undefined;
		ariaLabel?: string;
		prevLabel?: string;
		nextLabel?: string;
		class?: string;
	} = $props();

	let carouselEl: HTMLElement | undefined = $state();
	let activeIndex = $state(0);
	let jsEnabled = $state(false);

	$effect(() => {
		jsEnabled = true;
	});

	$effect(() => {
		if (items.length === 0) {
			activeIndex = 0;
		} else if (activeIndex > items.length - 1) {
			activeIndex = items.length - 1;
		}
	});

	function handleScroll() {
		if (!carouselEl || carouselEl.clientWidth === 0) return;
		activeIndex = Math.round(carouselEl.scrollLeft / carouselEl.clientWidth);
	}

	function handleResize() {
		if (!carouselEl || carouselEl.clientWidth === 0) return;
		carouselEl.scrollTo({
			left: activeIndex * carouselEl.clientWidth,
			behavior: 'auto'
		});
	}

	function scrollToIndex(index: number) {
		if (!carouselEl || items.length === 0) return;
		const clamped = Math.max(0, Math.min(index, items.length - 1));
		activeIndex = clamped;
		carouselEl.scrollTo({
			left: clamped * carouselEl.clientWidth,
			behavior: 'smooth'
		});
	}
</script>

<svelte:window onresize={handleResize} />

{#if items.length > 0}
	<div class={['carouselWrapper', className]}>
		{#if jsEnabled}
			<Button
				class="carouselArrow carouselArrowPrev"
				aria-label={prevLabel}
				disabled={activeIndex === 0}
				onclick={() => scrollToIndex(activeIndex - 1)}
			>
				<svg
					class="arrowIcon"
					viewBox="0 0 24 24"
					width="20"
					height="20"
					fill="currentColor"
					aria-hidden="true"
				>
					<polygon points="16.4,3.8 5.6,12.2 15.9,20.2 13.3,15.6 10.1,12.1 13.9,8.4" />
					<polygon points="18.2,8.1 14.8,12.1 17.8,16.1 16.4,12.2" opacity="0.6" />
				</svg>
			</Button>
		{/if}

		<section
			class="carousel"
			aria-label={ariaLabel}
			aria-roledescription="carousel"
			bind:this={carouselEl}
			onscroll={handleScroll}
		>
			<div class="carouselTrack">
				{#each items as item, index (getKey(item, index))}
					<div class="carouselSlide" id={getSlideId?.(item, index)}>
						{@render slide(item, index)}
					</div>
				{/each}
			</div>
		</section>

		{#if jsEnabled}
			<Button
				class="carouselArrow carouselArrowNext"
				aria-label={nextLabel}
				disabled={activeIndex >= items.length - 1}
				onclick={() => scrollToIndex(activeIndex + 1)}
			>
				<svg
					class="arrowIcon"
					viewBox="0 0 24 24"
					width="20"
					height="20"
					fill="currentColor"
					aria-hidden="true"
				>
					<polygon points="7.8,4.1 18.4,11.8 7.4,19.9 10.6,15.2 13.8,11.9 10.1,8.6" />
					<polygon points="5.9,8.4 9.2,11.9 6.3,15.8 7.6,11.8" opacity="0.6" />
				</svg>
			</Button>
		{/if}
	</div>
{/if}

<style>
	.carouselWrapper {
		position: relative;
		width: 100%;
		min-width: 0;
		margin-top: 1.5rem;
	}

	.carousel {
		width: 100%;
		min-width: 0;
		overflow-x: auto;
		scroll-snap-type: x mandatory;
		scroll-behavior: smooth;
		-webkit-overflow-scrolling: touch;

		scrollbar-width: thin;
		scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
	}

	.carouselTrack {
		display: flex;
		gap: 0;
		padding: 0.5rem 0 1rem;
	}

	.carouselSlide {
		flex: 0 0 100%;
		min-width: 100%;
		scroll-snap-align: start;
		scroll-snap-stop: always;
		scroll-margin-top: 1rem;
	}

	.carouselWrapper :global(.carouselArrow) {
		position: absolute;
		top: 50%;
		transform: translateY(-50%);
		z-index: 2;
		width: 2.5rem;
		height: 2.5rem;
		--dd-button-padding: 0;
	}

	.carouselWrapper :global(.carouselArrowPrev) {
		left: var(--carousel-arrow-offset, -3.25rem);
	}

	.carouselWrapper :global(.carouselArrowNext) {
		right: var(--carousel-arrow-offset, -3.25rem);
	}

	.arrowIcon {
		display: block;
	}

	@media screen and (max-width: 800px) {
		.carouselWrapper :global(.carouselArrow) {
			display: none;
		}
	}

	@media screen and (prefers-reduced-motion: reduce) {
		.carousel {
			scroll-behavior: auto;
		}
	}
</style>
