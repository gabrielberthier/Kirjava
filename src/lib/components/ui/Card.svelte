<script lang="ts">
	import type { Snippet } from 'svelte'
	import Icon from './Icon.svelte'

	interface Props {
		as?: 'article' | 'li' | 'div'
		/** Makes the whole card a link, with Spotlight's hover panel. */
		href?: string
		title: string
		titleTag?: 'h2' | 'h3'
		/** Language of the title and description, when it differs from the page's. */
		lang?: string
		rel?: string
		class?: string
		eyebrow?: Snippet
		description?: string
		cta?: string
		children?: Snippet
	}
	let {
		as = 'div',
		href,
		title,
		titleTag = 'h2',
		lang,
		rel,
		class: className = '',
		eyebrow,
		description,
		cta,
		children
	}: Props = $props()
</script>

<svelte:element this={as} class="group relative flex flex-col items-start {className}">
	<svelte:element
		this={titleTag}
		{lang}
		class="text-base font-semibold tracking-tight text-zinc-800 dark:text-zinc-100"
	>
		{#if href}
			<div
				class="absolute -inset-x-4 -inset-y-6 z-0 scale-95 bg-zinc-50 opacity-0 transition group-hover:scale-100 group-hover:opacity-100 sm:-inset-x-6 sm:rounded-2xl dark:bg-zinc-800/50"
			></div>
			<a {href} {rel} class="focus-visible:outline-none">
				<span
					class="absolute -inset-x-4 -inset-y-6 z-20 sm:-inset-x-6 sm:rounded-2xl [a:focus-visible>&]:outline-2 [a:focus-visible>&]:outline-accent-500"
				></span>
				<span class="relative z-10">{title}</span>
			</a>
		{:else}
			{title}
		{/if}
	</svelte:element>
	{#if eyebrow}{@render eyebrow()}{/if}
	{#if description}
		<p {lang} class="relative z-10 mt-2 text-sm text-zinc-600 dark:text-zinc-400">{description}</p>
	{/if}
	{@render children?.()}
	{#if cta}
		<div
			aria-hidden="true"
			class="relative z-10 mt-4 flex items-center text-sm font-medium text-accent-500"
		>
			{cta}
			<Icon name="chevron-right" class="ml-1 h-4 w-4 stroke-2" />
		</div>
	{/if}
</svelte:element>
