<script lang="ts">
	import PostCard from '#lib/components/PostCard.svelte'
	import Seo from '#lib/components/Seo.svelte'
	import PageIntro from '#lib/components/ui/PageIntro.svelte'
	import { t } from '#lib/i18n.ts'
	import type { PageProps } from './$types'

	let { data }: PageProps = $props()
	const copy = $derived(t(data.lang))
</script>

<Seo lang={data.lang} title={copy.writing.title} description={copy.writing.text} />

<PageIntro title={copy.writing.title} intro={copy.writing.text}>
	{#if data.posts.length}
		<div class="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
			<div class="flex max-w-3xl flex-col space-y-16">
				{#each data.posts as post (post.slug)}
					<PostCard {post} lang={data.lang} dateColumn />
				{/each}
			</div>
		</div>
	{:else}
		<p class="text-base text-zinc-600 dark:text-zinc-400">{copy.writing.empty}</p>
	{/if}
</PageIntro>
