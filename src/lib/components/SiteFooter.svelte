<script lang="ts">
	import { t, type Locale } from '#lib/i18n.ts'
	import { site, social } from '#lib/site.ts'
	import Container from './ui/Container.svelte'

	interface Props {
		lang: Locale
	}
	let { lang }: Props = $props()
	const copy = $derived(t(lang))
	const year = new Date().getFullYear()
	const links = $derived([
		{ href: `/${lang}/about`, label: copy.nav.about },
		{ href: `/${lang}/posts`, label: copy.nav.writing },
		{ href: `/${lang}/projects`, label: copy.nav.projects },
		{ href: `/${lang}/speaking`, label: copy.nav.speaking },
		{ href: `/${lang}/books`, label: copy.nav.books },
		{ href: '/rss.xml', label: copy.footer.feed },
		{ href: social.medium, label: 'Medium' }
	])
</script>

<footer class="mt-32 flex-none">
	<div class="sm:px-8">
		<div class="mx-auto w-full max-w-7xl lg:px-8">
			<div class="border-t border-zinc-100 pt-10 pb-16 dark:border-zinc-700/40">
				<Container>
					<div class="flex flex-col items-center justify-between gap-6 md:flex-row">
						<ul
							class="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm font-medium text-zinc-800 dark:text-zinc-200"
						>
							{#each links as link (link.href)}
								<li>
									<a
										href={link.href}
										class="transition hover:text-accent-500 dark:hover:text-accent-400"
									>
										{link.label}
									</a>
								</li>
							{/each}
						</ul>
						<p class="text-sm text-zinc-400 dark:text-zinc-500">
							&copy; {site.since}–{year}
							{site.author}.
						</p>
					</div>
				</Container>
			</div>
		</div>
	</div>
</footer>
