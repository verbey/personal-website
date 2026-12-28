import adapter from '@sveltejs/adapter-auto';
import { mdsvex } from 'mdsvex';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeSlug from 'rehype-slug';
import { resolve, sep } from 'node:path';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, type Plugin } from 'vite';
import { entriesDirectory, readPublishedEntryFiles } from './src/lib/server/entryFiles.ts';

const markdownLayout = resolve('src/lib/markdown-layouts/Layout.svelte');
const VIRTUAL_ARCHIVE_ID = 'virtual:archive-entries';
const RESOLVED_VIRTUAL_ARCHIVE_ID = `\0${VIRTUAL_ARCHIVE_ID}`;

/**
 * Exposes a virtual map of non-private markdown entries (excluding `draft: 'private'`) so private drafts never enter Vite bundles.
 */
function publishedArchiveEntriesPlugin(): Plugin {
	return {
		name: 'published-archive-entries',
		resolveId(id) {
			if (id === VIRTUAL_ARCHIVE_ID) {
				return RESOLVED_VIRTUAL_ARCHIVE_ID;
			}
		},
		async load(id) {
			if (id !== RESOLVED_VIRTUAL_ARCHIVE_ID) {
				return;
			}

			const entries = await readPublishedEntryFiles();
			entries.forEach((entry) => this.addWatchFile(entry.filePath));

			const imports = entries
				.map((entry, index) => `import post${index} from ${JSON.stringify(entry.filePath)};`)
				.join('\n');
			const exports = entries
				.map((entry, index) => `\t${JSON.stringify(entry.slug)}: post${index}`)
				.join(',\n');

			return `${imports}\nexport const posts = {\n${exports}\n};\n`;
		},
		configureServer(server) {
			const reloadVirtualEntries = (filePath: string) => {
				const normalized = resolve(filePath);
				if (!normalized.startsWith(`${entriesDirectory}${sep}`) || !normalized.endsWith('.md')) {
					return;
				}
				const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_ARCHIVE_ID);
				if (mod) {
					void server.reloadModule(mod);
				}
			};

			server.watcher.on('add', reloadVirtualEntries);
			server.watcher.on('unlink', reloadVirtualEntries);
			server.watcher.on('change', reloadVirtualEntries);
		}
	};
}

export default defineConfig({
	plugins: [
		publishedArchiveEntriesPlugin(),
		sveltekit({
			extensions: ['.svelte', '.md', '.svx'],
			preprocess: [
				mdsvex({
					extensions: ['.md', '.svx'],
					layout: markdownLayout,
					layoutPropForwarding: 'runes',
					rehypePlugins: [
						rehypeSlug as any,
						[
							rehypeAutolinkHeadings,
							{
								behavior: 'prepend',
								content: { type: 'text', value: '#' },
								properties: { ariaLabel: 'Link to heading', className: ['headingAnchor'] }
							}
						]
					]
				})
			],
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
			// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
			// See https://svelte.dev/docs/kit/adapters for more information about adapters.
			// default options are shown
			adapter: adapter()
		})
	]
});
