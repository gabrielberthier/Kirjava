<script lang="ts">
	import { paperAt } from '#lib/paper.ts'

	interface Props {
		name: string
		/** Position in the list, so neighbouring stamps get different paper. */
		index: number
	}
	let { name, index }: Props = $props()
	const tilt = $derived([-4, 3, -2, 4, -3, 2][index % 6])
</script>

<span class="stamp paper-{paperAt(index + 1)}" style:--tilt="{tilt}deg" aria-hidden="true">
	{name.charAt(0)}
</span>

<style>
	.stamp {
		display: grid;
		place-items: center;
		width: 2.5rem;
		height: 2.5rem;
		flex: none;
		background: var(--paper);
		color: var(--print);
		filter: brightness(var(--paper-dim));
		outline: 1.5px solid var(--print);
		outline-offset: -0.25rem;
		font-family: var(--font-display);
		font-size: 1.15rem;
		line-height: 1;
		rotate: var(--tilt);
	}
</style>
