<script lang="ts">
	import { t, type Locale } from '#lib/i18n.ts'
	import { site, social } from '#lib/site.ts'

	interface Props {
		lang: Locale
	}
	let { lang }: Props = $props()
	const copy = $derived(t(lang))
	const year = new Date().getFullYear()
</script>

<footer class="site-footer">
	<div class="wrap inner">
		<p class="mono">
			© {site.since}–{year}
			{site.author}
		</p>
		<ul class="mono">
			<li><a href="/rss.xml">{copy.footer.feed}</a></li>
			<li><a href={social.medium} rel="me">Medium</a></li>
			<li><a href={social.github} rel="me">GitHub</a></li>
			<li><a href={social.linkedin} rel="me">LinkedIn</a></li>
			<li><a href={`mailto:${site.email}`}>{site.email}</a></li>
		</ul>
	</div>
</footer>

<style>
	.site-footer {
		margin-top: clamp(4rem, 10vw, 8rem);
		border-top: 1px solid var(--rule);
		color: var(--ink-soft);
	}
	.inner {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 1rem 2rem;
		padding-block: 2rem 2.5rem;
	}
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem 1.25rem;
		padding: 0;
		list-style: none;
	}
	a {
		color: var(--ink-soft);
	}
	a:hover {
		color: var(--ink);
	}
</style>
