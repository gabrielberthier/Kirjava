<script lang="ts">
	import Clothesline from '#lib/components/Clothesline.svelte'
	import Seo from '#lib/components/Seo.svelte'
	import { formatMonth, t } from '#lib/i18n.ts'
	import { cv, jobs, site, social } from '#lib/site.ts'
	import type { PageProps } from './$types'

	let { data }: PageProps = $props()
	const copy = $derived(t(data.lang))
</script>

<Seo lang={data.lang} description={`${copy.home.role} ${copy.home.intro}`} />

<section class="hero wrap">
	<div class="cover paper-canario" aria-hidden="true">
		<p class="cover-kicker mono">{copy.cover.kicker} {site.author}</p>
		<p class="cover-title display">{site.name}</p>
		<img
			class="woodcut"
			src="/img/woodcut-portrait.png"
			width="480"
			height="574"
			alt=""
			fetchpriority="high"
		/>
		<p class="cover-foot mono">{copy.cover.footer}</p>
	</div>

	<div class="intro">
		<h1 class="display">{copy.home.title}</h1>
		<p class="role">{copy.home.role}</p>
		<p class="lede">{copy.home.intro}</p>
		<p class="actions">
			<a class="button" href={`/${data.lang}/posts`}>{copy.home.readWriting}</a>
			<a class="text-link" href={`/${data.lang}/about`}>{copy.home.aboutMe}</a>
		</p>
	</div>
</section>

