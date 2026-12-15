/**
 * Everything about the person behind the site, in one place.
 * Text that changes per language lives in i18n.ts; this file holds facts.
 */

export const site = {
	name: 'Kirjava',
	author: 'Gabriel Berthier',
	fullName: 'Gabriel Nogueira Berthier',
	/** Public origin, used for canonical URLs, the feed and the sitemap. */
	url: 'https://gabrieu.dev',
	email: 'mail@gabrieu.dev',
	since: 2020
} as const

export const social = {
	github: 'https://github.com/gabrielberthier',
	medium: 'https://gabrielnogueiraberthier.medium.com',
	linkedin: 'https://www.linkedin.com/in/gabriel-berthier',
	twitter: 'https://x.com/GabriBerthier',
	instagram: 'https://www.instagram.com/gabrielberthier'
} as const

export const githubUser = 'gabrielberthier'

export const cv = {
	href: '/docs/gabriel-berthier-cv-2022.pdf',
	year: 2022
}

export interface Job {
	company: string
	logo: string
	role: string
	/** ISO year-month */
	from: string
	to?: string
}

/** Most recent first. */
export const jobs: Job[] = [
	{ company: 'DM', logo: '/img/logo-dm.webp', role: 'Backend Developer (Python)', from: '2022-10' },
	{
		company: 'IBM',
		logo: '/img/logo-ibm.webp',
		role: 'Backend Software Engineer (Python)',
		from: '2022-01',
		to: '2022-09'
	},
	{
		company: 'Zappts',
		logo: '/img/logo-zappts.webp',
		role: 'Junior Backend Developer (Python)',
		from: '2021-06',
		to: '2022-01'
	},
	{
		company: 'DPE',
		logo: '/img/logo-dpe.webp',
		role: 'Full-stack JS/TS intern',
		from: '2020-03',
		to: '2021-03'
	}
]

export interface Project {
	name: string
	href: string
	stack: string
	description: { 'pt-BR': string; 'en-US': string }
}

export const projects: Project[] = [
	{
		name: 'Academia Maranhense de Ciências',
		href: 'https://amc-ma.org/',
		stack: 'Web',
		description: {
			'pt-BR': 'Site e blog da Academia Maranhense de Ciências.',
			'en-US': 'Website and blog for the Maranhão Academy of Sciences.'
		}
	},
	{
		name: 'Zip Objects from S3',
		href: 'https://github.com/gabrielberthier/s3-zip-objects',
		stack: 'PHP',
		description: {
			'pt-BR':
				'Pacote para upload e download no S3 com interfaces PSR-7, operações assíncronas e download em zip.',
			'en-US':
				'Handles S3 upload and download with PSR-7 interfaces, async operations and zip downloads.'
		}
	},
	{
		name: 'PHP RBAC',
		href: 'https://github.com/gabrielberthier/php-rbac',
		stack: 'PHP',
		description: {
			'pt-BR': 'Middlewares PSR-15 que aplicam controle de acesso baseado em papéis (RBAC).',
			'en-US': 'PSR-15 middlewares that enforce role-based access control.'
		}
	},
	{
		name: 'Nu Python CSV',
		href: 'https://github.com/gabrielberthier/nu-python-csv',
		stack: 'Python',
		description: {
			'pt-BR': 'Lê faturas e extratos do Nubank em CSV com pandas, multithreading e paralelismo.',
			'en-US': 'Parses Nubank invoices and statements (CSV) with pandas, threads and parallelism.'
		}
	},
	{
		name: 'Ghost Docker Compose',
		href: 'https://github.com/gabrielberthier/docker-compose-ghost-setup',
		stack: 'Docker',
		description: {
			'pt-BR':
				'Ghost, proxy Nginx com TLS e MySQL em contêineres separados, prontos para produção.',
			'en-US': 'Ghost, an Nginx TLS proxy and MySQL in separate containers, ready for production.'
		}
	},
	{
		name: 'PHP Template',
		href: 'https://github.com/gabrielberthier/php-template',
		stack: 'PHP',
		description: {
			'pt-BR': 'Ponto de partida para APIs em PHP moderno.',
			'en-US': 'A starting point for modern PHP APIs.'
		}
	}
]

export const talks = [
	{
		title: 'Do FastAPI ao PL/SQL: práticas essenciais e tecnologias para desenvolvedores modernos',
		event: 'Intensivão DevDynamics',
		date: '2024-06-06',
		youtubeId: '4WffLhdSBeI',
		thumbnail: '/img/talk-devdynamics.webp'
	}
] as const

export const books = [
	{
		title: 'As Dores Crônicas',
		cover: '/img/as-dores-cronicas.webp',
		href: 'https://operaeditorial.com.br/produto/as-dores-cronicas/',
		publisher: 'Opera Editorial'
	}
] as const
