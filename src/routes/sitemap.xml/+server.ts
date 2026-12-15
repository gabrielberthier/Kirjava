import { locales } from '#lib/i18n.ts'
import { getPosts } from '#lib/server/posts.ts'
import { site } from '#lib/site.ts'
import type { RequestHandler } from './$types'

export const prerender = true

const pages = ['', '/posts', '/projects', '/books', '/speaking', '/about']

export const GET: RequestHandler = () => {
	const urls = locales.flatMap((lang) => [
		...pages.map((page) => ({ loc: `${site.url}/${lang}${page}`, lastmod: undefined })),
		...getPosts().map((post) => ({
			loc: `${site.url}/${lang}/posts/${post.slug}`,
			lastmod: (post.updated ?? post.date).slice(0, 10)
		}))
	])

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
	.map(
		({ loc, lastmod }) =>
			`  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`
	)
	.join('\n')}
</urlset>
`
	return new Response(body, { headers: { 'content-type': 'application/xml; charset=utf-8' } })
}
