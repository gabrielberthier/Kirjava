import { getPosts } from '#lib/server/posts.ts'
import { getRecentRepositories } from '#lib/server/github.ts'
import type { PageServerLoad } from './$types'

export const load: PageServerLoad = async () => ({
	posts: getPosts().slice(0, 4),
	repositories: await getRecentRepositories()
})
