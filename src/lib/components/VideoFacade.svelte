<script lang="ts">
	import Icon from './ui/Icon.svelte'

	interface Props {
		id: string
		title: string
		thumbnail: string
		playLabel: string
	}
	let { id, title, thumbnail, playLabel }: Props = $props()
	let playing = $state(false)

	function play(event: MouseEvent) {
		// Without JavaScript (or with a modifier key) the link simply opens YouTube.
		if (event.metaKey || event.ctrlKey || event.shiftKey) return
		event.preventDefault()
		playing = true
	}
</script>

<div
	class="relative aspect-video overflow-hidden rounded-2xl bg-black ring-1 ring-zinc-900/5 dark:ring-white/10"
>
	{#if playing}
		<iframe
			src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
			{title}
			allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
			referrerpolicy="strict-origin-when-cross-origin"
			allowfullscreen
			class="block h-full w-full border-0"
		></iframe>
	{:else}
		<a
			href={`https://www.youtube.com/watch?v=${id}`}
			onclick={play}
			class="group block h-full w-full"
		>
			<img
				src={thumbnail}
				alt=""
				width="1280"
				height="720"
				loading="lazy"
				class="h-full w-full object-cover transition group-hover:opacity-85"
			/>
			<span
				class="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-1/2 items-center justify-center rounded-full bg-white/90 shadow-lg shadow-zinc-800/20 ring-1 ring-zinc-900/5 transition group-hover:scale-105"
				aria-hidden="true"
			>
				<Icon name="play" class="ml-1 h-7 w-7 fill-zinc-800 stroke-zinc-800" />
			</span>
			<span class="sr-only">{playLabel}: {title}</span>
		</a>
	{/if}
</div>
