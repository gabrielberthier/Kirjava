<script lang="ts">
	import Seo from '#lib/components/Seo.svelte'
	import Icon from '#lib/components/ui/Icon.svelte'
	import PageIntro from '#lib/components/ui/PageIntro.svelte'
	import { t } from '#lib/i18n.ts'
	import { books } from '#lib/site.ts'
	import type { PageProps } from './$types'

	let { data }: PageProps = $props()
	const copy = $derived(t(data.lang))
</script>

<Seo lang={data.lang} title={copy.books.title} description={copy.books.text} />

<PageIntro title={copy.books.title} intro={copy.books.text}>
	{#each books as book (book.href)}
		<article
			class="grid max-w-3xl grid-cols-1 items-start gap-10 sm:grid-cols-[14rem_1fr] sm:gap-12"
		>
			<a href={book.href} class="block max-w-56">
				<img
					src={book.cover}
					width="700"
					height="990"
					alt={`${book.title}, ${data.lang === 'pt-BR' ? 'capa' : 'cover'}`}
					loading="lazy"
					class="-rotate-2 rounded-2xl bg-zinc-100 shadow-xl ring-1 shadow-zinc-800/10 ring-zinc-900/5 transition hover:rotate-0 dark:bg-zinc-800 dark:ring-white/10"
				/>
			</a>
			<div>
				<h2 lang="pt-BR" class="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
					{book.title}
				</h2>
				<p class="mt-1 text-sm text-zinc-400 dark:text-zinc-500">{book.publisher}</p>
				<p class="mt-6 text-base text-zinc-600 dark:text-zinc-400">{copy.books.doresCronicas}</p>
				<a
					href={book.href}
					class="mt-6 flex items-center text-sm font-medium text-accent-500 hover:text-accent-600 dark:hover:text-accent-400"
				>
					{copy.books.buy}
					{book.publisher}
					<Icon name="chevron-right" class="ml-1 h-4 w-4 stroke-2" />
				</a>
			</div>
		</article>
	{/each}
</PageIntro>
