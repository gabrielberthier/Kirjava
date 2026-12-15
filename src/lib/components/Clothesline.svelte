<script lang="ts">
	import { formatDate, t, type Locale } from '#lib/i18n.ts'
	import type { PostSummary } from '#lib/types.ts'

	interface Props {
		posts: PostSummary[]
		lang: Locale
		/** Heading level for the post titles, so the outline stays correct. */
		level?: 2 | 3
	}
	let { posts, lang, level = 3 }: Props = $props()

	const copy = $derived(t(lang))
	// A few fixed angles, so pamphlets hang a little crooked but never at random.
	const tilts = [-1.1, 0.8, -0.5, 1.2, -0.8, 0.5]
</script>

<ul class="line">
	{#each posts as post, i (post.slug)}
		<li class="hang paper-{post.paper}" style:--tilt="{tilts[i % tilts.length]}deg">
			<article class="folheto" lang={post.lang}>
				<p class="meta mono">
					<time datetime={post.date}>{formatDate(post.date, lang, 'short')}</time>
					<span aria-hidden="true">·</span>
					<span>{copy.post.minutes(post.minutes)}</span>
				</p>
				<svelte:element this={`h${level}`} class="title display">
					<a href={`/${lang}/posts/${post.slug}`}>{post.title}</a>
				</svelte:element>
				<p class="desc">{post.description}</p>
				{#if post.tags.length}
					<p class="tags mono">
						{#each post.tags.slice(0, 3) as tag (tag)}<span>{tag}</span>{/each}
					</p>
				{/if}
			</article>
		</li>
	{/each}
</ul>

<style>
	.line {
		--gap-x: clamp(1.5rem, 3.5vw, 3rem);
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 15.5rem), 1fr));
		gap: 2.75rem var(--gap-x);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.hang {
		position: relative;
		display: flex;
		flex-direction: column;
		padding-top: 1.35rem;
	}

	/* The string: each pamphlet carries its own stretch, reaching half the gap
	   on both sides, so a row reads as one continuous line. */
	.hang::before {
		content: '';
		position: absolute;
		top: 0.5rem;
		left: calc(var(--gap-x) / -2);
		right: calc(var(--gap-x) / -2);
		height: 2px;
		background: repeating-linear-gradient(
			100deg,
			var(--sisal) 0 5px,
			color-mix(in oklab, var(--sisal), #000 30%) 5px 7px
		);
	}

	/* The peg. */
	.hang::after {
		content: '';
		position: absolute;
		z-index: 2;
		top: 0;
		left: 50%;
		width: 0.6rem;
		height: 1.55rem;
		translate: -50% 0;
		border-radius: 2px;
		background: linear-gradient(
			90deg,
			var(--peg) 0 45%,
			color-mix(in oklab, var(--peg), #000 18%) 45%
		);
		box-shadow: 0 1px 2px rgb(0 0 0 / 0.25);
	}

	.folheto {
		position: relative;
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		aspect-ratio: 3 / 4;
		padding: 1.6rem 1.3rem 1.3rem;
		background: var(--paper);
		color: var(--print);
		/* The printed border every cordel cover has. */
		outline: 1.5px solid var(--print);
		outline-offset: -0.55rem;
		filter: brightness(var(--paper-dim));
		box-shadow:
			0 1px 0 rgb(0 0 0 / 0.05),
			0 14px 24px -16px rgb(0 0 0 / 0.45);
		rotate: var(--tilt);
		transform-origin: 50% 0;
		transition:
			rotate 0.6s var(--ease),
			translate 0.3s var(--ease),
			box-shadow 0.3s var(--ease);
	}

	.hang:hover .folheto,
	.hang:focus-within .folheto {
		rotate: 0deg;
		translate: 0 3px;
		box-shadow:
			0 1px 0 rgb(0 0 0 / 0.05),
			0 22px 30px -18px rgb(0 0 0 / 0.5);
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		color: var(--print-soft);
		font-size: 0.78rem;
	}

	.title {
		font-size: clamp(1.3rem, 1.15rem + 0.5vw, 1.55rem);
		line-height: 1.08;
		hyphens: auto;
		overflow-wrap: break-word;
	}
	.title a {
		color: inherit;
		text-decoration: none;
	}
	/* Whole pamphlet is clickable. */
	.title a::after {
		content: '';
		position: absolute;
		inset: 0;
	}
	.title a:focus-visible {
		outline: none;
	}
	.folheto:has(a:focus-visible) {
		outline: 3px solid var(--focus);
		outline-offset: 4px;
	}

	@media (max-width: 34rem) {
		/* One per row: let the pamphlet be as tall as its words. */
		.folheto {
			aspect-ratio: auto;
			min-height: 14rem;
		}
	}

	.desc {
		font-size: 0.95rem;
		line-height: 1.5;
		color: var(--print-soft);
		display: -webkit-box;
		-webkit-line-clamp: 5;
		line-clamp: 5;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		margin-top: auto;
		font-size: 0.72rem;
	}
	.tags span {
		padding: 0.05rem 0.4rem;
		border: 1px solid currentColor;
		border-radius: 99px;
	}
</style>
