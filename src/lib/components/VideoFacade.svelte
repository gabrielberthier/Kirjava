<script lang="ts">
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

<div class="video">
	{#if playing}
		<iframe
			src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
			{title}
			allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
			referrerpolicy="strict-origin-when-cross-origin"
			allowfullscreen
		></iframe>
	{:else}
		<a href={`https://www.youtube.com/watch?v=${id}`} onclick={play}>
			<img src={thumbnail} alt="" width="1280" height="720" loading="lazy" />
			<span class="play" aria-hidden="true"></span>
			<span class="visually-hidden">{playLabel}: {title}</span>
		</a>
	{/if}
</div>

<style>
	.video {
		position: relative;
		aspect-ratio: 16 / 9;
		background: #000;
		border-radius: var(--radius);
		overflow: hidden;
	}
	a,
	iframe {
		display: block;
		width: 100%;
		height: 100%;
		border: 0;
	}
	img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: opacity 0.3s;
	}
	a:hover img {
		opacity: 0.85;
	}
	.play {
		position: absolute;
		inset: 50% auto auto 50%;
		width: 5rem;
		height: 5rem;
		translate: -50% -50%;
		border-radius: 50%;
		background: var(--print);
		box-shadow: 0 0 0 5px var(--paper-canario);
		transition: scale 0.2s var(--ease);
	}
	.play::after {
		content: '';
		position: absolute;
		inset: 50% auto auto 54%;
		translate: -50% -50%;
		border-style: solid;
		border-width: 0.9rem 0 0.9rem 1.5rem;
		border-color: transparent transparent transparent var(--paper-canario);
	}
	a:hover .play {
		scale: 1.08;
	}
</style>
