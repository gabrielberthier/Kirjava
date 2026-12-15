import { error } from '@sveltejs/kit'
import { locales } from '#lib/i18n.ts'
import { getPost, getPosts } from '#lib/server/posts.ts'
import type { EntryGenerator, PageServerLoad } from './$types'

export const entries: EntryGenerator = () =>
	locales.flatMap((lang) => getPosts().map(({ slug }) => ({ lang, slug })))

export const load: PageServerLoad = async ({ params }) => {
	const post = await getPost(params.slug)
	if (!post) error(404, 'Post not found')
	return post
}
