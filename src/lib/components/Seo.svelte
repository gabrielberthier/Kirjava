<script lang="ts">
	import { page } from '$app/state'
	import { locales, localizePath, type Locale } from '#lib/i18n.ts'
	import { site } from '#lib/site.ts'

	interface Props {
		title?: string
		description: string
		lang: Locale
		type?: 'website' | 'article'
		image?: string
		published?: string
	}

	let {
		title,
		description,
		lang,
		type = 'website',
		image = '/img/og.png',
		published
	}: Props = $props()

	const fullTitle = $derived(title ? `${title} · ${site.author}` : `${site.author} · ${site.name}`)
	const canonical = $derived(`${site.url}${page.url.pathname}`)
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<meta name="author" content={site.author} />
	<link rel="canonical" href={canonical} />
	{#each locales as alt (alt)}
		<link
			rel="alternate"
			hreflang={alt}
			href={`${site.url}${localizePath(page.url.pathname, alt)}`}
		/>
	{/each}
	<meta property="og:site_name" content={site.name} />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={title ?? site.author} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={`${site.url}${image}`} />
	<meta property="og:locale" content={lang.replace('-', '_')} />
	{#if published}
		<meta property="article:published_time" content={published} />
	{/if}
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
