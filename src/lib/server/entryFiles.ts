import { readdir, readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import matter from 'gray-matter';

export const entriesDirectory = resolve('src/content/entries');

export interface ParsedEntryFile {
    slug: string;
    filePath: string;
    frontmatter: Record<string, any>;
    content: string;
}

export async function readPublishedEntryFiles(): Promise<ParsedEntryFile[]> {
    const files = await readdir(entriesDirectory);

    const parsed = await Promise.all(
        files
            .filter((file) => file.endsWith('.md'))
            .map(async (file) => {
                const filePath = join(entriesDirectory, file);
                const raw = await readFile(filePath, 'utf8');
                const { data, content } = matter(raw);

                const draft = data.draft;
                if (
                    draft !== undefined &&
                    draft !== false &&
                    draft !== 'private' &&
                    draft !== 'public'
                ) {
                    throw new Error(
                        `Invalid "draft" value (${JSON.stringify(draft)}) in ${file}. Expected false, "private", or "public".`
                    );
                }

                if (draft === 'private') {
                    return null;
                }

                return {
                    slug: file.replace(/\.md$/, ''),
                    filePath,
                    frontmatter: data,
                    content
                };
            })
    );

    return parsed.filter((entry): entry is ParsedEntryFile => entry !== null);
}
