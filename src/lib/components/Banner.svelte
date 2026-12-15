<script lang="ts">
	interface Props {
		/** The home page gets the tall banner, with the avatar on its edge. */
		tall?: boolean
	}
	let { tall = false }: Props = $props()

	// Left position (%), size (rem), duration (s) and delay (s) of each square.
	const squares = [
		[8, 1.25, 16, 0],
		[22, 4.5, 24, 3],
		[38, 1.5, 19, 7],
		[52, 7, 30, 1],
		[66, 2, 21, 5],
		[78, 5, 26, 9],
		[90, 1.75, 18, 2]
	] as const
</script>

<!-- The old site's blue banner, sitting at the top of the white sheet behind the header. -->
<div class="absolute inset-x-0 top-0 flex justify-center sm:px-8" aria-hidden="true">
	<div class="flex w-full max-w-7xl lg:px-8">
		<div
			class="relative w-full overflow-hidden bg-linear-to-r from-[#0052d4] via-[#4fa8ee] to-[#9cecfb] dark:from-[#0b2f7a] dark:via-[#155e9c] dark:to-[#1d7c95] {tall
				? 'h-52'
				: 'h-36'}"
		>
			<div class="banner-squares absolute inset-0">
				{#each squares as [left, size, duration, delay] (left)}
					<span
						style:left="{left}%"
						style:width="{size}rem"
						style:height="{size}rem"
						style:animation-duration="{duration}s"
						style:animation-delay="-{delay}s"
					></span>
				{/each}
			</div>
			<div
				class="absolute inset-x-0 bottom-0 h-16 bg-linear-to-b from-transparent to-white/25 dark:to-zinc-900/30"
			></div>
		</div>
	</div>
</div>
