import type { ArchiveEntry, ArchiveEntryFrontmatter } from '#lib/types/ArchiveEntry.js';
import { readPublishedEntryFiles } from '#lib/server/entryFiles.js';
import { getTableOfContents } from '#lib/server/markdown.js';

export interface GetArchiveEntriesOptions {
    includeRssClub?: boolean;
    publicDrafts?: 'exclude' | 'include' | 'only';
}

export async function getArchiveEntries(
    options: GetArchiveEntriesOptions = {}
): Promise<ArchiveEntry[]> {
    const { includeRssClub = false, publicDrafts = 'exclude' } = options;
    const files = await readPublishedEntryFiles();

    return files
        .filter((file) => {
            const isPublicDraft = file.frontmatter.draft === 'public';
            const isRssClub = file.frontmatter['rss-club'] === true;

            if (publicDrafts === 'exclude' && isPublicDraft) {
                return false;
            }
            if (publicDrafts === 'only' && !isPublicDraft) {
                return false;
            }
            if (!includeRssClub && isRssClub) {
                return false;
            }
            return true;
        })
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
