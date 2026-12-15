<script lang="ts">
	import Icon from './ui/Icon.svelte'

	interface Props {
		labels: { toDark: string; toLight: string }
	}
	let { labels }: Props = $props()

	function toggle() {
		const root = document.documentElement
		const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
		root.dataset.theme = next
		// Choosing what the system already prefers means "follow the system" again.
		const systemDark = matchMedia('(prefers-color-scheme: dark)').matches
		try {
			if ((next === 'dark') === systemDark) localStorage.removeItem('theme')
			else localStorage.setItem('theme', next)
		} catch {
			// Private mode: the choice lasts for this page only.
		}
	}
</script>

<!-- Both labels exist in the markup and CSS shows the right one, so the server render is never wrong. -->
<button
	type="button"
	onclick={toggle}
	class="group rounded-full bg-white/90 px-3 py-2 shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-sm transition dark:bg-zinc-800/90 dark:ring-white/10 dark:hover:ring-white/20"
>
	<Icon
		name="sun"
		class="h-6 w-6 fill-zinc-100 stroke-zinc-500 transition group-hover:fill-zinc-200 group-hover:stroke-zinc-700 dark:hidden"
	/>
	<Icon
		name="moon"
		class="hidden h-6 w-6 fill-zinc-700 stroke-zinc-500 transition dark:block dark:group-hover:stroke-zinc-400"
	/>
	<span class="sr-only dark:hidden">{labels.toDark}</span>
	<span class="sr-only hidden dark:inline">{labels.toLight}</span>
</button>
