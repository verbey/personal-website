import wishlistData from '#lib/data/wishlist.json';
import type { TOCEntry } from '#lib/types/TOCEntry.js';
import type { WishlistEntry } from '#lib/types/WishlistEntry.js';

export const prerender = true;

function slugify(text: string): string {
	return text
		.toLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, '-')
		.replace(/^-+|-+$/g, '');
}

export const load = async () => {
	const rawEntries = wishlistData as WishlistEntry[];

	const entries = rawEntries.map((entry) => ({
		...entry,
		id: slugify(entry.title)
	}));

	const tocEntries: TOCEntry[] = entries.map((entry) => ({
		id: entry.id,
		label: entry.title,
		level: 2
	}));

	return { entries, tocEntries };
};
