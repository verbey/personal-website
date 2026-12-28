import { error } from "@sveltejs/kit";
import { getArchiveEntries } from "#lib/server/entries.js";

export const prerender = true;

export const entries = async () => {
    const archiveEntries = await getArchiveEntries({
        includeRssClub: true,
        publicDrafts: "include",
    });
    return archiveEntries.map((entry) => ({ slug: entry.slug }));
};

export const load = async ({ params }) => {
    const entry = (
        await getArchiveEntries({
            includeRssClub: true,
            publicDrafts: "include",
        })
    ).find((archiveEntry) => archiveEntry.slug === params.slug);

    if (!entry) {
        error(404, "Entry not found");
    }

    return { entry };
};
