<script lang="ts">
	import Seo from '#lib/components/Seo.svelte'
	import VideoFacade from '#lib/components/VideoFacade.svelte'
	import { formatDate, t } from '#lib/i18n.ts'
	import { talks } from '#lib/site.ts'
	import type { PageProps } from './$types'

	let { data }: PageProps = $props()
	const copy = $derived(t(data.lang))
</script>

<Seo lang={data.lang} title={copy.speaking.title} description={copy.speaking.text} />

<div class="wrap">
	<header class="page-head">
		<h1>{copy.speaking.title}</h1>
		<p>{copy.speaking.text}</p>
	</header>

	<ul class="talks">
		{#each talks as talk (talk.youtubeId)}
			<li>
				<VideoFacade
					id={talk.youtubeId}
					title={talk.title}
					thumbnail={talk.thumbnail}
					playLabel={copy.speaking.play}
				/>
				<p class="mono event">
					{talk.event} · <time datetime={talk.date}>{formatDate(talk.date, data.lang)}</time>
				</p>
				<h2 class="display" lang="pt-BR">{talk.title}</h2>
			</li>
		{/each}
	</ul>
</div>

<style>
	.talks {
		display: grid;
		gap: 3rem;
		max-width: 52rem;
		padding: 0;
		list-style: none;
	}
	.event {
		margin-top: 1.1rem;
		color: var(--ink-soft);
	}
	h2 {
		margin-top: 0.4rem;
		font-size: var(--step-2);
		line-height: 1.15;
	}
</style>
