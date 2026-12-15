<script lang="ts">
	import Seo from '#lib/components/Seo.svelte'
	import { t } from '#lib/i18n.ts'
	import { books } from '#lib/site.ts'
	import type { PageProps } from './$types'

	let { data }: PageProps = $props()
	const copy = $derived(t(data.lang))
	const book = books[0]
</script>

<Seo lang={data.lang} title={copy.books.title} description={copy.books.text} />

<div class="wrap">
	<header class="page-head">
		<h1>{copy.books.title}</h1>
		<p>{copy.books.text}</p>
	</header>

	<article class="book">
		<a class="cover" href={book.href}>
			<img src={book.cover} width="700" height="990" alt={`${book.title}, capa`} loading="lazy" />
		</a>
		<div>
			<h2 class="display" lang="pt-BR">{book.title}</h2>
			<p class="desc">{copy.books.doresCronicas}</p>
			<a class="text-link" href={book.href}>{copy.books.buy} {book.publisher} ↗</a>
		</div>
	</article>
</div>

<style>
	.book {
		display: grid;
		grid-template-columns: minmax(12rem, 20rem) 1fr;
		gap: clamp(2rem, 6vw, 5rem);
		align-items: center;
	}
	.cover {
		display: block;
		rotate: -2.5deg;
		box-shadow:
			-1px 0 0 rgb(0 0 0 / 0.2),
			0 28px 40px -26px rgb(0 0 0 / 0.6);
		transition: rotate 0.5s var(--ease);
	}
	.cover:hover {
		rotate: 0deg;
	}
	h2 {
		font-size: var(--step-3);
		line-height: 1;
	}
	.desc {
		margin-block: 1.25rem 1.75rem;
		max-width: var(--measure);
		font-size: 1.125rem;
		line-height: 1.75;
	}
	@media (max-width: 46rem) {
		.book {
			grid-template-columns: 1fr;
		}
		.cover {
			width: min(100%, 16rem);
		}
	}
</style>
