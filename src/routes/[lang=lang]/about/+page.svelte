<script lang="ts">
	import CompanyStamp from '#lib/components/CompanyStamp.svelte'
	import Seo from '#lib/components/Seo.svelte'
	import { formatMonth, t } from '#lib/i18n.ts'
	import {
		certifications,
		education,
		jobs,
		research,
		site,
		skills,
		social,
		spokenLanguages
	} from '#lib/site.ts'
	import type { PageProps } from './$types'

	let { data }: PageProps = $props()
	const copy = $derived(t(data.lang))
	const links = [
		{ label: 'GitHub', href: social.github },
		{ label: 'Medium', href: social.medium },
		{ label: 'LinkedIn', href: social.linkedin },
		{ label: 'X / Twitter', href: social.twitter },
		{ label: 'Instagram', href: social.instagram }
	]
</script>

<Seo lang={data.lang} title={copy.nav.about} description={copy.about.title} />

<div class="wrap about">
	<header class="page-head head">
		<h1>{copy.about.title}</h1>
	</header>

	<figure class="photo">
		<img src="/img/gabriel.webp" width="900" height="1200" alt={copy.about.photoAlt} />
	</figure>

	<div class="text">
		{#each copy.about.paragraphs as paragraph, i (i)}
			<p>{paragraph}</p>
		{/each}
	</div>

	<aside class="elsewhere" aria-labelledby="elsewhere-title">
		<h2 id="elsewhere-title" class="mono">{copy.about.elsewhere}</h2>
		<ul>
			{#each links as link (link.href)}
				<li><a href={link.href} rel="me">{link.label}</a></li>
			{/each}
			<li><a href={`mailto:${site.email}`}>{site.email}</a></li>
		</ul>
	</aside>
</div>

<section id="profile" class="wrap profile" aria-labelledby="profile-title">
	<h2 id="profile-title" class="display">{copy.about.profile}</h2>

	<div class="profile-grid">
		<section aria-labelledby="exp-title">
			<h3 id="exp-title" class="label mono">{copy.about.experience}</h3>
			<ol class="timeline">
				{#each jobs as job, i (job.company + job.from)}
					<li>
						<CompanyStamp name={job.company} index={i} />
						<div class="job">
							<p class="job-head">
								<strong>{job.company}</strong>
								<span>{job.role}</span>
							</p>
							<p class="when mono">
								<time datetime={job.from}>{formatMonth(job.from, data.lang)}</time>
								–
								{#if job.to}<time datetime={job.to}>
										{formatMonth(job.to, data.lang)}
									</time>{:else}{copy.home.now}{/if}
							</p>
							<p class="summary">{job.summary[data.lang]}</p>
							<p class="stack mono">{job.stack.join(' · ')}</p>
						</div>
					</li>
				{/each}
			</ol>
		</section>

		<div class="facts">
			<section aria-labelledby="skills-title">
				<h3 id="skills-title" class="label mono">{copy.about.skills}</h3>
				<dl class="skills">
					{#each skills as group (group.area['en-US'])}
						<dt>{group.area[data.lang]}</dt>
						<dd>{group.items.join(', ')}</dd>
					{/each}
				</dl>
			</section>

			<section aria-labelledby="edu-title">
				<h3 id="edu-title" class="label mono">{copy.about.education}</h3>
				<ul class="plain">
					{#each education as item (item.from)}
						<li>
							<strong>{item.degree[data.lang]}</strong>
							<span class="mono muted">
								{item.school} · {item.to
									? `${item.from}–${item.to}`
									: `${copy.about.since} ${item.from}`}
							</span>
						</li>
					{/each}
				</ul>
			</section>

			<section aria-labelledby="cert-title">
				<h3 id="cert-title" class="label mono">{copy.about.certifications}</h3>
				<ul class="plain">
					{#each certifications as cert (cert)}<li>{cert}</li>{/each}
				</ul>
			</section>

			<section aria-labelledby="lang-title">
				<h3 id="lang-title" class="label mono">{copy.about.languages}</h3>
				<ul class="plain">
					{#each spokenLanguages as item (item.language['en-US'])}
						<li>{item.language[data.lang]} <span class="muted">· {item.level[data.lang]}</span></li>
					{/each}
				</ul>
			</section>
		</div>
	</div>

	<section class="research" aria-labelledby="research-title">
		<h3 id="research-title" class="label mono">{copy.about.research}</h3>
		<ul>
			{#each research as item (item.name)}
				<li>
					<strong>{item.name}</strong>
					<p>{item.description[data.lang]}</p>
				</li>
			{/each}
		</ul>
	</section>
</section>

<style>
	.about {
		display: grid;
		grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
		grid-template-areas:
			'head photo'
			'text photo'
			'text elsewhere';
		gap: 0 clamp(2rem, 6vw, 5rem);
		align-items: start;
	}
	.head {
		grid-area: head;
	}
	.head h1 {
		font-size: var(--step-3);
		line-height: 1.05;
	}
	.photo {
		grid-area: photo;
		margin-top: clamp(2.5rem, 6vw, 5rem);
		padding: 0.7rem 0.7rem 2.6rem;
		background: #fbfbf8;
		rotate: 2deg;
		box-shadow: 0 24px 36px -26px rgb(0 0 0 / 0.55);
	}
	.text {
		grid-area: text;
		display: grid;
		gap: 1.2rem;
		max-width: var(--measure);
		font-size: 1.125rem;
		line-height: 1.75;
	}
	.elsewhere {
		grid-area: elsewhere;
		margin-top: 2.5rem;
	}
	.elsewhere h2 {
		color: var(--ink-soft);
		font-size: var(--step--1);
		margin-bottom: 0.75rem;
	}
	.elsewhere ul {
		display: grid;
		gap: 0.5rem;
		padding: 0;
		list-style: none;
	}
	@media (max-width: 52rem) {
		.about {
			grid-template-columns: 1fr;
			grid-template-areas: 'head' 'photo' 'text' 'elsewhere';
		}
		.photo {
			width: min(100%, 20rem);
			margin: 0 auto 2.5rem;
		}
	}

	.profile {
		margin-top: clamp(4rem, 9vw, 7rem);
		padding-top: clamp(2.5rem, 5vw, 3.5rem);
		border-top: 2px solid var(--ink);
		scroll-margin-top: 1rem;
	}
	.profile > h2 {
		font-size: var(--step-3);
		line-height: 1;
	}
	.profile-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
		gap: 3rem clamp(2rem, 6vw, 5rem);
		margin-top: 2.5rem;
	}
	.label {
		margin-bottom: 1.1rem;
		color: var(--ink-soft);
		font-size: var(--step--1);
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.1em;
	}
	.timeline {
		display: grid;
		gap: 1.75rem;
		padding: 0;
		list-style: none;
	}
	.timeline li {
		display: grid;
		grid-template-columns: 2.5rem 1fr;
		gap: 1rem;
		align-items: start;
	}
	.job-head {
		display: flex;
		flex-wrap: wrap;
		gap: 0.1rem 0.6rem;
		align-items: baseline;
	}
	.job-head span {
		color: var(--ink-soft);
	}
	.when {
		color: var(--ink-soft);
	}
	.summary {
		margin-top: 0.4rem;
	}
	.stack {
		margin-top: 0.35rem;
		color: var(--ink-faint);
		font-size: 0.78rem;
	}
	.facts {
		display: grid;
		gap: 2.25rem;
		align-content: start;
	}
	.skills {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 0.45rem 1rem;
		font-size: 0.95rem;
	}
	.skills dt {
		font-weight: 650;
	}
	.skills dd {
		color: var(--ink-soft);
	}
	.plain {
		display: grid;
		gap: 0.6rem;
		padding: 0;
		list-style: none;
	}
	.plain strong {
		display: block;
		font-weight: 650;
	}
	.muted {
		color: var(--ink-soft);
	}
	.research {
		margin-top: 3rem;
	}
	.research ul {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
		gap: 1.5rem 2.5rem;
		padding: 0;
		list-style: none;
	}
	.research li {
		padding-left: 1rem;
		border-left: 3px solid var(--sisal);
	}
	.research p {
		color: var(--ink-soft);
		font-size: 0.95rem;
	}
	@media (max-width: 52rem) {
		.profile-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
