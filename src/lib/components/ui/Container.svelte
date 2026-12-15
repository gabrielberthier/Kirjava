<script lang="ts">
	import type { Snippet } from 'svelte'

	interface Props {
		class?: string
		children: Snippet
	}
	let { class: className = '', children }: Props = $props()
</script>

<!-- Spotlight's outer and inner containers: the white sheet's padding, then the reading width. -->
<div class="sm:px-8 {className}">
	<div class="mx-auto w-full max-w-7xl lg:px-8">
		<div class="relative px-4 sm:px-8 lg:px-12">
			<div class="mx-auto max-w-2xl lg:max-w-5xl">
				{@render children()}
			</div>
		</div>
	</div>
</div>
