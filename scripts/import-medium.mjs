#!/usr/bin/env node
/**
 * Imports stories from a Medium RSS feed into flat Markdown files.
 *
 *   pnpm import:medium            # writes new posts only
 *   pnpm import:medium --force    # overwrites posts that already exist
 *
 * - Each story becomes posts/<slug>.md with validated frontmatter.
 * - Images are downloaded from Medium's CDN (and nowhere else), resized and
 *   re-encoded as WebP under static/media/<slug>/, so the site never hotlinks.
 * - Raw HTML is converted to Markdown; anything that isn't text, links, images
 *   or code (scripts, iframes, tracking pixels) is dropped. The site renderer
 *   also refuses raw HTML, so imported content can't inject markup.
 */
import { mkdir, writeFile, access } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { XMLParser } from 'fast-xml-parser'
import TurndownService from 'turndown'
import sharp from 'sharp'
import { stringify } from 'yaml'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const FEED_URL = process.env.MEDIUM_FEED ?? 'https://gabrielnogueiraberthier.medium.com/feed'
const FORCE = process.argv.includes('--force')
const IMAGE_HOSTS = new Set(['cdn-images-1.medium.com', 'miro.medium.com', 'i.ytimg.com'])
const MAX_WIDTH = 1400

/** Per-story fixes, keyed by Medium's post id (the hex suffix of the URL). */
const OVERRIDES = {
	'84b7ffc8d0a4': {
		slug: 'um-overview-sobre-programacao',
		title: 'Um overview sobre programação, com spoilers'
	},
	b54272178e56: { slug: 'python-e-testes' },
	'3c40311a53a7': { slug: 'utilizando-git-com-codecommit' }
}

/** Stories to leave out, e.g. an older copy that was republished later. */
const SKIP = new Set(['ca6c1e3cadef'])

const log = (...args) => console.log('[medium]', ...args)

async function exists(path) {
	try {
		await access(path)
		return true
	} catch {
		return false
	}
}

function slugify(text) {
	return text
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '')
		.slice(0, 80)
}

/** First sentence if it is short enough, otherwise a word-boundary cut. */
function summarize(text, max = 200) {
	const clean = text.replace(/\s+/g, ' ').trim()
	const sentence = clean.match(/^.{40,}?[.!?](\s|$)/)?.[0]?.trim()
	if (sentence && sentence.length <= max) return sentence
	if (clean.length <= max) return clean
	return `${clean.slice(0, clean.lastIndexOf(' ', max))}…`
}

function postIdFrom(guid) {
	return String(guid).split('/').pop()
}

function slugFromLink(link) {
	const path = decodeURIComponent(new URL(link).pathname.split('/').pop() ?? '')
	return slugify(path.replace(/-[0-9a-f]{10,12}$/, ''))
}

