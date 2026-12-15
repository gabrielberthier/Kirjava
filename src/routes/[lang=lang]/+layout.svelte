<script lang="ts">
	import SiteFooter from '#lib/components/SiteFooter.svelte'
	import SiteHeader from '#lib/components/SiteHeader.svelte'
	import type { LayoutProps } from './$types'

	let { data, children }: LayoutProps = $props()
</script>

<SiteHeader lang={data.lang} />
<main id="main" tabindex="-1">
	{@render children()}
</main>
<SiteFooter lang={data.lang} />

<style>
	main:focus {
		outline: none;
	}
</style>
