import type { ArchiveEntry, ArchiveEntryFrontmatter } from '#lib/types/ArchiveEntry.js';
import { readPublishedEntryFiles } from '#lib/server/entryFiles.js';
import { getTableOfContents } from '#lib/server/markdown.js';

export interface GetArchiveEntriesOptions {
    includeRssClub?: boolean;
}

export async function getArchiveEntries(
    options: GetArchiveEntriesOptions = {}
): Promise<ArchiveEntry[]> {
    const { includeRssClub = false } = options;
    const files = await readPublishedEntryFiles();

    return files
        .filter((file) => includeRssClub || file.frontmatter['rss-club'] !== true)
        .map((file) => ({
            frontmatter: file.frontmatter as ArchiveEntryFrontmatter,
            content: file.content,
            slug: file.slug,
            tableOfContents: getTableOfContents(file.content)
        }))
        .sort(
            (first, second) =>
                new Date(second.frontmatter.date).getTime() -
                new Date(first.frontmatter.date).getTime()
        );
}
