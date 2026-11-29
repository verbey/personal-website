<script lang="ts">
	import "./reset.css";
	import Navigation from "#lib/components/Navigation/Navigation.svelte";
	import Logo from "#lib/components/Logo/Logo.svelte";
	import Footer from "#lib/components/Footer/Footer.svelte";
	import favicon from "#lib/assets/skull.webp";
	import "#lib/styles/prism-vsc-dark-plus.css";

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Logo />
<Navigation />
<main class="content">
	{@render children()}
</main>
<Footer />

<style>
	:global {
		:root {
			--text: #000000;
			--background: #f0f0d7;
			--primary: #ffad9d;
			--secondary: #d8d6cf;
			--accent: #c71b00;
			--scrollbar-thumb: rgba(0, 0, 0, 0.3);
			--scrollbar-track: transparent;
			--text-indent: 1.5rem;
		}

		@media (prefers-color-scheme: dark) {
			:root {
				--text: #dbd8be;
				--background: #000000;
				--primary: #3d0000;
				--secondary: #262626;
				--accent: #f43323;
			}
		}

		html {
			font-family: Charter, "Bitstream Charter", "Sitka Text", Cambria,
				serif;
			font-size: 1rem;
			font-weight: normal;
			color: var(--text);
			background: var(--background);
		}

		body {
			padding: 8px;
			min-height: 100vh;
			display: flex;
			flex-direction: column;
		}

		.content {
			padding: clamp(2rem, 5vw, 3rem) 450px;
			display: flex;
			flex-direction: column;
			gap: 0.25rem;
			flex: 1;
		}

		:where(.content) p {
			line-height: 1.5rem;
			text-indent: var(--text-indent);
		}

		:where(.content) ul,
		:where(.content) ol {
			display: flex;
			flex-direction: column;
			gap: 0.5rem;
			margin: 0;
			padding-left: 0;
		}

		:where(.content) ul > li {
			position: relative;
			line-height: 1.5rem;
			list-style: none;
			padding-left: calc(var(--text-indent) + 0.75rem);
		}

		:where(.content) ul > li::before {
			content: "";
			position: absolute;
			left: var(--text-indent);
			top: 0.575rem;
			width: 0.35rem;
			height: 0.35rem;
			background-color: var(--accent);
		}

		:where(.content) ol {
			padding-left: calc(var(--text-indent) + 1.1rem);
		}

		:where(.content) ol > li {
			line-height: 1.5rem;
			list-style-type: decimal;
		}

		:where(.content) ol > li::marker {
			color: var(--accent);
		}

		:where(.content) li p {
			text-indent: 0;
		}

		:where(.content) li > :is(p, blockquote) + :is(p, blockquote),
		:where(.content) blockquote > p + p {
			margin-top: 0.5rem;
		}

		:where(.content) li > ul,
		:where(.content) li > ol {
			margin-top: 0.5rem;
		}

		pre {
			overflow-x: auto;
			margin: 0;
		}

		code {
			font-size: 0.9rem;
			font-family: ui-monospace, "Cascadia Code", "Source Code Pro", Menlo,
				Consolas, "DejaVu Sans Mono", monospace;
		}

		@media screen and (max-width: 1300px) {
			.content {
				padding-left: 200px;
				padding-right: 200px;
			}
		}

		@media screen and (max-width: 800px) {
			.content {
				padding-left: 100px;
				padding-right: 100px;
			}
		}

		@media screen and (max-width: 520px) {
			.content {
				padding-left: 50px;
				padding-right: 50px;
			}
		}

		@media screen and (max-width: 420px) {
			.content {
				padding-left: 16px;
				padding-right: 16px;
			}
		}

		@media screen and (prefers-reduced-motion: reduce) {
			* {
				animation-duration: 0.001ms !important;
				animation-iteration-count: 1 !important;
				transition-duration: 0.001ms !important;
			}
		}
	}
</style>
