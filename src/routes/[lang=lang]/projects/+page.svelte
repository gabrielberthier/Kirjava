<script lang="ts">
	import Seo from '#lib/components/Seo.svelte'
	import Card from '#lib/components/ui/Card.svelte'
	import Icon from '#lib/components/ui/Icon.svelte'
	import PageIntro from '#lib/components/ui/PageIntro.svelte'
	import { t } from '#lib/i18n.ts'
	import { projects } from '#lib/site.ts'
	import type { PageProps } from './$types'

	let { data }: PageProps = $props()
	const copy = $derived(t(data.lang))
	const host = (href: string) => {
		const url = new URL(href)
		return url.host === 'github.com' ? `github.com${url.pathname}` : url.host
	}
</script>

<Seo lang={data.lang} title={copy.projects.title} description={copy.projects.text} />

<PageIntro title={copy.projects.title} intro={copy.projects.text}>
	<ul class="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
		{#each projects as project (project.href)}
			<Card
				as="li"
				href={project.href}
				title={project.name}
				description={project.description[data.lang]}
			>
				{#snippet eyebrow()}
					<div
						class="relative z-10 order-first mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0"
						aria-hidden="true"
					>
						<span class="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
							{project.stack}
						</span>
					</div>
				{/snippet}
				<p
					class="relative z-10 mt-6 flex max-w-full text-sm font-medium text-zinc-400 transition group-hover:text-accent-500 dark:text-zinc-200"
				>
					<Icon name="link" class="h-6 w-6 flex-none" />
					<span class="ml-2 truncate">{host(project.href)}</span>
				</p>
			</Card>
		{/each}
	</ul>
</PageIntro>
