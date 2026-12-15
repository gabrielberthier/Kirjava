import { githubUser } from '#lib/site.ts'
import type { Repository } from '#lib/types.ts'

interface ApiRepo {
	name: string
	html_url: string
	description: string | null
	language: string | null
	pushed_at: string
	fork: boolean
	archived: boolean
}

/**
 * Recently pushed public repositories, fetched once at build time.
 * Set GITHUB_TOKEN in the build environment to avoid the anonymous rate limit.
 * Any failure returns an empty list; the page shows a link to GitHub instead.
 */
export async function getRecentRepositories(limit = 5): Promise<Repository[]> {
	const headers: Record<string, string> = {
		accept: 'application/vnd.github+json',
		'user-agent': 'kirjava-site'
	}
	const token = process.env.GITHUB_TOKEN
	if (token) headers.authorization = `Bearer ${token}`

	try {
		const response = await fetch(
			`https://api.github.com/users/${githubUser}/repos?sort=pushed&per_page=30&type=owner`,
			{ headers, signal: AbortSignal.timeout(6000) }
		)
		if (!response.ok) throw new Error(`GitHub responded ${response.status}`)
		const repos = (await response.json()) as ApiRepo[]
		return repos
			.filter((repo) => !repo.fork && !repo.archived && repo.name !== githubUser)
			.slice(0, limit)
			.map((repo) => ({
				name: repo.name,
				url: repo.html_url,
				description: repo.description,
				language: repo.language,
				pushedAt: repo.pushed_at
			}))
	} catch (error) {
		console.warn(`[github] ${(error as Error).message}`)
		return []
	}
}
