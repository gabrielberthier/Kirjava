<script lang="ts">
	import type { Snippet } from 'svelte'

	interface Props {
		/** Renders a <time> with this datetime. */
		datetime?: string
		/** Spotlight's short vertical bar before the text. */
		decorate?: boolean
		class?: string
		children: Snippet
	}
	let { datetime, decorate = false, class: className = '', children }: Props = $props()
</script>

<p
	class="relative z-10 order-first mb-3 flex items-center text-sm text-zinc-400 dark:text-zinc-500 {decorate
		? 'pl-3.5'
		: ''} {className}"
>
	{#if decorate}
		<span class="absolute inset-y-0 left-0 flex items-center" aria-hidden="true">
			<span class="h-4 w-0.5 rounded-full bg-accent-500/70 dark:bg-accent-400/70"></span>
		</span>
	{/if}
	{#if datetime}<time {datetime}>{@render children()}</time>{:else}{@render children()}{/if}
</p>