function guessLanguage(code, tags) {
	if (/^\s*(\$ |git |aws |pip |npm |pnpm |cd |sudo )/m.test(code)) return 'shell'
	if (/<\?php|\$this->|^\s*\$\w+\s*=/m.test(code)) return 'php'
	if (/\bpublic\s+(static\s+)?(class|void|record|[A-Z]\w*(<[^>]*>)?\s+\w+\()/.test(code))
		return 'java'
	if (/^\s*(def |class \w+(\(.*\))?:|import \w+$|from [\w.]+ import|@pytest)/m.test(code))
		return 'python'
	if (/\bimport\s+\{[^}]*\}\s+from\s+['"]|\b(const|let|interface|type)\s+\w+|=>/.test(code))
		return 'ts'
	if (tags.includes('python')) return 'python'
	if (tags.includes('php')) return 'php'
	if (tags.includes('typescript') || tags.includes('javascript')) return 'ts'
	return 'text'
}

/** Downloads one image from an allowlisted host and stores it as WebP. */
async function saveImage(src, slug, name) {
	const url = new URL(src)
	if (!IMAGE_HOSTS.has(url.hostname)) throw new Error(`refusing image host ${url.hostname}`)

	// Ask Medium's CDN for a sensible size instead of whatever the feed embedded.
	if (url.hostname === 'cdn-images-1.medium.com') {
		const id = url.pathname.split('/').pop()
		url.pathname = `/max/${MAX_WIDTH}/${id}`
	}

	const response = await fetch(url, { headers: { 'user-agent': 'kirjava-importer' } })
	if (!response.ok) throw new Error(`${response.status} for ${url}`)
	const type = response.headers.get('content-type') ?? ''
	if (!type.startsWith('image/')) throw new Error(`not an image (${type}) at ${url}`)

	const input = Buffer.from(await response.arrayBuffer())
	const animated = type === 'image/gif'
	const dir = join(ROOT, 'static', 'media', slug)
	await mkdir(dir, { recursive: true })
	const file = `${name}.webp`
	await sharp(input, { animated })
		.resize({ width: MAX_WIDTH, withoutEnlargement: true })
		.webp({ quality: 78, effort: 5 })
		.toFile(join(dir, file))

	return `/media/${slug}/${file}`
}

function youtubeIdFrom(iframeSrc) {
	try {
		const outer = new URL(iframeSrc, 'https://medium.com')
		const inner = outer.searchParams.get('url') ?? outer.searchParams.get('src') ?? iframeSrc
		const url = new URL(inner)
		if (url.hostname.endsWith('youtu.be')) return url.pathname.slice(1)
		if (url.searchParams.get('v')) return url.searchParams.get('v')
		const match = url.pathname.match(/\/embed\/([\w-]{6,})/)
		return match?.[1] ?? null
	} catch {
		return null
	}
}

function createTurndown(tags) {
	const td = new TurndownService({
		headingStyle: 'atx',
		codeBlockStyle: 'fenced',
		bulletListMarker: '-',
		emDelimiter: '*',
		strongDelimiter: '**'
	})

	td.remove(['script', 'style', 'noscript'])

	// Medium's tracking pixel.
	td.addRule('stat-pixel', {
		filter: (node) =>
			node.nodeName === 'IMG' && /medium\.com\/_\/stat/.test(node.getAttribute('src') ?? ''),
		replacement: () => ''
	})

	// <pre> blocks use <br> for line breaks and carry no language.
	td.addRule('medium-pre', {
		filter: 'pre',
		replacement: (_content, node) => {
			const html = node.innerHTML
				.replace(/<br\s*\/?>/gi, '\n')
				.replace(/<\/?[^>]+>/g, '')
				.replace(/&lt;/g, '<')
				.replace(/&gt;/g, '>')
				.replace(/&quot;/g, '"')
				.replace(/&#39;/g, "'")
				.replace(/&amp;/g, '&')
			const code = html.replace(/\n+$/, '')
			const lang = guessLanguage(code, tags)
			return `\n\n\`\`\`${lang}\n${code}\n\`\`\`\n\n`
		}
	})

	// <figure><img><figcaption> -> ![alt](src "caption"), rendered back as a figure.
	td.addRule('figure', {
		filter: 'figure',
		replacement: (content, node) => {
			const img = node.querySelector('img')
			const iframe = node.querySelector('iframe')
			const caption = node.querySelector('figcaption')?.textContent?.trim() ?? ''
			if (img) {
				const alt = (img.getAttribute('alt') || caption).replace(/[[\]]/g, '')
				const title = caption ? ` "${caption.replace(/"/g, "'")}"` : ''
				return `\n\n![${alt}](${img.getAttribute('src')}${title})\n\n`
			}
			if (iframe) return td.turndown(iframe.outerHTML)
			return content
		}
	})

	td.addRule('iframe', {
		filter: 'iframe',
		replacement: (_content, node) => {
			const id = youtubeIdFrom(node.getAttribute('src') ?? '')
			if (id) return `\n\n[![YouTube](youtube:${id})](https://www.youtube.com/watch?v=${id})\n\n`
			const src = node.getAttribute('src')
			return src ? `\n\n[Conteúdo incorporado](${src})\n\n` : ''
		}
	})

	return td
}

async function main() {
	log(`fetching ${FEED_URL}`)
	const response = await fetch(FEED_URL, { headers: { 'user-agent': 'kirjava-importer' } })
	if (!response.ok) throw new Error(`feed request failed: ${response.status}`)

	const parser = new XMLParser({ ignoreAttributes: false, cdataPropName: false })
	const feed = parser.parse(await response.text())
	const items = [feed.rss.channel.item].flat().filter(Boolean)
	log(`${items.length} stories in feed`)

	for (const item of items) {
		const id = postIdFrom(item.guid?.['#text'] ?? item.guid)
		if (SKIP.has(id)) {
			log(`skip ${id} (${item.title})`)
			continue
		}

		const override = OVERRIDES[id] ?? {}
		const link = String(item.link).split('?')[0]
		const slug = override.slug ?? (slugFromLink(link) || slugify(item.title))
		const target = join(ROOT, 'posts', `${slug}.md`)

		if (!FORCE && (await exists(target))) {
			log(`keep ${slug}.md (exists, use --force to overwrite)`)
			continue
		}

		const tags = [item.category ?? []].flat().map((t) => String(t).toLowerCase())
		// Medium sprinkles zero-width spaces through its text; they break slugs and search.
		let html = String(item['content:encoded'] ?? '').replace(/[\u200b-\u200d\ufeff]/g, '')

		// Medium renders the subtitle as the first <h3>/<h4>; lift it into the description.
		let description = ''
		const subtitle = html.match(/^\s*<h[34]>(.*?)<\/h[34]>/)
		if (subtitle) {
			description = subtitle[1].replace(/<[^>]+>/g, '').trim()
			html = html.slice(subtitle[0].length)
		}

		const td = createTurndown(tags)
		let markdown = td
			.turndown(html)
			.replace(/\n{3,}/g, '\n\n')
			.trim()

		// Localise every image, YouTube thumbnails included.
		let count = 0
		const images = [...markdown.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)].map((m) => m[1])
		for (const src of new Set(images)) {
			count += 1
			const remote = src.startsWith('youtube:')
				? `https://i.ytimg.com/vi/${src.slice(8)}/hqdefault.jpg`
				: src
			try {
				const local = await saveImage(remote, slug, String(count).padStart(2, '0'))
				markdown = markdown.split(`(${src}`).join(`(${local}`)
			} catch (error) {
				log(`  image failed, dropping: ${error.message}`)
				markdown = markdown.replace(
					new RegExp(`!\\[[^\\]]*\\]\\(${src.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^)]*\\)`, 'g'),
					''
				)
			}
		}

		const title = override.title ?? String(item.title).trim()
		if (description && slugify(title).includes(slugify(description))) description = ''

		if (!description) {
			const firstParagraph = markdown.split('\n\n').find((p) => /^[A-Za-zÀ-ÿ]/.test(p)) ?? ''
			description = summarize(firstParagraph.replace(/[*_`[\]]/g, '').replace(/\(.*?\)/g, ''))
		}

		const frontmatter = {
			title,
			description,
			date: new Date(item.pubDate).toISOString(),
			updated: item['atom:updated'] ? new Date(item['atom:updated']).toISOString() : undefined,
			tags: tags.filter((t) => t !== 'articles'),
			lang: 'pt-BR',
			source: link
		}

		const doc = `---\n${stringify(frontmatter).trim()}\n---\n\n${markdown}\n`
		await mkdir(dirname(target), { recursive: true })
		await writeFile(target, doc)
		log(`wrote posts/${slug}.md (${count} images)`)
	}
}

main().catch((error) => {
	console.error(error)
	process.exit(1)
})
