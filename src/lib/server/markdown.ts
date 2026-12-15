import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Element, Root } from 'hast'
import { toString } from 'hast-util-to-string'
import { imageSize } from 'image-size'
import rehypeShiki from '@shikijs/rehype'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize'
import rehypeSlug from 'rehype-slug'
import rehypeStringify from 'rehype-stringify'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-rehype'
import { unified } from 'unified'
import { visit } from 'unist-util-visit'

export interface Heading {
	id: string
	text: string
	depth: 2 | 3
}

export interface Rendered {
	html: string
	headings: Heading[]
	words: number
}

const STATIC_DIR = join(process.cwd(), 'static')

/**
 * Only these URL schemes survive sanitising. Relative links and #anchors are
 * always allowed; `javascript:`, `data:` and friends are not.
 */
const schema = {
	...defaultSchema,
	// Heading ids are added after sanitising, so no prefix is needed.
	clobberPrefix: '',
	protocols: {
		...defaultSchema.protocols,
		href: ['http', 'https', 'mailto'],
		src: ['http', 'https']
	}
}

/** Paragraphs that hold a single image (or a linked image) become <figure>s. */
function figures() {
	return (tree: Root) => {
		visit(tree, 'element', (node, index, parent) => {
			if (node.tagName !== 'p' || !parent || index === undefined) return
			const children = node.children.filter(
				(child) => !(child.type === 'text' && child.value.trim() === '')
			)
			if (children.length !== 1) return
			const only = children[0] as Element
			const img =
				only.tagName === 'img'
					? only
					: only.tagName === 'a' && only.children.length === 1
						? (only.children[0] as Element)
						: null
			if (!img || img.type !== 'element' || img.tagName !== 'img') return

			const caption = typeof img.properties.title === 'string' ? img.properties.title : ''
			delete img.properties.title

			const isVideo =
				only.tagName === 'a' && /youtube\.com|youtu\.be/.test(String(only.properties.href))
			if (isVideo) only.properties.className = ['video-link']

			const figure: Element = {
				type: 'element',
				tagName: 'figure',
				properties: isVideo ? { className: ['video'] } : {},
				children: [only]
			}
			if (caption) {
				figure.children.push({
					type: 'element',
					tagName: 'figcaption',
					properties: {},
					children: [{ type: 'text', value: caption }]
				})
			}
			parent.children[index] = figure
		})
	}
}

/** Lazy-loads images and adds intrinsic sizes for local ones, so nothing jumps while loading. */
function images() {
	return (tree: Root) => {
		visit(tree, 'element', (node) => {
			if (node.tagName !== 'img') return
			node.properties.loading = 'lazy'
			node.properties.decoding = 'async'
			const src = String(node.properties.src ?? '')
			if (!src.startsWith('/') || src.includes('..')) return
			try {
				const { width, height } = imageSize(readFileSync(join(STATIC_DIR, src)))
				if (width && height) {
					node.properties.width = width
					node.properties.height = height
				}
			} catch {
				// Missing file: leave the image unsized rather than failing the build.
			}
		})
	}
}

/** External links open normally but don't leak the referrer path. */
function externalLinks() {
	return (tree: Root) => {
		visit(tree, 'element', (node) => {
			if (node.tagName !== 'a') return
			const href = String(node.properties.href ?? '')
			if (/^https?:\/\//.test(href)) node.properties.rel = ['noopener', 'noreferrer']
		})
	}
}

/** Wide tables scroll on their own instead of stretching the page. */
function tables() {
	return (tree: Root) => {
		visit(tree, 'element', (node, index, parent) => {
			if (node.tagName !== 'table' || !parent || index === undefined) return
			parent.children[index] = {
				type: 'element',
				tagName: 'div',
				properties: { className: ['table-scroll'] },
				children: [node]
			}
		})
	}
}

function collectHeadings(target: Heading[]) {
	return () => (tree: Root) => {
		visit(tree, 'element', (node) => {
			if ((node.tagName === 'h2' || node.tagName === 'h3') && node.properties.id) {
				target.push({
					id: String(node.properties.id),
					text: toString(node).trim(),
					depth: node.tagName === 'h2' ? 2 : 3
				})
			}
		})
	}
}

/**
 * Markdown -> HTML, at build time.
 *
 * Raw HTML inside Markdown is never passed through (remark-rehype drops it
 * without `allowDangerousHtml`), and the tree is sanitised before anything
 * else touches it, so a post can only produce plain prose, links, images,
 * tables and code.
 */
export async function renderMarkdown(markdown: string): Promise<Rendered> {
	const headings: Heading[] = []

	const file = await unified()
		.use(remarkParse)
		.use(remarkGfm)
		.use(remarkRehype)
		.use(rehypeSanitize, schema)
		.use(figures)
		.use(images)
		.use(externalLinks)
		.use(tables)
		.use(rehypeSlug)
		.use(collectHeadings(headings))
		.use(rehypeAutolinkHeadings, {
			behavior: 'append',
			properties: { className: ['anchor'], ariaHidden: 'true', tabIndex: -1 },
			content: { type: 'text', value: '#' }
		})
		.use(rehypeShiki, {
			// Code blocks sit on a dark panel in both colour schemes, as in Spotlight.
			theme: 'github-dark-default',
			fallbackLanguage: 'text'
		})
		.use(rehypeStringify)
		.process(markdown)

	return { html: String(file), headings, words: countWords(markdown) }
}

/** Prose words only: code blocks and images don't count towards reading time. */
export function countWords(markdown: string): number {
	return markdown
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
		.split(/\s+/)
		.filter(Boolean).length
}
