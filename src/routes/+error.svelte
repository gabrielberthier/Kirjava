<script lang="ts">
	import { page } from '$app/state'
	import SiteFooter from '#lib/components/SiteFooter.svelte'
	import SiteHeader from '#lib/components/SiteHeader.svelte'
	import { defaultLocale, isLocale, t } from '#lib/i18n.ts'

	const lang = $derived.by(() => {
		const first = page.url.pathname.split('/')[1]
		return isLocale(first) ? first : defaultLocale
	})
	const copy = $derived(t(lang))
	const missing = $derived(page.status === 404)
</script>

<svelte:head>
	<title>{page.status} · Kirjava</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<SiteHeader {lang} />
<main id="main" class="wrap">
	<div class="empty-line" aria-hidden="true">
		<span></span><span></span><span></span>
	</div>
	<header class="page-head">
		<p class="mono status">{page.status}</p>
		<h1>{missing ? copy.notFound.title : copy.notFound.error}</h1>
		{#if missing}<p>{copy.notFound.text}</p>{/if}
	</header>
	<a class="text-link" href={`/${lang}`}>← {copy.notFound.home}</a>
</main>
<SiteFooter {lang} />

<style>
	.empty-line {
		position: relative;
		display: flex;
		justify-content: space-around;
		margin-top: 3rem;
		height: 1.6rem;
	}
	.empty-line::before {
		content: '';
		position: absolute;
		inset: 0.5rem 0 auto;
		height: 2px;
		background: var(--sisal);
	}
	.empty-line span {
		position: relative;
		width: 0.6rem;
		height: 1.55rem;
		border-radius: 2px;
		background: var(--peg);
	}
	.status {
		color: var(--ink-soft);
		margin-bottom: 0.75rem;
	}
</style>
