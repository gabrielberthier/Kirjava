import type { Locale } from './i18n.ts'
import type { Paper } from './paper.ts'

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
	paper: Paper
	minutes: number
}

export interface Repository {
	name: string
	url: string
	description: string | null
	language: string | null
	pushedAt: string
}
