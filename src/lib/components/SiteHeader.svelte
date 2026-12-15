<script lang="ts">
	import { page } from '$app/state'
	import { localizePath, otherLocale, t, type Locale } from '#lib/i18n.ts'
	import { site } from '#lib/site.ts'
	import ThemeToggle from './ThemeToggle.svelte'

	interface Props {
		lang: Locale
	}
	let { lang }: Props = $props()

	const copy = $derived(t(lang))
	const links = $derived([
		{ href: `/${lang}/posts`, label: copy.nav.writing },
		{ href: `/${lang}/projects`, label: copy.nav.projects },
		{ href: `/${lang}/books`, label: copy.nav.books },
		{ href: `/${lang}/speaking`, label: copy.nav.speaking },
		{ href: `/${lang}/about`, label: copy.nav.about }
	])
	const other = $derived(otherLocale(lang))

	function current(href: string) {
		const path = page.url.pathname
		return path === href || path.startsWith(`${href}/`)
	}
</script>

<a class="skip" href="#main">{copy.skip}</a>

<header class="site-header wrap">
	<a class="wordmark" href={`/${lang}`} aria-label={`${site.name}, ${site.author}`}>
		<span class="tab" aria-hidden="true"></span>
		<span class="display">{site.name}</span>
	</a>

	<nav aria-label={lang === 'pt-BR' ? 'Principal' : 'Main'}>
		<ul>
			{#each links as link (link.href)}
				<li>
					<a href={link.href} aria-current={current(link.href) ? 'page' : undefined}>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<div class="tools">
		<a
			class="lang mono"
			href={localizePath(page.url.pathname, other)}
			hreflang={other}
			lang={other}
			data-sveltekit-preload-data="tap"
		>
			<span aria-hidden="true">{other === 'en-US' ? 'EN' : 'PT'}</span>
			<span class="visually-hidden">{copy.switchTo}</span>
		</a>
		<ThemeToggle labels={copy.theme} />
	</div>
</header>

<style>
	.skip {
		position: absolute;
		left: 1rem;
		top: -3rem;
		z-index: 10;
		padding: 0.5rem 0.9rem;
		background: var(--ink);
		color: var(--wall);
		font-family: var(--font-mono);
		font-size: var(--step--1);
	}
	.skip:focus {
		top: 1rem;
	}

	.site-header {
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: center;
		gap: 1rem 2rem;
		padding-block: 1.25rem;
		border-bottom: 1px solid var(--rule);
	}

	.wordmark {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		color: var(--ink);
		text-decoration: none;
		font-size: 1.5rem;
		line-height: 1;
	}
	.tab {
		position: relative;
		width: 0.9rem;
		height: 1.2rem;
		background: var(--paper-canario);
		border: 1.5px solid var(--print);
		border-radius: 1px;
		rotate: -4deg;
		transition: rotate 0.3s var(--ease);
	}
	.tab::before {
		content: '';
		position: absolute;
		left: 50%;
		top: -0.45rem;
		width: 2px;
		height: 0.45rem;
		background: var(--sisal);
		translate: -50% 0;
	}
	.wordmark:hover .tab {
		rotate: 4deg;
	}

	nav ul {
		display: flex;
		gap: 0.25rem 1.4rem;
		justify-content: center;
		padding: 0;
		list-style: none;
	}
	nav a {
		display: inline-block;
		padding-block: 0.35rem;
		color: var(--ink-soft);
		text-decoration: none;
		font-family: var(--font-mono);
		font-size: 0.9rem;
		font-weight: 500;
		border-bottom: 2px solid transparent;
	}
	nav a:hover {
		color: var(--ink);
	}
	nav a[aria-current='page'] {
		color: var(--ink);
		border-bottom-color: var(--sisal);
	}

	.tools {
		display: flex;
		align-items: center;
		gap: 0.25rem;
	}
	.lang {
		display: grid;
		place-items: center;
		min-width: 2.5rem;
		height: 2.5rem;
		color: var(--ink);
		text-decoration: none;
		font-weight: 700;
		border-radius: 50%;
	}
	.lang:hover {
		background: var(--rule);
	}

	@media (max-width: 52rem) {
		.site-header {
			grid-template-columns: 1fr auto;
		}
		nav {
			grid-column: 1 / -1;
			grid-row: 2;
			margin-inline: calc(-1 * var(--gutter));
			overflow-x: auto;
			scrollbar-width: none;
			mask-image: linear-gradient(90deg, #000 85%, transparent);
		}
		nav ul {
			gap: 1.1rem;
			justify-content: flex-start;
			padding-inline: var(--gutter);
			width: max-content;
		}
	}
</style>
