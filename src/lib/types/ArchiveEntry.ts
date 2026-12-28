import type { TOCEntry } from './TOCEntry.js';

interface ArchiveEntryFrontmatter {
    title: string;
    description: string;
    date: string | Date;
    updated?: string | Date;
    tags?: string[];
    draft?: false | 'private' | 'public';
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