import { t } from '#lib/i18n.ts'
import { getPosts } from '#lib/server/posts.ts'
import { xml } from '#lib/server/xml.ts'
import { site } from '#lib/site.ts'
import type { RequestHandler } from './$types'

export const prerender = true

export const GET: RequestHandler = () => {
	const posts = getPosts()
	const items = posts
		.map((post) => {
			const url = `${site.url}/${post.lang}/posts/${post.slug}`
			return `
    <item>
      <title>${xml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${xml(post.description)}</description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
${post.tags.map((tag) => `      <category>${xml(tag)}</category>`).join('\n')}
    </item>`
		})
		.join('')

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(site.name)} · ${xml(site.author)}</title>
    <link>${site.url}</link>
    <description>${xml(t('pt-BR').writing.text)}</description>
    <language>pt-BR</language>
    <atom:link href="${site.url}/rss.xml" rel="self" type="application/rss+xml"/>
    ${posts[0] ? `<lastBuildDate>${new Date(posts[0].updated ?? posts[0].date).toUTCString()}</lastBuildDate>` : ''}${items}
  </channel>
</rss>
`
	return new Response(body, {
		headers: { 'content-type': 'application/rss+xml; charset=utf-8' }
	})
}
