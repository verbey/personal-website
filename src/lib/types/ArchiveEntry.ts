import type { TOCEntry } from './TOCEntry.js';

interface ArchiveEntry {
    frontmatter: {
        [key: string]: any;
    };
    content: string;
    slug: string;
    tableOfContents: TOCEntry[];
}

export type { ArchiveEntry };