<script lang="ts">
	import { afterNavigate } from '$app/navigation'
	import { page } from '$app/state'
	import { localizePath, otherLocale, t, type Locale } from '#lib/i18n.ts'
	import { site } from '#lib/site.ts'
	import ThemeToggle from './ThemeToggle.svelte'
	import Container from './ui/Container.svelte'
	import Icon from './ui/Icon.svelte'

	interface Props {
		lang: Locale
	}
	let { lang }: Props = $props()

	const copy = $derived(t(lang))
	const links = $derived([
		{ href: `/${lang}/about`, label: copy.nav.about },
		{ href: `/${lang}/posts`, label: copy.nav.writing },
		{ href: `/${lang}/projects`, label: copy.nav.projects },
		{ href: `/${lang}/speaking`, label: copy.nav.speaking },
		{ href: `/${lang}/books`, label: copy.nav.books }
	])
	const other = $derived(otherLocale(lang))
	const isHome = $derived(page.url.pathname === `/${lang}`)

	function current(href: string) {
		const path = page.url.pathname
		return path === href || path.startsWith(`${href}/`)
	}

	let menu: HTMLDialogElement | undefined = $state()
	afterNavigate(() => menu?.close())

	function closeOnBackdrop(event: MouseEvent) {
		if (event.target === menu) menu?.close()
	}
</script>

<a
	href="#main"
	class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-zinc-800 focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-zinc-100"
>
	{copy.skip}
</a>

<header class="pointer-events-none relative z-50 flex flex-none flex-col">
	<div class="top-0 z-10 h-16 pt-6">
		<Container class="w-full">
			<div class="relative flex gap-4">
				<div class="flex flex-1">
					{#if !isHome}
						<a
							href={`/${lang}`}
							aria-label={site.author}
							class="pointer-events-auto h-10 w-10 rounded-full bg-white/90 p-0.5 shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-sm dark:bg-zinc-800/90 dark:ring-white/10"
						>
							<img
								src="/img/avatar-128.webp"
								alt=""
								width="36"
								height="36"
								class="h-9 w-9 rounded-full bg-zinc-100 object-cover dark:bg-zinc-800"
							/>
						</a>
					{/if}
				</div>

				<div class="flex flex-1 justify-end md:justify-center">
					<!-- Mobile: a "Menu" pill that opens the links in a modal panel. -->
					<button
						type="button"
						onclick={() => menu?.showModal()}
						class="group pointer-events-auto flex items-center rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-zinc-800 shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-sm md:hidden dark:bg-zinc-800/90 dark:text-zinc-200 dark:ring-white/10 dark:hover:ring-white/20"
					>
						{copy.menu.open}
						<Icon
							name="chevron-down"
							class="ml-2 h-auto w-3 stroke-zinc-500 stroke-2 group-hover:stroke-zinc-700 dark:group-hover:stroke-zinc-400"
						/>
					</button>

					<nav aria-label={copy.menu.title} class="pointer-events-auto hidden md:block">
						<ul
							class="flex rounded-full bg-white/90 px-3 text-sm font-medium text-zinc-800 shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-sm dark:bg-zinc-800/90 dark:text-zinc-200 dark:ring-white/10"
						>
							{#each links as link (link.href)}
								{@const active = current(link.href)}
								<li>
									<a
										href={link.href}
										aria-current={active ? 'page' : undefined}
										class="relative block px-3 py-2 transition {active
											? 'text-accent-500 dark:text-accent-400'
											: 'hover:text-accent-500 dark:hover:text-accent-400'}"
									>
										{link.label}
										{#if active}
											<span
												class="absolute inset-x-1 -bottom-px h-px bg-linear-to-r from-accent-500/0 via-accent-500/40 to-accent-500/0 dark:from-accent-400/0 dark:via-accent-400/40 dark:to-accent-400/0"
											></span>
										{/if}
									</a>
								</li>
							{/each}
						</ul>
					</nav>
				</div>

				<div class="flex justify-end md:flex-1">
					<div class="pointer-events-auto flex gap-2">
						<a
							href={localizePath(page.url.pathname, other)}
							hreflang={other}
							lang={other}
							data-sveltekit-preload-data="tap"
							class="flex items-center rounded-full bg-white/90 px-3 py-2 text-sm font-semibold text-zinc-600 shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-sm transition hover:text-accent-500 dark:bg-zinc-800/90 dark:text-zinc-300 dark:ring-white/10 dark:hover:text-accent-400 dark:hover:ring-white/20"
						>
							<span aria-hidden="true">{other === 'en-US' ? 'EN' : 'PT'}</span>
							<span class="sr-only">{copy.switchTo}</span>
						</a>
						<ThemeToggle labels={copy.theme} />
					</div>
				</div>
			</div>
		</Container>
	</div>
</header>

<dialog
	bind:this={menu}
	onclick={closeOnBackdrop}
	aria-label={copy.menu.title}
	class="fixed inset-x-0 top-8 mx-auto my-0 w-[calc(100%-2rem)] max-w-none origin-top rounded-3xl bg-white p-8 ring-1 ring-zinc-900/5 backdrop:bg-zinc-800/40 backdrop:backdrop-blur-xs md:hidden dark:bg-zinc-900 dark:ring-zinc-800 dark:backdrop:bg-black/80"
>
	<div class="flex flex-row-reverse items-center justify-between">
		<button type="button" onclick={() => menu?.close()} class="-m-1 p-1">
			<Icon name="close" class="h-6 w-6 text-zinc-500 dark:text-zinc-400" />
			<span class="sr-only">{copy.menu.close}</span>
		</button>
		<h2 class="text-sm font-medium text-zinc-600 dark:text-zinc-400">{copy.menu.title}</h2>
	</div>
	<nav class="mt-6">
		<ul
			class="-my-2 divide-y divide-zinc-100 text-base text-zinc-800 dark:divide-zinc-100/5 dark:text-zinc-300"
		>
			{#each links as link (link.href)}
				<li>
					<a
						href={link.href}
						aria-current={current(link.href) ? 'page' : undefined}
						class="block py-2 aria-[current=page]:text-accent-500"
					>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
</dialog>
