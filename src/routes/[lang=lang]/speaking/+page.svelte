<script lang="ts">
	import Seo from '#lib/components/Seo.svelte'
	import VideoFacade from '#lib/components/VideoFacade.svelte'
	import Card from '#lib/components/ui/Card.svelte'
	import Eyebrow from '#lib/components/ui/Eyebrow.svelte'
	import PageIntro from '#lib/components/ui/PageIntro.svelte'
	import Section from '#lib/components/ui/Section.svelte'
	import { formatDate, t } from '#lib/i18n.ts'
	import { talks } from '#lib/site.ts'
	import type { PageProps } from './$types'

	let { data }: PageProps = $props()
	const copy = $derived(t(data.lang))
</script>

<Seo lang={data.lang} title={copy.speaking.title} description={copy.speaking.text} />

<PageIntro title={copy.speaking.title} intro={copy.speaking.text}>
	<div class="space-y-20">
		<Section id="talks" title={copy.speaking.section}>
			<ul class="space-y-16">
				{#each talks as talk (talk.youtubeId)}
					<Card
						as="li"
						titleTag="h3"
						title={talk.title}
						lang={data.lang === 'pt-BR' ? undefined : 'pt-BR'}
					>
						{#snippet eyebrow()}
							<Eyebrow decorate>
								{talk.event} ·
								<time datetime={talk.date} class="ml-1">{formatDate(talk.date, data.lang)}</time>
							</Eyebrow>
						{/snippet}
						<div class="relative z-10 mt-4 w-full">
							<VideoFacade
								id={talk.youtubeId}
								title={talk.title}
								thumbnail={talk.thumbnail}
								playLabel={copy.speaking.play}
							/>
						</div>
					</Card>
				{/each}
			</ul>
		</Section>
	</div>
</PageIntro>
