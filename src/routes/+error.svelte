<script lang="ts">
	import { page } from '$app/state'
	import Shell from '#lib/components/Shell.svelte'
	import Button from '#lib/components/ui/Button.svelte'
	import Container from '#lib/components/ui/Container.svelte'
	import { defaultLocale, isLocale, t } from '#lib/i18n.ts'

	const lang = $derived.by(() => {
		const first = page.url.pathname.split('/')[1]
		return isLocale(first) ? first : defaultLocale
	})
	const copy = $derived(t(lang))
	const missing = $derived(page.status === 404)
</script>

<svelte:head>
	<title>{page.status} · Kirjava</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<Shell {lang}>
	<Container class="flex h-full items-center pt-16 sm:pt-32">
		<div class="flex flex-col items-center text-center">
			<p class="text-base font-semibold text-zinc-400 dark:text-zinc-500">{page.status}</p>
			<h1
				class="mt-4 text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100"
			>
				{missing ? copy.notFound.title : copy.notFound.error}
			</h1>
			{#if missing}
				<p class="mt-4 text-base text-zinc-600 dark:text-zinc-400">{copy.notFound.text}</p>
			{/if}
			<Button href={`/${lang}`} variant="secondary" class="mt-4">{copy.notFound.home}</Button>
		</div>
	</Container>
</Shell>
