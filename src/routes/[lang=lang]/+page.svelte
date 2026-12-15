<script lang="ts">
	import PostCard from '#lib/components/PostCard.svelte'
	import Seo from '#lib/components/Seo.svelte'
	import Button from '#lib/components/ui/Button.svelte'
	import Container from '#lib/components/ui/Container.svelte'
	import Icon, { type IconName } from '#lib/components/ui/Icon.svelte'
	import { companyHue, languageColour } from '#lib/hues.ts'
	import { t } from '#lib/i18n.ts'
	import { jobs, site, social } from '#lib/site.ts'
	import type { PageProps } from './$types'

	let { data }: PageProps = $props()
	const copy = $derived(t(data.lang))

	const socials: { href: string; label: string; icon: IconName }[] = [
		{ href: social.github, label: 'GitHub', icon: 'github' },
		{ href: social.linkedin, label: 'LinkedIn', icon: 'linkedin' },
		{ href: social.medium, label: 'Medium', icon: 'medium' },
		{ href: social.twitter, label: 'X', icon: 'x' },
		{ href: social.instagram, label: 'Instagram', icon: 'instagram' }
	]

	const year = (yearMonth: string) => yearMonth.slice(0, 4)
	const ring =
		'relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full shadow-md ring-1 shadow-zinc-800/5 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0'
</script>

<Seo lang={data.lang} description={`${copy.home.role} ${copy.home.intro}`} />

<Container class="mt-24">
	<div class="max-w-2xl">
		<img
			src="/img/avatar-192.webp"
			alt={site.author}
			width="96"
			height="96"
			fetchpriority="high"
			class="h-24 w-24 rounded-full bg-zinc-100 object-cover shadow-xl ring-4 shadow-sky-900/20 ring-white dark:bg-zinc-800 dark:ring-zinc-900"
		/>
		<h1 class="mt-8 text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
			{copy.home.role}
		</h1>
		<p class="mt-6 text-base text-zinc-600 dark:text-zinc-400">{copy.home.intro}</p>
		<ul class="mt-6 flex gap-6">
			{#each socials as link (link.href)}
				<li>
					<a href={link.href} rel="me" class="group -m-1 block p-1">
						<Icon
							name={link.icon}
							class="h-6 w-6 transition {link.icon === 'instagram'
								? 'stroke-zinc-500 group-hover:stroke-zinc-600 dark:stroke-zinc-400 dark:group-hover:stroke-zinc-300'
								: 'fill-zinc-500 group-hover:fill-zinc-600 dark:fill-zinc-400 dark:group-hover:fill-zinc-300'}"
						/>
						<span class="sr-only">{copy.home.follow(link.label)}</span>
					</a>
				</li>
			{/each}
		</ul>
	</div>
</Container>

