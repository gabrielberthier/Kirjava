<script lang="ts">
	import Seo from '#lib/components/Seo.svelte'
	import { t } from '#lib/i18n.ts'
	import { projects } from '#lib/site.ts'
	import type { PageProps } from './$types'

	let { data }: PageProps = $props()
	const copy = $derived(t(data.lang))
</script>

<Seo lang={data.lang} title={copy.projects.title} description={copy.projects.text} />

<div class="wrap">
	<header class="page-head">
		<h1>{copy.projects.title}</h1>
		<p>{copy.projects.text}</p>
	</header>

	<ul class="projects">
		{#each projects as project (project.href)}
			<li>
				<p class="stack mono">{project.stack}</p>
				<h2><a href={project.href}>{project.name}</a></h2>
				<p class="desc">{project.description[data.lang]}</p>
				<p class="host mono" aria-hidden="true">{new URL(project.href).host}</p>
			</li>
		{/each}
	</ul>
</div>

<style>
	.projects {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 19rem), 1fr));
		gap: 0;
		padding: 0;
		list-style: none;
		border-top: 2px solid var(--ink);
	}
	li {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		padding: 1.5rem 1.5rem 1.75rem 0;
		border-bottom: 1px solid var(--rule);
	}
	.stack {
		color: var(--ink-soft);
		text-transform: uppercase;
		letter-spacing: 0.1em;
		font-size: 0.72rem;
	}
	h2 {
		font-family: var(--font-display);
		font-weight: 400;
		font-size: 1.45rem;
		line-height: 1.1;
	}
	h2 a {
		color: var(--ink);
		text-decoration: none;
	}
	h2 a::after {
		content: '';
		position: absolute;
		inset: 0;
	}
	li:hover h2 a {
		text-decoration: underline;
		text-decoration-color: var(--sisal);
		text-decoration-thickness: 3px;
	}
	.desc {
		color: var(--ink-soft);
	}
	.host {
		margin-top: auto;
		padding-top: 0.5rem;
		color: var(--ink-faint);
		font-size: 0.75rem;
	}
</style>
