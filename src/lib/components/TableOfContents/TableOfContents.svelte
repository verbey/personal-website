<script lang="ts">
    import type { TOCEntry } from "#lib/types/TOCEntry.js";
    import Link from "#lib/components/elements/Link.svelte";

    let {
        entries,
        eyebrow = "The map within",
        heading = "Contents",
    }: {
        entries: TOCEntry[];
        eyebrow?: string;
        heading?: string;
    } = $props();
</script>

{#if entries.length > 0}
    <nav class="tableOfContents" aria-label={heading}>
        <div class="heading">
            <span class="eyebrow">{eyebrow}</span>
            <h2 class="visuallyHidden">{heading}</h2>
        </div>
        <ul>
            {#each entries as entry (entry.id)}
                <li class:subheading={entry.level === 3}>
                    <Link href={`#${entry.id}`}>{entry.label}</Link>
                </li>
            {/each}
        </ul>
    </nav>
{/if}

<style>
    .heading {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 1rem;
    }

    .visuallyHidden {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
        margin: -1px;
    }

    .eyebrow {
        color: var(--text);
        font-size: 0.8rem;
        letter-spacing: 0.1rem;
        text-transform: uppercase;
    }

    ul {
        margin-top: 0.5rem;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        padding-left: var(--text-indent);
    }

    li {
        position: relative;
        padding-left: 0.95rem;
        list-style: none;
        animation: emerge 450ms ease-out backwards;
        animation-delay: calc((sibling-index() - 1) * 55ms);
    }

    li::before {
        position: absolute;
        top: 0.55rem;
        left: 0.05rem;
        width: 0.45rem;
        height: 0.45rem;
        background-color: transparent;
        border: 1px solid var(--accent);
        content: "";
        transform: rotate(45deg);
        transition:
            background-color 180ms ease,
            transform 180ms ease;
    }

    li.subheading {
        margin-left: 1rem;
        padding-left: 0.8rem;
        font-size: 0.92em;
    }

    li.subheading::before {
        top: 0.62rem;
        width: 0.3rem;
        height: 0.3rem;
        border-color: var(--secondary);
    }

    li:hover::before,
    li:focus-within::before {
        background-color: var(--accent);
        transform: rotate(45deg) scale(1.25);
    }

    @keyframes emerge {
        from {
            opacity: 0;
            transform: translateY(0.35rem);
        }

        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        li {
            animation: none;
        }

        li::before {
            transition: none;
        }
    }
</style>
