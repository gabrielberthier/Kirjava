<script lang="ts">
	import Seo from '#lib/components/Seo.svelte'
	import Container from '#lib/components/ui/Container.svelte'
	import Icon, { type IconName } from '#lib/components/ui/Icon.svelte'
	import Section from '#lib/components/ui/Section.svelte'
	import { companyHue } from '#lib/hues.ts'
	import { formatMonth, t } from '#lib/i18n.ts'
	import {
		certifications,
		education,
		jobs,
		research,
		site,
		skills,
		social,
		spokenLanguages
	} from '#lib/site.ts'
	import type { PageProps } from './$types'

	let { data }: PageProps = $props()
	const copy = $derived(t(data.lang))
	const links: { label: string; href: string; icon: IconName }[] = [
		{ label: 'GitHub', href: social.github, icon: 'github' },
		{ label: 'LinkedIn', href: social.linkedin, icon: 'linkedin' },
		{ label: 'Medium', href: social.medium, icon: 'medium' },
		{ label: 'X', href: social.twitter, icon: 'x' },
		{ label: 'Instagram', href: social.instagram, icon: 'instagram' }
	]
	const iconClass = (icon: IconName) =>
		`h-6 w-6 flex-none transition ${
			icon === 'instagram'
				? 'stroke-zinc-500 group-hover:stroke-accent-500'
				: 'fill-zinc-500 group-hover:fill-accent-500'
		}`
</script>

<Seo lang={data.lang} title={copy.nav.about} description={copy.about.paragraphs[0] ?? ''} />

<Container class="mt-16 sm:mt-32">
	<div class="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
		<div class="lg:pl-20">
			<div class="max-w-xs px-2.5 lg:max-w-none">
				<img
					src="/img/gabriel.webp"
					alt={copy.about.photoAlt}
					width="900"
					height="1200"
					sizes="(min-width: 1024px) 32rem, 20rem"
					class="aspect-square rotate-3 rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
				/>
			</div>
		</div>

		<div class="lg:order-first lg:row-span-2">
			<h1 class="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
				{copy.about.title}
			</h1>
			<div class="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
				{#each copy.about.paragraphs as paragraph (paragraph)}
					<p>{paragraph}</p>
				{/each}
			</div>
		</div>

		<div class="lg:pl-20">
			<h2 class="sr-only">{copy.about.elsewhere}</h2>
			<ul>
				{#each links as link, i (link.href)}
					<li class="flex" class:mt-4={i > 0}>
						<a
							href={link.href}
							rel="me"
							class="group flex text-sm font-medium text-zinc-800 transition hover:text-accent-500 dark:text-zinc-200"
						>
							<Icon name={link.icon} class={iconClass(link.icon)} />
							<span class="ml-4">{copy.home.follow(link.label)}</span>
						</a>
					</li>
				{/each}
				<li class="mt-8 flex border-t border-zinc-100 pt-8 dark:border-zinc-700/40">
					<a
						href={`mailto:${site.email}`}
						class="group flex text-sm font-medium text-zinc-800 transition hover:text-accent-500 dark:text-zinc-200"
					>
						<Icon
							name="mail"
							class="h-6 w-6 flex-none stroke-zinc-500 transition group-hover:stroke-accent-500"
						/>
						<span class="ml-4">{site.email}</span>
					</a>
				</li>
			</ul>
		</div>
	</div>
</Container>

<Container class="mt-24 sm:mt-32">
	<section id="profile" aria-labelledby="profile-title" class="scroll-mt-8">
		<header class="max-w-2xl">
			<h2
				id="profile-title"
				class="text-3xl font-bold tracking-tight text-zinc-800 sm:text-4xl dark:text-zinc-100"
			>
				{copy.about.profile}
			</h2>
		</header>

		<div class="mt-16 space-y-20 sm:mt-20">
			<Section id="experience" title={copy.about.experience}>
				<ol class="space-y-12">
					{#each jobs as job, i (job.company + job.from)}
						<li class="flex flex-col">
							<h3
								class="flex flex-wrap items-center gap-x-2 text-base font-semibold tracking-tight text-zinc-800 dark:text-zinc-100"
							>
								<span
									class="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold {companyHue(
										i
									)}"
									aria-hidden="true"
								>
									{job.company.charAt(0)}
								</span>
								{job.company}
								<span class="font-normal text-zinc-500 dark:text-zinc-400">· {job.role}</span>
							</h3>
							<p
								class="relative order-first mb-3 flex items-center pl-3.5 text-sm text-zinc-400 dark:text-zinc-500"
							>
								<span class="absolute inset-y-0 left-0 flex items-center" aria-hidden="true">
									<span class="h-4 w-0.5 rounded-full bg-accent-500/70 dark:bg-accent-400/70"
									></span>
								</span>
								<time datetime={job.from}>{formatMonth(job.from, data.lang)}</time>
								<span class="mx-1.5" aria-hidden="true">—</span>
								{#if job.to}<time datetime={job.to}>
										{formatMonth(job.to, data.lang)}
									</time>{:else}{copy.home.now}{/if}
							</p>
							<p class="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{job.summary[data.lang]}</p>
							<ul class="mt-3 flex flex-wrap gap-1.5" aria-label="Stack">
								{#each job.stack as tool (tool)}
									<li
										class="rounded-full bg-accent-50 px-2.5 text-xs font-medium text-sky-700 ring-1 ring-sky-600/10 dark:bg-accent-400/10 dark:text-sky-300 dark:ring-sky-400/20"
									>
										{tool}
									</li>
								{/each}
							</ul>
						</li>
					{/each}
				</ol>
			</Section>

			<Section id="skills" title={copy.about.skills}>
				<dl class="space-y-8">
					{#each skills as group (group.area['en-US'])}
						<div>
							<dt class="text-base font-semibold tracking-tight text-zinc-800 dark:text-zinc-100">
								{group.area[data.lang]}
							</dt>
							<dd class="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
								{group.items.join(', ')}
							</dd>
						</div>
					{/each}
				</dl>
			</Section>

			<Section id="education" title={copy.about.education}>
				<ul class="space-y-8">
					{#each education as item (item.from)}
						<li>
							<h3 class="text-base font-semibold tracking-tight text-zinc-800 dark:text-zinc-100">
								{item.degree[data.lang]}
							</h3>
							<p class="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
								{item.school} ·
								{item.to ? `${item.from}–${item.to}` : `${copy.about.since} ${item.from}`}
							</p>
						</li>
					{/each}
				</ul>
			</Section>

			<Section id="research" title={copy.about.research}>
				<ul class="space-y-8">
					{#each research as item (item.name)}
						<li>
							<h3 class="text-base font-semibold tracking-tight text-zinc-800 dark:text-zinc-100">
								{item.name}
							</h3>
							<p class="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
								{item.description[data.lang]}
							</p>
						</li>
					{/each}
				</ul>
			</Section>

			<Section id="certifications" title={copy.about.certifications}>
				<ul class="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
					{#each certifications as cert (cert)}<li>{cert}</li>{/each}
				</ul>
			</Section>

			<Section id="languages" title={copy.about.languages}>
				<ul class="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
					{#each spokenLanguages as item (item.language['en-US'])}
						<li>
							<span class="font-medium text-zinc-800 dark:text-zinc-200">
								{item.language[data.lang]}
							</span>
							· {item.level[data.lang]}
						</li>
					{/each}
				</ul>
			</Section>
		</div>
	</section>
</Container>
