<script lang="ts">
	import { formatDate, t, type Locale } from '#lib/i18n.ts'
	import type { PostSummary } from '#lib/types.ts'
	import Card from './ui/Card.svelte'
	import Eyebrow from './ui/Eyebrow.svelte'

	interface Props {
		post: PostSummary
		lang: Locale
		/** On the posts page the date also sits in its own column on wide screens. */
		dateColumn?: boolean
	}
	let { post, lang, dateColumn = false }: Props = $props()
	const copy = $derived(t(lang))
	const href = $derived(`/${lang}/posts/${post.slug}`)
	const date = $derived(formatDate(post.date, lang))
</script>

{#if dateColumn}
	<article class="md:grid md:grid-cols-4 md:items-baseline">
		<Card
			class="md:col-span-3"
			{href}
			title={post.title}
			lang={post.lang === lang ? undefined : post.lang}
			description={post.description}
			cta={copy.writing.read}
		>
			{#snippet eyebrow()}
				<Eyebrow datetime={post.date} decorate class="md:hidden">{date}</Eyebrow>
			{/snippet}
		</Card>
		<Eyebrow datetime={post.date} class="mt-1 max-md:hidden">{date}</Eyebrow>
	</article>
{:else}
	<Card
		as="article"
		{href}
		title={post.title}
		lang={post.lang === lang ? undefined : post.lang}
		description={post.description}
		cta={copy.writing.read}
	>
		{#snippet eyebrow()}
			<Eyebrow datetime={post.date} decorate>{date}</Eyebrow>
		{/snippet}
	</Card>
{/if}
