import { dev } from '$app/env'
import { parse as parseYaml } from 'yaml'
import { z } from 'zod'
import { locales } from '#lib/i18n.ts'
import { paperAt, papers, type Paper } from '#lib/paper.ts'
import type { PostSummary } from '#lib/types.ts'
import { countWords, renderMarkdown, type Rendered } from './markdown.ts'

/**
 * Posts are flat Markdown files in /posts, read at build time. The filename
 * is the slug. Frontmatter is validated, so a typo fails the build instead of
 * shipping a broken page.
 */
const files = import.meta.glob<string>('/posts/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
})

const frontmatterSchema = z.object({
	title: z.string().min(1),
	description: z.string().min(1),
	date: z.coerce.date(),
	updated: z.coerce.date().optional(),
	tags: z.array(z.string()).default([]),
	lang: z.enum(locales).default('pt-BR'),
	draft: z.boolean().default(false),
	source: z.url({ protocol: /^https$/ }).optional(),
	paper: z.enum(papers).optional()
})

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const WORDS_PER_MINUTE = 220

interface Entry {
	summary: PostSummary
	body: string
	/** Paper chosen in frontmatter, if any. */
	paper?: Paper
}

function split(raw: string, path: string): { data: unknown; body: string } {
	const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
	if (!match) throw new Error(`${path}: missing frontmatter`)
	return { data: parseYaml(match[1] ?? ''), body: match[2] ?? '' }
}

function load(): Entry[] {
	const entries: Entry[] = []

	for (const [path, raw] of Object.entries(files)) {
		const slug = path.split('/').pop()!.replace(/\.md$/, '')
		if (!SLUG.test(slug)) throw new Error(`${path}: filename must be a lowercase-hyphenated slug`)

		const { data, body } = split(raw, path)
		const parsed = frontmatterSchema.safeParse(data)
		if (!parsed.success) {
			throw new Error(`${path}: invalid frontmatter\n${z.prettifyError(parsed.error)}`)
		}
		const meta = parsed.data
		if (meta.draft && !dev) continue

		entries.push({
			body,
			paper: meta.paper,
			summary: {
				slug,
				title: meta.title,
				description: meta.description,
				date: meta.date.toISOString(),
				updated: meta.updated?.toISOString(),
				tags: meta.tags,
				lang: meta.lang,
				source: meta.source,
				paper: meta.paper ?? 'rosa',
				minutes: Math.max(1, Math.round(countWords(body) / WORDS_PER_MINUTE))
			}
		})
	}

	// Oldest first, so each post's paper depends only on the posts before it.
	entries.sort((a, b) => a.summary.date.localeCompare(b.summary.date))
	entries.forEach((entry, i) => {
		entry.summary.paper = entry.paper ?? paperAt(i)
	})
	return entries.reverse()
}

function plain(text: string): string {
	return text
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/[*_`#>\\]/g, '')
		.replace(/\s+/g, ' ')
		.trim()
}

function startsWithDescription(body: string, description: string): boolean {
	const probe = plain(description).replace(/…$/, '').slice(0, 60)
	return probe.length > 20 && plain(body).slice(0, 400).includes(probe)
}

const entries = load()
const rendered = new Map<string, Promise<Rendered>>()

/** All published posts, newest first. */
export function getPosts(): PostSummary[] {
	return entries.map((entry) => entry.summary)
}

export interface FullPost extends Rendered {
	post: PostSummary
	/** The description is just the opening of the text, so don't repeat it above the body. */
	descriptionIsOpening: boolean
	newer?: PostSummary
	older?: PostSummary
}

export async function getPost(slug: string): Promise<FullPost | undefined> {
	const index = entries.findIndex((entry) => entry.summary.slug === slug)
	const entry = entries[index]
	if (!entry) return undefined

	let html = rendered.get(slug)
	if (!html) {
		html = renderMarkdown(entry.body)
		rendered.set(slug, html)
	}

	return {
		...(await html),
		post: entry.summary,
		descriptionIsOpening: startsWithDescription(entry.body, entry.summary.description),
		newer: entries[index - 1]?.summary,
		older: entries[index + 1]?.summary
	}
}
