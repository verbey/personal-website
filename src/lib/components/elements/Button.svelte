<script lang="ts">
	import type { Snippet } from "svelte";
	import type { HTMLButtonAttributes } from "svelte/elements";

	let {
		type = "button",
		class: className,
		children,
		...attributes
	}: HTMLButtonAttributes & {
		class?: string;
		children: Snippet;
	} = $props();
</script>

<button {type} class={["ddButton", className]} {...attributes}>
	<span class="ddBody" aria-hidden="true">
		<span class="ddShadow ddShadowNormal"></span>
		<span class="ddShadow ddShadowHover"></span>
		<span class="ddFrame"></span>
		<span class="ddFace"></span>
	</span>
	<span class="ddContent">
		{@render children()}
	</span>
</button>

<style>
	.ddButton {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0;
		border: 0;
		background: transparent;
		color: var(--text);
		font: inherit;
		line-height: 1;
		cursor: pointer;
		isolation: isolate;
		overflow: visible;
	}

	.ddBody {
		position: absolute;
		inset: 0;
		z-index: -1;
		pointer-events: none;
		transform: rotate(-0.7deg);
		transition: transform 140ms ease;
	}

	.ddShadow {
		position: absolute;
		inset: 0;
		clip-path: polygon(
			calc(0% + 3px) 1px,
			58% 0px,
			calc(100% - 5px) 0px,
			calc(100% - 1px) calc(0% + 4px),
			100% 47%,
			calc(100% - 1px) calc(100% - 5px),
			calc(100% - 3px) 100%,
			34% calc(100% - 1px),
			calc(0% + 4px) 100%,
			0px calc(100% - 3px),
			1px 61%,
			0px calc(0% + 4px)
		);
		transition:
			opacity 180ms ease,
			transform 140ms ease;
	}

	.ddShadowNormal {
		background: linear-gradient(42deg, var(--secondary), var(--background));
		transform: translate(2.5px, 3px);
		opacity: 0.7;
	}

	.ddShadowHover {
		background: linear-gradient(
			42deg,
			var(--primary) 0%,
			var(--primary) 65%,
			var(--accent) 100%
		);
		transform: translate(3px, 3.5px);
		opacity: 0;
	}

	.ddFrame {
		position: absolute;
		inset: 0;
		clip-path: polygon(
			calc(0% + 4px) 0px,
			44% 1px,
			calc(100% - 3px) 0px,
			calc(100% - 1px) calc(0% + 5px),
			100% 62%,
			calc(100% - 1px) calc(100% - 3px),
			calc(100% - 5px) 100%,
			38% calc(100% - 1px),
			calc(0% + 3px) calc(100% - 1px),
			0px calc(100% - 4px),
			1px 41%,
			0px calc(0% + 3px)
		);
		background: color-mix(in srgb, var(--text) 18%, var(--secondary));
		transition: background-color 180ms ease;
	}

	.ddFace {
		position: absolute;
		inset: 2px;
		clip-path: polygon(
			calc(0% + 3px) 1px,
			57% 0px,
			calc(100% - 4px) 1px,
			100% calc(0% + 3px),
			calc(100% - 1px) 36%,
			calc(100% - 1px) calc(100% - 4px),
			calc(100% - 3px) 100%,
			63% calc(100% - 1px),
			calc(0% + 4px) 100%,
			1px calc(100% - 3px),
			0px 58%,
			1px calc(0% + 4px)
		);
		background: var(--background);
		transition: background-color 180ms ease;
	}

	.ddContent {
		position: relative;
		z-index: 1;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		padding: var(--dd-button-padding, 0.45rem 0.9rem);
		transform: rotate(-0.7deg);
		transition: transform 140ms ease;
	}

	.ddButton:not(:disabled):hover .ddShadowNormal,
	.ddButton:not(:disabled):focus-visible .ddShadowNormal {
		opacity: 0;
	}

	.ddButton:not(:disabled):hover .ddShadowHover,
	.ddButton:not(:disabled):focus-visible .ddShadowHover {
		opacity: 0.8;
	}

	.ddButton:not(:disabled):hover .ddFrame,
	.ddButton:not(:disabled):focus-visible .ddFrame {
		background: color-mix(in srgb, var(--primary) 70%, var(--accent));
	}

	.ddButton:not(:disabled):hover .ddFace,
	.ddButton:not(:disabled):focus-visible .ddFace {
		background: color-mix(in srgb, var(--primary) 30%, var(--secondary));
	}

	.ddButton:focus-visible {
		outline: 2px solid color-mix(in srgb, var(--primary) 55%, var(--accent));
		outline-offset: 4px;
	}

	.ddButton:not(:disabled):active .ddBody,
	.ddButton:not(:disabled):active .ddContent {
		transform: rotate(-0.7deg) translate(1.5px, 1.5px);
	}

	.ddButton:not(:disabled):active .ddShadowHover {
		transform: translate(1.5px, 2px);
	}

	.ddButton:disabled {
		opacity: 0.35;
		cursor: default;
	}

	@media screen and (prefers-reduced-motion: reduce) {
		.ddBody,
		.ddShadow,
		.ddFrame,
		.ddFace,
		.ddContent {
			transition: none;
		}
	}
</style>
