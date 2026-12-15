import { building } from '$app/env'
import type { Handle } from '@sveltejs/kit/hooks'
import { defaultLocale, isLocale, locales, negotiateLocale } from '#lib/i18n.ts'

const UNLOCALIZED = /^\/(?:_app|media|img|docs|rss\.xml|sitemap\.xml|robots\.txt|favicon)/

function redirect(location: string, status = 308) {
	return new Response(null, { status, headers: { location } })
}

/**
 * Pages are prerendered, so this only runs for requests that didn't match a
 * static file: the bare domain, language-less links and old Ghost-era URLs.
 */
export const handle: Handle = async ({ event, resolve }) => {
	const { pathname } = event.url
	const [, first = '', ...rest] = pathname.split('/')
	const lang = isLocale(first) ? first : defaultLocale
	const render = () =>
		resolve(event, { transformPageChunk: ({ html }) => html.replace('%lang%', lang) })

	// Prerendering only ever visits localized URLs.
	if (building) return render()

	const { search } = event.url

	if (!isLocale(first) && !UNLOCALIZED.test(pathname)) {
		const sameLocale = locales.find((l) => l.toLowerCase() === first.toLowerCase())
		if (sameLocale) return redirect(`/${[sameLocale, ...rest].join('/')}${search}`)

		const locale = negotiateLocale(event.request.headers.get('accept-language'))
		const tail = pathname === '/' ? '' : pathname.replace(/\/$/, '')
		// The negotiated target depends on the visitor, so don't let it be cached as permanent.
		return redirect(`/${locale}${tail}${search}`, 307)
	}

	if (isLocale(first)) {
		const path = rest.join('/')
		// Ghost-era URLs: /articles/... and paginated /posts/page/N
		if (path === 'articles' || path.startsWith('articles/') || path.startsWith('posts/page')) {
			const slug = path.startsWith('articles/') ? path.slice('articles/'.length) : ''
			return redirect(`/${first}/posts${slug && !slug.startsWith('page') ? `/${slug}` : ''}`)
		}
	}

	return render()
}
