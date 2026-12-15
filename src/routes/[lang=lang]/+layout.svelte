<script lang="ts">
	import Shell from '#lib/components/Shell.svelte'
	import type { LayoutProps } from './$types'

	let { data, children }: LayoutProps = $props()
</script>

<Shell lang={data.lang}>
	{@render children()}
</Shell>
