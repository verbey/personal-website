<script lang="ts">
    import type { Snippet } from "svelte";

    let {
        label,
        ariaLabel,
        children,
    }: {
        label?: string;
        ariaLabel?: string;
        children: Snippet;
    } = $props();
</script>

<aside class="info" role="note" aria-label={ariaLabel ?? label}>
    {#if label}
        <p class="infoLabel">{label}</p>
    {/if}
    <div class="infoContent">
        {@render children()}
    </div>
</aside>

<style>
    .info {
        padding: 1rem;
        background: linear-gradient(
            to right,
            transparent 0%,
            var(--secondary) 1%,
            var(--secondary) 99%,
            transparent 100%
        );
    }

    .infoLabel {
        font-weight: 800;
        text-indent: 0;
        letter-spacing: 0.2rem;
        text-transform: uppercase;
        color: var(--text);
    }

    .infoContent :global(p) {
        margin: 0;
        text-indent: 0;
    }

    .infoContent :global(p + p) {
        margin-top: 0.5rem;
    }
</style>
