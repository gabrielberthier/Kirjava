<script lang="ts">
	import Seo from '#lib/components/Seo.svelte'
	import { t } from '#lib/i18n.ts'
	import { site, social } from '#lib/site.ts'
	import type { PageProps } from './$types'

	let { data }: PageProps = $props()
	const copy = $derived(t(data.lang))
	const links = [
		{ label: 'GitHub', href: social.github },
		{ label: 'Medium', href: social.medium },
		{ label: 'LinkedIn', href: social.linkedin },
		{ label: 'X / Twitter', href: social.twitter },
		{ label: 'Instagram', href: social.instagram }
	]
</script>

<Seo lang={data.lang} title={copy.nav.about} description={copy.about.title} />

<div class="wrap about">
	<header class="page-head head">
		<h1>{copy.about.title}</h1>
	</header>

	<figure class="photo">
		<img src="/img/gabriel.webp" width="900" height="1200" alt={copy.about.photoAlt} />
	</figure>

	<div class="text">
		{#each copy.about.paragraphs as paragraph, i (i)}
			<p>{paragraph}</p>
		{/each}
	</div>

	<aside class="elsewhere" aria-labelledby="elsewhere-title">
		<h2 id="elsewhere-title" class="mono">{copy.about.elsewhere}</h2>
		<ul>
			{#each links as link (link.href)}
				<li><a href={link.href} rel="me">{link.label}</a></li>
			{/each}
			<li><a href={`mailto:${site.email}`}>{site.email}</a></li>
		</ul>
	</aside>
</div>

<style>
	.about {
		display: grid;
		grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
		grid-template-areas:
			'head photo'
			'text photo'
			'text elsewhere';
		gap: 0 clamp(2rem, 6vw, 5rem);
		align-items: start;
	}
	.head {
		grid-area: head;
	}
	.head h1 {
		font-size: var(--step-3);
		line-height: 1.05;
	}
	.photo {
		grid-area: photo;
		margin-top: clamp(2.5rem, 6vw, 5rem);
		padding: 0.7rem 0.7rem 2.6rem;
		background: #fbfbf8;
		rotate: 2deg;
		box-shadow: 0 24px 36px -26px rgb(0 0 0 / 0.55);
	}
	.text {
		grid-area: text;
		display: grid;
		gap: 1.2rem;
		max-width: var(--measure);
		font-size: 1.125rem;
		line-height: 1.75;
	}
	.elsewhere {
		grid-area: elsewhere;
		margin-top: 2.5rem;
	}
	.elsewhere h2 {
		color: var(--ink-soft);
		font-size: var(--step--1);
		margin-bottom: 0.75rem;
	}
	.elsewhere ul {
		display: grid;
		gap: 0.5rem;
		padding: 0;
		list-style: none;
	}
	@media (max-width: 52rem) {
		.about {
			grid-template-columns: 1fr;
			grid-template-areas: 'head' 'photo' 'text' 'elsewhere';
		}
		.photo {
			width: min(100%, 20rem);
			margin: 0 auto 2.5rem;
		}
	}
</style>