{#if data.posts.length}
	<section class="wrap block" aria-labelledby="line-title">
		<div class="section-head">
			<h2 id="line-title">{copy.home.lineTitle}</h2>
			<a class="text-link" href={`/${data.lang}/posts`}>{copy.home.allWriting} →</a>
		</div>
		<p class="section-lede">{copy.home.lineText}</p>
		<div class="line-space">
			<Clothesline posts={data.posts} lang={data.lang} />
		</div>
	</section>
{/if}

<section class="wrap block split">
	<div aria-labelledby="path-title">
		<h2 id="path-title" class="minor">{copy.home.pathTitle}</h2>
		<ol class="jobs">
			{#each jobs as job (job.company + job.from)}
				<li>
					<img src={job.logo} alt="" width="40" height="40" loading="lazy" />
					<div>
						<p class="company">{job.company}</p>
						<p class="role-name">{job.role}</p>
					</div>
					<p class="when mono">
						<time datetime={job.from}>{formatMonth(job.from, data.lang)}</time>
						–
						{#if job.to}<time datetime={job.to}>{formatMonth(job.to, data.lang)}</time>{:else}{copy
								.home.now}{/if}
					</p>
				</li>
			{/each}
		</ol>
		<a class="text-link" href={cv.href} download>{copy.home.cv} ({cv.year}, PDF) ↓</a>
	</div>

	<div aria-labelledby="gh-title">
		<h2 id="gh-title" class="minor">{copy.home.githubTitle}</h2>
		{#if data.repositories.length}
			<ul class="repos">
				{#each data.repositories as repo (repo.name)}
					<li>
						<a href={repo.url}>{repo.name}</a>
						{#if repo.description}<p>{repo.description}</p>{/if}
						<p class="mono repo-meta">
							{repo.language ?? '—'} · {new Date(repo.pushedAt).getUTCFullYear()}
						</p>
					</li>
				{/each}
			</ul>
		{:else}
			<p class="section-lede">{copy.home.githubEmpty}</p>
		{/if}
		<a class="text-link" href={`${social.github}?tab=repositories`}>{copy.home.githubAll} →</a>
	</div>
</section>

<style>
	.hero {
		display: grid;
		grid-template-columns: minmax(15rem, 22rem) 1fr;
		align-items: center;
		gap: clamp(2.5rem, 7vw, 6rem);
		padding-block: clamp(3rem, 7vw, 6rem) clamp(3rem, 6vw, 5rem);
	}

	/* A cordel cover: printed border, title, woodcut, imprint. */
	.cover {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.6rem;
		padding: 1.6rem 1.5rem 1.4rem;
		background: var(--paper);
		color: var(--print);
		outline: 2px solid var(--print);
		outline-offset: -0.7rem;
		filter: brightness(var(--paper-dim));
		rotate: -2deg;
		box-shadow: 0 30px 40px -28px rgb(0 0 0 / 0.55);
		animation: hang-in 1.1s var(--ease) both;
		transform-origin: 50% 0;
	}
	.cover-kicker {
		font-size: 0.72rem;
		text-transform: uppercase;
		letter-spacing: 0.12em;
	}
	.cover-title {
		font-size: clamp(2.6rem, 2rem + 2.5vw, 3.6rem);
		line-height: 0.9;
		text-transform: uppercase;
		letter-spacing: 0.01em;
	}
	.woodcut {
		width: 100%;
		max-width: 15rem;
		mix-blend-mode: multiply;
	}
	.cover-foot {
		width: 100%;
		padding-top: 0.5rem;
		border-top: 1.5px solid var(--print);
		text-align: center;
		font-size: 0.72rem;
		text-transform: uppercase;
		letter-spacing: 0.14em;
	}

	@keyframes hang-in {
		from {
			rotate: 7deg;
			translate: 0 -0.75rem;
			opacity: 0;
		}
		60% {
			rotate: -3.2deg;
			opacity: 1;
		}
		to {
			rotate: -2deg;
		}
	}

	h1 {
		font-size: var(--step-4);
		line-height: 0.95;
		letter-spacing: -0.02em;
	}
	.role {
		margin-top: 1.25rem;
		font-size: var(--step-2);
		line-height: 1.3;
		font-weight: 500;
		max-width: 30rem;
	}
	.lede {
		margin-top: 1rem;
		max-width: 34rem;
		color: var(--ink-soft);
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem 1.75rem;
		margin-top: 2rem;
	}
	.button {
		display: inline-block;
		padding: 0.75rem 1.2rem;
		background: var(--ink);
		color: var(--wall);
		font-family: var(--font-mono);
		font-size: 0.9rem;
		font-weight: 700;
		text-decoration: none;
		border-radius: var(--radius);
		box-shadow: 3px 3px 0 var(--paper-canario);
		transition:
			box-shadow 0.2s var(--ease),
			translate 0.2s var(--ease);
	}
	.button:hover {
		translate: -1px -1px;
		box-shadow: 5px 5px 0 var(--paper-canario);
	}

	.block {
		padding-top: clamp(3rem, 7vw, 5rem);
	}
	.line-space {
		margin-top: 2.5rem;
	}

	.split {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr));
		gap: 3rem clamp(2rem, 6vw, 5rem);
	}
	.minor {
		font-family: var(--font-display);
		font-weight: 400;
		font-size: var(--step-2);
		margin-bottom: 1.25rem;
	}

	.jobs,
	.repos {
		display: grid;
		gap: 1.1rem;
		margin-bottom: 1.5rem;
		padding: 0;
		list-style: none;
	}
	.jobs li {
		display: grid;
		grid-template-columns: 2.5rem 1fr auto;
		align-items: center;
		gap: 0.9rem;
	}
	.jobs img {
		width: 2.5rem;
		height: 2.5rem;
		padding: 0.3rem;
		border-radius: 50%;
		background: #fff;
		border: 1px solid var(--rule);
		object-fit: contain;
	}
	.company {
		font-weight: 650;
	}
	.role-name {
		color: var(--ink-soft);
		font-size: 0.95rem;
	}
	.when {
		color: var(--ink-soft);
		white-space: nowrap;
	}

	.repos li {
		padding-left: 1rem;
		border-left: 3px solid var(--rule);
	}
	.repos a {
		font-weight: 650;
		color: var(--ink);
	}
	.repos p {
		color: var(--ink-soft);
		font-size: 0.95rem;
	}
	.repo-meta {
		margin-top: 0.15rem;
	}

	@media (max-width: 46rem) {
		.hero {
			grid-template-columns: 1fr;
		}
		.cover {
			width: min(100%, 15rem);
			margin-inline: auto;
		}
		.jobs li {
			grid-template-columns: 2.5rem 1fr;
		}
		.when {
			grid-column: 2;
		}
	}
</style>