<Container class="mt-24 md:mt-28">
	<div class="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
		<section aria-labelledby="recent-title" class="flex flex-col gap-16">
			<h2 id="recent-title" class="sr-only">{copy.home.recent}</h2>
			{#each data.posts as post (post.slug)}
				<PostCard {post} lang={data.lang} />
			{:else}
				<p class="text-sm text-zinc-600 dark:text-zinc-400">{copy.writing.empty}</p>
			{/each}
			<a
				href={`/${data.lang}/posts`}
				class="flex items-center text-sm font-medium text-accent-500 hover:text-accent-600 dark:hover:text-accent-400"
			>
				{copy.home.allWriting}
				<Icon name="arrow-right" class="ml-1.5 h-4 w-4 stroke-2" />
			</a>
		</section>

		<div class="space-y-10 lg:pl-16 xl:pl-24">
			<section
				aria-labelledby="work-title"
				class="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40"
			>
				<h2 id="work-title" class="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
					<Icon
						name="briefcase"
						class="h-6 w-6 flex-none fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
					/>
					<span class="ml-3">{copy.home.pathTitle}</span>
				</h2>
				<ol class="mt-6 space-y-4">
					{#each jobs as job, i (job.company + job.from)}
						<li class="flex gap-4">
							<div
								class="mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full text-sm font-bold ring-1 ring-zinc-900/5 dark:ring-0 {companyHue(
									i
								)}"
								aria-hidden="true"
							>
								{job.company.charAt(0)}
							</div>
							<dl class="flex flex-auto flex-wrap gap-x-2">
								<dt class="sr-only">{data.lang === 'pt-BR' ? 'Empresa' : 'Company'}</dt>
								<dd class="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">
									{job.company}
								</dd>
								<dt class="sr-only">{data.lang === 'pt-BR' ? 'Cargo' : 'Role'}</dt>
								<dd class="text-xs text-zinc-500 dark:text-zinc-400">{job.role}</dd>
								<dt class="sr-only">{data.lang === 'pt-BR' ? 'Período' : 'Date'}</dt>
								<dd class="ml-auto text-xs text-zinc-400 dark:text-zinc-500">
									{#if job.to && year(job.to) === year(job.from)}
										<time datetime={job.from}>{year(job.from)}</time>
									{:else}
										<time datetime={job.from}>{year(job.from)}</time>
										<span aria-hidden="true">—</span>
										{#if job.to}<time datetime={job.to}>{year(job.to)}</time>{:else}{copy.home
												.now}{/if}
									{/if}
								</dd>
							</dl>
						</li>
					{/each}
				</ol>
				<Button href={`/${data.lang}/about#profile`} variant="secondary" class="group mt-6 w-full">
					{copy.home.fullProfile}
					<Icon
						name="arrow-right"
						class="h-4 w-4 stroke-zinc-400 stroke-2 transition group-active:stroke-zinc-600 dark:group-hover:stroke-zinc-50 dark:group-active:stroke-zinc-50"
					/>
				</Button>
			</section>

			<section
				aria-labelledby="gh-title"
				class="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40"
			>
				<h2 id="gh-title" class="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
					<Icon
						name="terminal"
						class="h-6 w-6 flex-none fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
					/>
					<span class="ml-3">{copy.home.githubTitle}</span>
				</h2>
				{#if data.repositories.length}
					<ol class="mt-6 space-y-4">
						{#each data.repositories as repo (repo.name)}
							<li class="flex gap-4">
								<div class={ring} aria-hidden="true">
									<Icon name="github" class="h-5 w-5 fill-zinc-700 dark:fill-zinc-300" />
								</div>
								<dl class="flex min-w-0 flex-auto flex-wrap gap-x-2">
									<dt class="sr-only">{data.lang === 'pt-BR' ? 'Repositório' : 'Repository'}</dt>
									<dd class="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">
										<a href={repo.url} class="hover:text-accent-500 dark:hover:text-accent-400">
											{repo.name}
										</a>
									</dd>
									<dt class="sr-only">{data.lang === 'pt-BR' ? 'Linguagem' : 'Language'}</dt>
									<dd class="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
										<span
											class="h-2 w-2 rounded-full"
											style:background-color={languageColour(repo.language)}
											aria-hidden="true"
										></span>
										{repo.language ?? '—'}
									</dd>
									<dt class="sr-only">{data.lang === 'pt-BR' ? 'Último push' : 'Last push'}</dt>
									<dd class="ml-auto text-xs text-zinc-400 dark:text-zinc-500">
										<time datetime={repo.pushedAt}>{new Date(repo.pushedAt).getUTCFullYear()}</time>
									</dd>
								</dl>
							</li>
						{/each}
					</ol>
				{:else}
					<p class="mt-6 text-sm text-zinc-600 dark:text-zinc-400">{copy.home.githubEmpty}</p>
				{/if}
				<Button
					href={`${social.github}?tab=repositories`}
					variant="secondary"
					class="group mt-6 w-full"
				>
					{copy.home.githubAll}
					<Icon
						name="arrow-right"
						class="h-4 w-4 stroke-zinc-400 stroke-2 transition group-active:stroke-zinc-600 dark:group-hover:stroke-zinc-50 dark:group-active:stroke-zinc-50"
					/>
				</Button>
			</section>
		</div>
	</div>
</Container>
