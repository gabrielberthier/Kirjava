<script lang="ts">
	import type { Snippet } from 'svelte'
	import { page } from '$app/state'
	import type { Locale } from '#lib/i18n.ts'
	import Banner from './Banner.svelte'
	import SiteFooter from './SiteFooter.svelte'
	import SiteHeader from './SiteHeader.svelte'

	interface Props {
		lang: Locale
		children: Snippet
	}
	let { lang, children }: Props = $props()
</script>

<!-- The white sheet behind the page, framed by the zinc background. -->
<div class="fixed inset-0 flex justify-center sm:px-8" aria-hidden="true">
	<div class="flex w-full max-w-7xl lg:px-8">
		<div class="w-full bg-white ring-1 ring-zinc-100 dark:bg-zinc-900 dark:ring-zinc-300/20"></div>
	</div>
</div>
<div class="relative flex w-full flex-col">
	<Banner tall={page.url.pathname === `/${lang}`} />
	<SiteHeader {lang} />
	<main id="main" tabindex="-1" class="relative flex-auto focus:outline-none">
		{@render children()}
	</main>
	<SiteFooter {lang} />
</div>
