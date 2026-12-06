<script lang="ts">
	import type { WishlistEntry } from "#lib/types/WishlistEntry.js";
	import type { TOCEntry } from "#lib/types/TOCEntry.js";
	import TableOfContents from "#lib/components/TableOfContents/TableOfContents.svelte";
	import Carousel from "#lib/components/Carousel/Carousel.svelte";
	import Link from "#lib/components/elements/Link.svelte";

	let {
		data,
	}: {
		data: {
			entries: (WishlistEntry & { id: string })[];
			tocEntries: TOCEntry[];
		};
	} = $props();

	function formatPrice(price: number): string {
		return price.toLocaleString("uk-UA") + " ₴";
	}
</script>

<svelte:head>
	<title>Список бажань</title>
</svelte:head>

<h1 class="pageTitle">Список бажань</h1>

{#if data.entries.length > 0}
	<TableOfContents
		entries={data.tocEntries}
		eyebrow="Перелік бажань"
		heading="Зміст"
	/>

	<Carousel
		items={data.entries}
		getKey={(entry) => entry.id}
		getSlideId={(entry) => entry.id}
		ariaLabel="Бажані речі"
		prevLabel="Попередній запис"
		nextLabel="Наступний запис"
	>
		{#snippet slide(entry)}
			<article class="card">
				<div class="cardImageWrap">
					<img src={entry.img} alt={entry.title} loading="lazy" />
				</div>
				<div class="cardBody">
					<h2 class="cardTitle">
						{#if entry.url}
							<Link href={entry.url}>{entry.title}</Link>
						{:else}
							{entry.title}
						{/if}
					</h2>
					{#if entry.description}
						<p class="cardDescription">{entry.description}</p>
					{/if}
					{#if entry["bargain-price"] != null}
						<p class="cardPrice">
							<span class="priceLabel">Хороша ціна:</span>
							{formatPrice(entry["bargain-price"])}
						</p>
					{/if}
					{#if entry["store-url"]}
						<p class="cardStore">
							<Link href={entry["store-url"]}>
								Перейти до магазину
							</Link>
						</p>
					{/if}
				</div>
			</article>
		{/snippet}
	</Carousel>
{:else}
	<p>Список порожній — нічого не бажаю... поки що.</p>
{/if}

<style>
	.pageTitle {
		font-size: 1.6rem;
		margin-bottom: 0.5rem;
	}

	.card {
		display: flex;
		flex-direction: column;
		background: linear-gradient(
			to bottom,
			transparent 0%,
			var(--secondary) 4%,
			var(--secondary) 96%,
			transparent 100%
		);
		border-radius: 2px;
		overflow: hidden;
	}

	.cardImageWrap {
		width: 100%;
		aspect-ratio: 16 / 10;
		max-height: 540px;
		overflow: hidden;
		background: var(--secondary);
	}

	.cardImageWrap img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}

	.cardBody {
		padding: 1.5rem 2rem;
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		flex: 1;
	}

	.cardTitle {
		font-size: 1.5rem;
	}

	.cardDescription {
		font-size: 1.05rem;
		text-indent: 0;
		color: color-mix(in srgb, var(--text), transparent 20%);
	}

	.cardPrice {
		font-size: 1.2rem;
		font-weight: bold;
		text-indent: 0;
		margin-top: auto;
	}

	.priceLabel {
		font-weight: normal;
		font-size: 0.95rem;
		color: color-mix(in srgb, var(--text), transparent 35%);
	}

	.cardStore {
		font-size: 0.95rem;
		text-indent: 0;
	}

	@media screen and (max-width: 1300px) {
		.cardImageWrap {
			max-height: 440px;
		}

		.cardBody {
			padding: 1.25rem 1.5rem;
			gap: 0.55rem;
		}

		.cardTitle {
			font-size: 1.35rem;
		}

		.cardDescription {
			font-size: 1rem;
		}

		.cardPrice {
			font-size: 1.1rem;
		}
	}

	@media screen and (max-width: 800px) {
		.cardImageWrap {
			aspect-ratio: 4 / 3;
			max-height: 360px;
		}

		.cardBody {
			padding: 1rem 1.25rem;
			gap: 0.45rem;
		}

		.cardTitle {
			font-size: 1.2rem;
		}

		.cardDescription {
			font-size: 0.95rem;
		}

		.cardPrice {
			font-size: 1.05rem;
		}

		.priceLabel,
		.cardStore {
			font-size: 0.9rem;
		}
	}

	@media screen and (max-width: 520px) {
		.cardImageWrap {
			max-height: 280px;
		}

		.cardBody {
			padding: 0.85rem 1rem;
			gap: 0.4rem;
		}

		.cardTitle {
			font-size: 1.1rem;
		}

		.cardDescription {
			font-size: 0.9rem;
		}

		.cardPrice {
			font-size: 1rem;
		}

		.priceLabel,
		.cardStore {
			font-size: 0.85rem;
		}
	}

	@media screen and (max-width: 420px) {
		.cardImageWrap {
			max-height: 220px;
		}

		.cardBody {
			padding: 0.75rem;
		}

		.cardTitle {
			font-size: 1rem;
		}

		.cardDescription {
			font-size: 0.85rem;
		}

		.cardPrice {
			font-size: 0.95rem;
		}
	}
</style>
