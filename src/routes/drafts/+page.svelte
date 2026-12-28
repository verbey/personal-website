<script lang="ts">
    import type { ArchiveEntry } from "#lib/types/ArchiveEntry.js";
    import EntryList from "#lib/components/EntryList/EntryList.svelte";

    let { data }: { data: { draftEntries: ArchiveEntry[] } } = $props();
</script>

<svelte:head>
    <title>Drafts</title>
    <meta name="robots" content="noindex" />
</svelte:head>

<section class="draftsPage">
    <header class="draftsHeader">
        <h1>Public Drafts</h1>
        <p class="draftsIntro">
            Unfinished posts shared early. Content here may be incomplete or
            change significantly before moving to the archive.
        </p>
    </header>
    <EntryList
        entries={data.draftEntries}
        emptyMessage="No public drafts are available right now."
    />
</section>

<style>
    .draftsPage {
        display: flex;
        flex-direction: column;
        gap: 2rem;
    }

    .draftsHeader {
        padding: 1rem;
        background: linear-gradient(
            to right,
            transparent 0%,
            var(--primary) 1%,
            var(--primary) 99%,
            transparent 100%
        );
    }

    .draftsIntro {
        margin: 0;
        text-indent: 0;
    }
</style>
