import { dev } from '$app/env'
import { parse as parseYaml } from 'yaml'
import { z } from 'zod'
import { locales } from '#lib/i18n.ts'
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
	source: z.url({ protocol: /^https$/ }).optional()
})

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const WORDS_PER_MINUTE = 220

interface Entry {
	summary: PostSummary
	body: string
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
			summary: {
				slug,
				title: meta.title,
				description: meta.description,
				date: meta.date.toISOString(),
				updated: meta.updated?.toISOString(),
				tags: meta.tags,
				lang: meta.lang,
				source: meta.source,
				minutes: Math.max(1, Math.round(countWords(body) / WORDS_PER_MINUTE))
			}
		})
	}

	// Newest first.
	return entries.sort((a, b) => b.summary.date.localeCompare(a.summary.date))
}

const entries = load()
const rendered = new Map<string, Promise<Rendered>>()

/** All published posts, newest first. */
export function getPosts(): PostSummary[] {
	return entries.map((entry) => entry.summary)
}

export interface FullPost extends Rendered {
	post: PostSummary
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
		newer: entries[index - 1]?.summary,
		older: entries[index + 1]?.summary
	}
}
