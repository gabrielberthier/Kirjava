<script lang="ts">
	import { onMount } from 'svelte'

	interface Props {
		labels: { toDark: string; toLight: string }
	}
	let { labels }: Props = $props()

	let dark = $state(false)
	let ready = $state(false)

	onMount(() => {
		const query = matchMedia('(prefers-color-scheme: dark)')
		const sync = () => {
			const chosen = document.documentElement.dataset.theme
			dark = chosen ? chosen === 'dark' : query.matches
		}
		sync()
		ready = true
		query.addEventListener('change', sync)
		return () => query.removeEventListener('change', sync)
	})

	function toggle() {
		dark = !dark
		const theme = dark ? 'dark' : 'light'
		const systemDark = matchMedia('(prefers-color-scheme: dark)').matches
		// Matching the system again means "follow the system".
		if (dark === systemDark) {
			delete document.documentElement.dataset.theme
			localStorage.removeItem('theme')
		} else {
			document.documentElement.dataset.theme = theme
			localStorage.setItem('theme', theme)
		}
	}
</script>

<button
	type="button"
	class="toggle"
	onclick={toggle}
	disabled={!ready}
	aria-label={dark ? labels.toLight : labels.toDark}
	title={dark ? labels.toLight : labels.toDark}
>
	<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
		<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2" />
		<path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
	</svg>
</button>

<style>
	.toggle {
		display: grid;
		place-items: center;
		width: 2.5rem;
		height: 2.5rem;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: transparent;
		color: var(--ink);
		cursor: pointer;
		transition: rotate 0.4s var(--ease);
	}
	.toggle:hover {
		rotate: 180deg;
	}
	.toggle:disabled {
		opacity: 0.4;
		cursor: default;
	}
</style>
