import type { TOCEntry } from './TOCEntry.js';

interface ArchiveEntryFrontmatter {
    title: string;
    description: string;
    date: string | Date;
    tags?: string[];
    draft?: boolean;
    'rss-club'?: boolean;
    [key: string]: any;
}

interface ArchiveEntry {
    frontmatter: ArchiveEntryFrontmatter;
    content: string;
    slug: string;
    tableOfContents: TOCEntry[];
}

export type { ArchiveEntry, ArchiveEntryFrontmatter };