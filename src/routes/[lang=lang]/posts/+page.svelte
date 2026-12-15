<script lang="ts">
	import Clothesline from '#lib/components/Clothesline.svelte'
	import Seo from '#lib/components/Seo.svelte'
	import { t } from '#lib/i18n.ts'
	import type { PageProps } from './$types'

	let { data }: PageProps = $props()
	const copy = $derived(t(data.lang))
</script>

<Seo lang={data.lang} title={copy.writing.title} description={copy.writing.text} />

<div class="wrap">
	<header class="page-head">
		<h1>{copy.writing.title}</h1>
		<p>{copy.writing.text}</p>
	</header>

	{#if data.posts.length}
		<Clothesline posts={data.posts} lang={data.lang} level={2} />
	{:else}
		<p>{copy.writing.empty}</p>
	{/if}
</div>
