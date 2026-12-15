<script lang="ts">
	import Comments from '#lib/components/Comments.svelte'
	import Seo from '#lib/components/Seo.svelte'
	import Card from '#lib/components/ui/Card.svelte'
	import Container from '#lib/components/ui/Container.svelte'
	import Eyebrow from '#lib/components/ui/Eyebrow.svelte'
	import Icon from '#lib/components/ui/Icon.svelte'
	import { formatDate, t } from '#lib/i18n.ts'
	import { site } from '#lib/site.ts'
	import type { PageProps } from './$types'

	let { data }: PageProps = $props()
	const copy = $derived(t(data.lang))
	const post = $derived(data.post)
	const sections = $derived(data.headings.filter((h) => h.depth === 2))
	const wasUpdated = $derived(
		post.updated !== undefined && post.updated.slice(0, 10) !== post.date.slice(0, 10)
	)
	const languageName = $derived(t(post.lang).languageName)
</script>

<Seo
	lang={data.lang}
	title={post.title}
	description={post.description}
	type="article"
	published={post.date}
/>

<Container class="mt-16 lg:mt-32">
	<div class="xl:relative">
		<div class="mx-auto max-w-2xl">
			<a
				href={`/${data.lang}/posts`}
				aria-label={copy.post.backLabel}
				class="group mb-8 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 transition lg:absolute lg:-left-5 lg:-mt-2 lg:mb-0 xl:-top-1.5 xl:left-0 xl:mt-0 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0 dark:ring-white/10 dark:hover:border-zinc-700 dark:hover:ring-white/20"
			>
				<Icon
					name="arrow-left"
					class="h-4 w-4 stroke-zinc-500 stroke-2 transition group-hover:stroke-zinc-700 dark:stroke-zinc-500 dark:group-hover:stroke-zinc-400"
				/>
			</a>

			<article lang={post.lang}>
				<header class="flex flex-col">
					<h1
						class="mt-6 text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100"
					>
						{post.title}
					</h1>
					<p
						lang={data.lang}
						class="order-first flex flex-wrap items-center gap-x-3 text-base text-zinc-400 dark:text-zinc-500"
					>
						<span class="h-4 w-0.5 rounded-full bg-accent-500/70 dark:bg-accent-400/70" aria-hidden="true"
						></span>
						<time datetime={post.date}>{formatDate(post.date, data.lang)}</time>
						<span aria-hidden="true">·</span>
						<span>{copy.post.minutes(post.minutes)}</span>
						{#if post.lang !== data.lang}
							<span aria-hidden="true">·</span>
							<span>{copy.post.writtenIn} {languageName}</span>
						{/if}
					</p>
					{#if post.tags.length}
						<ul class="mt-6 flex flex-wrap gap-2" aria-label="Tags">
							{#each post.tags as tag (tag)}
								<li
									class="rounded-full bg-accent-50 px-2.5 text-xs font-medium text-sky-700 ring-1 ring-sky-600/10 dark:bg-accent-400/10 dark:text-sky-300 dark:ring-sky-400/20"
								>
									{tag}
								</li>
							{/each}
						</ul>
					{/if}
				</header>

				{#if sections.length >= 3}
					<details
						lang={data.lang}
						class="group mt-8 rounded-2xl border border-zinc-100 px-6 py-4 dark:border-zinc-700/40"
					>
						<summary
							class="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-zinc-900 dark:text-zinc-100 [&::-webkit-details-marker]:hidden"
						>
							{copy.post.contents}
							<Icon
								name="chevron-down"
								class="h-4 w-4 stroke-zinc-400 stroke-2 transition group-open:rotate-180"
							/>
						</summary>
						<ol class="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
							{#each sections as heading (heading.id)}
								<li>
									<a
										href={`#${heading.id}`}
										lang={post.lang}
										class="hover:text-accent-500 dark:hover:text-accent-400">{heading.text}</a
									>
								</li>
							{/each}
						</ol>
					</details>
				{/if}

				<!-- Built from repository Markdown at build time, with raw HTML disabled and the output sanitised. -->
				<div class="prose mt-8">{@html data.html}</div>
			</article>

			<footer
				lang={data.lang}
				class="mt-16 border-t border-zinc-100 pt-8 text-sm text-zinc-500 dark:border-zinc-700/40 dark:text-zinc-400"
			>
				<ul class="flex flex-col gap-2">
					{#if wasUpdated && post.updated}
						<li>
							{copy.post.updated}
							<time datetime={post.updated}>{formatDate(post.updated, data.lang)}</time>
						</li>
					{/if}
					{#if post.source}
						<li>
							<a
								href={post.source}
								class="inline-flex items-center gap-1.5 font-medium text-zinc-800 hover:text-accent-500 dark:text-zinc-200 dark:hover:text-accent-400"
							>
								<Icon name="medium" class="h-4 w-4 fill-current" />
								{copy.post.source}
							</a>
						</li>
					{/if}
					<li>
						<a
							href={`mailto:${site.email}?subject=${encodeURIComponent(post.title)}`}
							class="inline-flex items-center gap-1.5 font-medium text-zinc-800 hover:text-accent-500 dark:text-zinc-200 dark:hover:text-accent-400"
						>
							<Icon name="mail" class="h-4 w-4 stroke-current" />
							{copy.post.discuss}
						</a>
					</li>
				</ul>
			</footer>

			<Comments slug={post.slug} title={post.title} lang={data.lang} />

			<div lang={data.lang}>
				{#if data.newer || data.older}
					<nav
						aria-label={`${copy.post.previous} / ${copy.post.next}`}
						class="mt-16 grid gap-x-12 gap-y-16 sm:grid-cols-2"
					>
						{#if data.older}
							<Card
								href={`/${data.lang}/posts/${data.older.slug}`}
								rel="prev"
								titleTag="h3"
								title={data.older.title}
								lang={data.older.lang === data.lang ? undefined : data.older.lang}
							>
								{#snippet eyebrow()}
									<Eyebrow decorate>← {copy.post.previous}</Eyebrow>
								{/snippet}
							</Card>
						{/if}
						{#if data.newer}
							<Card
								href={`/${data.lang}/posts/${data.newer.slug}`}
								rel="next"
								titleTag="h3"
								title={data.newer.title}
								lang={data.newer.lang === data.lang ? undefined : data.newer.lang}
								class="sm:col-start-2"
							>
								{#snippet eyebrow()}
									<Eyebrow decorate>{copy.post.next} →</Eyebrow>
								{/snippet}
							</Card>
						{/if}
					</nav>
				{/if}
			</div>
		</div>
	</div>
</Container>
