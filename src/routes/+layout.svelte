<script lang="ts">
	import '@fontsource/alfa-slab-one/latin.css'
	import '@fontsource-variable/literata/wght.css'
	import '@fontsource-variable/literata/wght-italic.css'
	import '@fontsource-variable/atkinson-hyperlegible-mono/wght.css'
	import '../app.css'
	import literata from '@fontsource-variable/literata/files/literata-latin-wght-normal.woff2?url'
	import alfa from '@fontsource/alfa-slab-one/files/alfa-slab-one-latin-400-normal.woff2?url'
	import type { LayoutProps } from './$types'

	let { children }: LayoutProps = $props()
</script>

<svelte:head>
	<link rel="preload" href={literata} as="font" type="font/woff2" crossorigin="anonymous" />
	<link rel="preload" href={alfa} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

{@render children()}
