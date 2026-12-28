<script lang="ts">
    import type { ArchiveEntry } from "#lib/types/ArchiveEntry.js";
    import EntryList from "#lib/components/EntryList/EntryList.svelte";

    let { data }: { data: { archiveEntries: ArchiveEntry[] } } = $props();
</script>

<EntryList entries={data.archiveEntries} />
