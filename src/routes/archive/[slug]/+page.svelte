<script lang="ts">
    import type { ArchiveEntry } from "#lib/types/ArchiveEntry.js";
    import TableOfContents from "#lib/components/TableOfContents/TableOfContents.svelte";
    import { posts } from "virtual:archive-entries";

    let { data }: { data: { entry: ArchiveEntry } } = $props();

    let Post = $derived(posts[data.entry.slug]);
    let isPublicDraft = $derived(data.entry.frontmatter.draft === "public");
    let shouldNoIndex = $derived(
        isPublicDraft || data.entry.frontmatter["rss-club"] === true,
    );
    let entryDate = $derived(new Date(data.entry.frontmatter.date));
    let updatedDate = $derived.by(() => {
        const raw = data.entry.frontmatter.updated;
        if (!raw) return null;
        const parsed = new Date(raw);
        return Number.isNaN(parsed.getTime()) ? null : parsed;
    });
</script>

<svelte:head>
    <title>
        {isPublicDraft
            ? `[Draft] ${data.entry.frontmatter.title}`
            : data.entry.frontmatter.title}
    </title>
    {#if shouldNoIndex}
        <meta name="robots" content="noindex" />
    {/if}
</svelte:head>

<article class="entry">
    <header class="entryHeader">
        <h1>{data.entry.frontmatter.title}</h1>
        {#if isPublicDraft}
            <p class="entryMeta">
                Drafted on
                <time datetime={entryDate.toISOString()}>
                    {entryDate.toDateString()}
                </time>.
                {#if updatedDate}
                    Last updated on
                    <time datetime={updatedDate.toISOString()}>
                        {updatedDate.toDateString()}
                    </time>.
                {/if}
            </p>
        {:else}
            <time datetime={entryDate.toISOString()}>
                Published on {entryDate.toDateString()}.
            </time>
        {/if}
    </header>
    {#if isPublicDraft}
        <aside class="draftBanner" role="note" aria-label="Draft notice">
            <p class="draftBannerLabel">Work in progress</p>
            <p class="draftBannerText">
                This post is a public draft. Thoughts may be incomplete,
                unpolished, or change substantially before publication.
            </p>
        </aside>
    {/if}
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

    .entryMeta {
        margin: 0;
        text-indent: 0;
    }

    .draftBanner {
        padding: 1rem;
        background: linear-gradient(
            to right,
            transparent 0%,
            var(--secondary) 1%,
            var(--secondary) 99%,
            transparent 100%
        );
    }

    .draftBannerLabel {
        margin: 0 0 0.25rem 0;
        text-indent: 0;
        font-size: 0.8rem;
        letter-spacing: 0.1rem;
        text-transform: uppercase;
        color: var(--text);
    }

    .draftBannerText {
        margin: 0;
        text-indent: 0;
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
