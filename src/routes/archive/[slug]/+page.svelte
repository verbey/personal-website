<script lang="ts">
    import type { ArchiveEntry } from "#lib/types/ArchiveEntry.js";
    import TableOfContents from "#lib/components/TableOfContents/TableOfContents.svelte";
    import { posts } from "virtual:archive-entries";

    let { data }: { data: { entry: ArchiveEntry } } = $props();

    let Post = $derived(posts[data.entry.slug]);
</script>

<svelte:head>
    <title>{data.entry.frontmatter.title}</title>
    {#if data.entry.frontmatter["rss-club"] === true}
        <meta name="robots" content="noindex" />
    {/if}
</svelte:head>

<article class="entry">
    <header class="entryHeader">
        <h1>{data.entry.frontmatter.title}</h1>
        <time datetime={new Date(data.entry.frontmatter.date).toISOString()}>
            Published on {new Date(data.entry.frontmatter.date).toDateString()}.
        </time>
    </header>
    <div class="entryBody">
        <TableOfContents entries={data.entry.tableOfContents} />
        <div class="entryContent">
            {#if Post}
                <Post />
            {/if}
        </div>
    </div>
</article>

<style>
    .entryHeader {
        padding: 1rem;
        background: linear-gradient(
            to right,
            transparent 0%,
            var(--primary) 1%,
            var(--primary) 99%,
            transparent 100%
        );
    }

    .entryContent {
        padding: 1rem 0;
    }

    .entryBody {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .entry {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }
</style>
