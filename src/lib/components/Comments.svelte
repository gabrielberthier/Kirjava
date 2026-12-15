<script lang="ts">
	import { t, type Locale } from '#lib/i18n.ts'
	import { disqusShortname, site } from '#lib/site.ts'

	interface Props {
		slug: string
		title: string
		lang: Locale
	}
	let { slug, title, lang }: Props = $props()
	const copy = $derived(t(lang))

	let section: HTMLElement | undefined = $state()
	/** Disqus is heavy, so it only loads once the reader gets near the comments. */
	let near = $state(false)

	$effect(() => {
		if (!section || near) return
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) {
					near = true
					observer.disconnect()
				}
			},
			{ rootMargin: '600px 0px' }
		)
		observer.observe(section)
		return () => observer.disconnect()
	})

	// Load the thread, or switch it when the reader moves to another post.
	$effect(() => {
		if (!near) return
		// The slug is the thread's identity, so both languages share one thread.
		const page = { url: `${site.url}/${lang}/posts/${slug}`, identifier: slug, title }
		const language = lang === 'pt-BR' ? 'pt_BR' : 'en'
		const config: NonNullable<Window['disqus_config']> = function () {
			this.page.url = page.url
			this.page.identifier = page.identifier
			this.page.title = page.title
			this.language = language
		}
		window.disqus_config = config

		if (window.DISQUS) {
			window.DISQUS.reset({ reload: true, config })
		} else if (!document.getElementById('disqus-embed')) {
			const script = document.createElement('script')
			script.id = 'disqus-embed'
			script.src = `https://${disqusShortname}.disqus.com/embed.js`
			script.async = true
			script.dataset.timestamp = String(Date.now())
			document.body.append(script)
		}
	})

	// Disqus picks its colours from the page when it loads, so reload it when the theme changes.
	$effect(() => {
		if (!near) return
		const observer = new MutationObserver(() => {
			const config = window.disqus_config
			if (window.DISQUS && config) window.DISQUS.reset({ reload: true, config })
		})
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ['data-theme']
		})
		return () => observer.disconnect()
	})
</script>

<section
	bind:this={section}
	aria-labelledby="comments-title"
	class="mt-16 border-t border-zinc-100 pt-10 dark:border-zinc-700/40"
>
	<h2
		id="comments-title"
		class="text-xl font-semibold tracking-tight text-zinc-800 dark:text-zinc-100"
	>
		{copy.comments.title}
	</h2>
	<p class="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{copy.comments.via}</p>
	<!-- Its colours are set in app.css, in hex, because Disqus reads them. -->
	{#if !near}
		<p class="mt-8 text-sm text-zinc-400 dark:text-zinc-500">{copy.comments.loading}</p>
	{/if}
	<div id="disqus_thread" class="mt-8 min-h-40"></div>
	<noscript>
		<p class="text-sm text-zinc-500">{copy.comments.noScript}</p>
	</noscript>
</section>
