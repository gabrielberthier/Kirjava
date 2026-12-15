import type { Locale } from './i18n.ts'

export interface PostSummary {
	slug: string
	title: string
	description: string
	/** ISO date */
	date: string
	updated?: string
	tags: string[]
	lang: Locale
	source?: string
	minutes: number
}

export interface Repository {
	name: string
	url: string
	description: string | null
	language: string | null
	pushedAt: string
}
