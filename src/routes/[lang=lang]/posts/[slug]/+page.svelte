<script lang="ts">
	import Seo from '#lib/components/Seo.svelte'
	import { formatDate, t } from '#lib/i18n.ts'
	import { site } from '#lib/site.ts'
	import type { PageProps } from './$types'

	let { data }: PageProps = $props()
	const copy = $derived(t(data.lang))
	const post = $derived(data.post)
	const showToc = $derived(data.headings.filter((h) => h.depth === 2).length >= 3)
	const wasUpdated = $derived(
		post.updated && post.updated.slice(0, 10) !== post.date.slice(0, 10)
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

<article class="paper-{post.paper}" lang={post.lang}>
	<header class="post-head">
		<div class="wrap head-inner">
			<a class="back mono" href={`/${data.lang}/posts`} lang={data.lang}>← {copy.post.back}</a>
			<p class="meta mono" lang={data.lang}>
				<time datetime={post.date}>{formatDate(post.date, data.lang)}</time>
				<span aria-hidden="true">·</span>
				<span>{copy.post.minutes(post.minutes)}</span>
				{#if post.lang !== data.lang}
					<span aria-hidden="true">·</span>
					<span>{copy.post.writtenIn} {languageName}</span>
				{/if}
			</p>
			<h1 class="display">{post.title}</h1>
			{#if !data.descriptionIsOpening}
				<p class="lede">{post.description}</p>
			{/if}
			{#if post.tags.length}
				<ul class="tags mono" aria-label="Tags">
					{#each post.tags as tag (tag)}<li>{tag}</li>{/each}
				</ul>
			{/if}
		</div>
	</header>

	<div class="wrap body" class:has-toc={showToc}>
		{#if showToc}
			<nav class="toc" aria-labelledby="toc-title" lang={data.lang}>
				<p id="toc-title" class="mono">{copy.post.contents}</p>
				<ol>
					{#each data.headings.filter((h) => h.depth === 2) as heading (heading.id)}
						<li><a href={`#${heading.id}`} lang={post.lang}>{heading.text}</a></li>
					{/each}
				</ol>
			</nav>
		{/if}

		<!-- Built from repository Markdown at build time, with raw HTML disabled and the output sanitised. -->
		<div class="prose">{@html data.html}</div>
	</div>

	<footer class="wrap post-foot" lang={data.lang}>
		<p class="mono">
			{#if wasUpdated && post.updated}
				{copy.post.updated} <time datetime={post.updated}>{formatDate(post.updated, data.lang)}</time>.
			{/if}
			{#if post.source}
				<a href={post.source}>{copy.post.source} ↗</a>
			{/if}
			<a href={`mailto:${site.email}?subject=${encodeURIComponent(post.title)}`}>{copy.post.discuss}</a>
		</p>

		{#if data.newer || data.older}
			<nav class="pager" aria-label={`${copy.post.previous} / ${copy.post.next}`}>
				{#if data.older}
					<a class="pager-link paper-{data.older.paper}" href={`/${data.lang}/posts/${data.older.slug}`} rel="prev">
						<span class="mono">← {copy.post.previous}</span>
						<span class="display" lang={data.older.lang}>{data.older.title}</span>
					</a>
				{/if}
				{#if data.newer}
					<a class="pager-link next paper-{data.newer.paper}" href={`/${data.lang}/posts/${data.newer.slug}`} rel="next">
						<span class="mono">{copy.post.next} →</span>
						<span class="display" lang={data.newer.lang}>{data.newer.title}</span>
					</a>
				{/if}
			</nav>
		{/if}
	</footer>
</article>

<style>
	.post-head {
		background: var(--paper);
		color: var(--print);
		filter: brightness(var(--paper-dim));
		border-bottom: 2px solid var(--print);
	}
	.head-inner {
		padding-block: clamp(1.5rem, 4vw, 2.5rem) clamp(2.5rem, 6vw, 4rem);
		max-width: var(--page);
	}
	.back {
		color: var(--print);
		text-decoration: none;
		font-weight: 700;
	}
	.back:hover {
		text-decoration: underline;
	}
	.meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-top: clamp(2rem, 5vw, 3.5rem);
		color: var(--print-soft);
	}
	h1 {
		margin-top: 0.75rem;
		max-width: 22ch;
		font-size: var(--step-4);
		line-height: 1;
		letter-spacing: -0.015em;
		hyphens: auto;
		overflow-wrap: break-word;
	}
	.lede {
		margin-top: 1.25rem;
		max-width: 40rem;
		font-size: var(--step-1);
		line-height: 1.5;
		color: var(--print-soft);
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-top: 1.5rem;
		padding: 0;
		list-style: none;
		font-size: 0.75rem;
	}
	.tags li {
		padding: 0.1rem 0.55rem;
		border: 1px solid var(--print);
		border-radius: 99px;
	}

	.body {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		gap: 2rem;
		padding-top: clamp(2.5rem, 6vw, 4rem);
	}
	.body .prose {
		margin-inline: auto;
		width: 100%;
	}
	.has-toc {
		grid-template-columns: minmax(0, 1fr) minmax(0, var(--measure)) minmax(0, 1fr);
	}
	.has-toc .prose {
		grid-column: 2;
		grid-row: 1;
	}
	.toc {
		grid-column: 1;
		grid-row: 1;
		align-self: start;
		position: sticky;
		top: 2rem;
		max-width: 14rem;
		font-size: 0.9rem;
	}
	.toc p {
		color: var(--ink-soft);
		margin-bottom: 0.6rem;
	}
	.toc ol {
		display: grid;
		gap: 0.45rem;
		padding: 0 0 0 0.9rem;
		border-left: 3px solid var(--paper);
		list-style: none;
	}
	.toc a {
		color: var(--ink-soft);
		text-decoration: none;
		line-height: 1.35;
		display: block;
	}
	.toc a:hover {
		color: var(--ink);
	}
	@media (max-width: 68rem) {
		.has-toc {
			grid-template-columns: minmax(0, 1fr);
		}
		.has-toc .prose {
			grid-column: 1;
			grid-row: 2;
		}
		.toc {
			position: static;
			max-width: var(--measure);
			width: 100%;
			margin-inline: auto;
		}
	}

	.post-foot {
		max-width: var(--measure);
		margin-top: 3.5rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--rule);
	}
	.post-foot > p {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem 1.5rem;
		color: var(--ink-soft);
	}
	.pager {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
		gap: 1rem;
		margin-top: 2.5rem;
	}
	.pager-link {
		display: grid;
		gap: 0.4rem;
		padding: 1rem 1.2rem;
		background: var(--paper);
		color: var(--print);
		filter: brightness(var(--paper-dim));
		text-decoration: none;
		outline: 1.5px solid var(--print);
		outline-offset: -0.4rem;
		transition: translate 0.2s var(--ease);
	}
	.pager-link:hover {
		translate: 0 -2px;
	}
	.pager-link .display {
		font-size: 1.15rem;
		line-height: 1.15;
	}
	.next {
		text-align: right;
	}
</style>
