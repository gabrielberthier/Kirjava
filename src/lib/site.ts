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

/** Disqus forum for post comments, the same one the old site used. */
export const disqusShortname = 'gabrieu'

type Localized = { 'pt-BR': string; 'en-US': string }

export interface Job {
	company: string
	role: string
	/** ISO year-month */
	from: string
	to?: string
	summary: Localized
	stack: string[]
}

/** Most recent first. */
export const jobs: Job[] = [
	{
		company: 'AIQFOME',
		role: 'Backend Developer',
		from: '2025-08',
		summary: {
			'pt-BR': 'Projeto e mantenho microsserviços dos sistemas de delivery da empresa.',
			'en-US': "Designing and maintaining microservices for the company's delivery systems."
		},
		stack: ['Python', 'Go', 'TypeScript', 'Node.js', 'GCP', 'MongoDB', 'Postgres', 'Kubernetes']
	},
	{
		company: 'YDUQS',
		role: 'Full Stack Developer',
		from: '2024-02',
		to: '2025-08',
		summary: {
			'pt-BR': 'Projetei e mantive microsserviços para serviços B2B e educacionais.',
			'en-US': 'Designed and maintained microservices for B2B and educational services.'
		},
		stack: ['Python', 'TypeScript', 'Nest.js', 'React', 'AWS Lambda', 'MongoDB', 'Terraform']
	},
	{
		company: 'DMCard',
		role: 'Python Backend Developer',
		from: '2022-10',
		to: '2024-02',
		summary: {
			'pt-BR':
				'Desenvolvi e otimizei microsserviços bancários, melhorando tempo de resposta e confiabilidade.',
			'en-US': 'Built and optimized banking microservices, improving response time and reliability.'
		},
		stack: ['Python', 'Starlette', 'AWS Lambda', 'MongoDB', 'Kubernetes']
	},
	{
		company: 'IBM',
		role: 'Backend Engineer',
		from: '2022-01',
		to: '2022-10',
		summary: {
			'pt-BR': 'Construí e mantive software bancário para um dos maiores clientes da empresa.',
			'en-US': "Built and maintained banking software for one of the company's largest clients."
		},
		stack: ['Python', 'FastAPI', 'AWS Lambda', 'DynamoDB', 'PostgreSQL', 'Terraform']
	},
	{
		company: 'Zappts',
		role: 'Junior Python Backend Developer',
		from: '2021-06',
		to: '2022-01',
		summary: {
			'pt-BR': 'APIs REST e microsserviços para os aplicativos da franquia Popeyes Brasil.',
			'en-US': "REST APIs and microservices for Popeyes Brazil's franchise apps."
		},
		stack: ['Python', 'FastAPI', 'AWS Lambda', 'CloudFormation', 'GCP']
	},
	{
		company: 'DPE-MA',
		role: 'Backend Developer Intern',
		from: '2020-05',
		to: '2021-03',
		summary: {
			'pt-BR': 'Sistema de gestão dos cursos de estagiários da instituição.',
			'en-US': "Software to manage the organization's intern courses."
		},
		stack: ['Laravel', 'SlimPHP', 'Node.js', 'Express', 'Vue.js']
	}
]

export const skills: { area: Localized; items: string[] }[] = [
	{
		area: { 'pt-BR': 'Linguagens', 'en-US': 'Languages' },
		items: ['Python', 'TypeScript', 'JavaScript', 'Go', 'Java', 'C#', 'PHP']
	},
	{
		area: { 'pt-BR': 'Backend', 'en-US': 'Backend' },
		items: ['Node.js', 'Nest.js', 'FastAPI', 'Starlette', 'Express', 'Fastify', 'Laravel']
	},
	{ area: { 'pt-BR': 'Frontend', 'en-US': 'Frontend' }, items: ['React', 'Vue.js'] },
	{
		area: { 'pt-BR': 'Cloud e DevOps', 'en-US': 'Cloud & DevOps' },
		items: ['AWS (Lambda, S3, EC2, EKS)', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD']
	},
	{
		area: { 'pt-BR': 'Bancos de dados', 'en-US': 'Databases' },
		items: ['MongoDB', 'PostgreSQL', 'MySQL', 'DynamoDB', 'Cloud Spanner']
	},
	{
		area: { 'pt-BR': 'Testes e mensageria', 'en-US': 'Testing & messaging' },
		items: ['Jest', 'Pytest', 'Cucumber.js', 'SQLAlchemy', 'RabbitMQ', 'SQS']
	}
]

export const education: { degree: Localized; school: string; from: number; to?: number }[] = [
	{
		degree: {
			'pt-BR': 'Mestrado em Computação Aplicada',
			'en-US': "Master's in Applied Computing"
		},
		school: 'IFMA',
		from: 2026
	},
	{
		degree: {
			'pt-BR': 'Bacharelado em Sistemas de Informação',
			'en-US': 'BSc in Information Systems'
		},
		school: 'IFMA',
		from: 2017,
		to: 2022
	},
	{
		degree: { 'pt-BR': 'Técnico em Informática', 'en-US': 'Technical degree in Informatics' },
		school: 'IFMA',
		from: 2014,
		to: 2016
	}
]

export const certifications = [
	'AWS Certified Cloud Practitioner',
	'ISO/IEC 27001 Information Security Foundation (EXIN)',
	'ITIL Foundation v3 (PeopleCert)'
]

export const spokenLanguages: { language: Localized; level: Localized }[] = [
	{
		language: { 'pt-BR': 'Português', 'en-US': 'Portuguese' },
		level: { 'pt-BR': 'nativo', 'en-US': 'native' }
	},
	{
		language: { 'pt-BR': 'Inglês', 'en-US': 'English' },
		level: { 'pt-BR': 'avançado (C2)', 'en-US': 'advanced (C2)' }
	},
	{
		language: { 'pt-BR': 'Espanhol', 'en-US': 'Spanish' },
		level: { 'pt-BR': 'intermediário (B2)', 'en-US': 'intermediate (B2)' }
	}
]

export const research: { name: string; description: Localized }[] = [
	{
		name: 'Realidade Aumentada para Museus',
		description: {
			'pt-BR': 'Aplicações de RA para enriquecer a visita a museus (meu TCC).',
			'en-US': 'AR applications that enrich museum visits (my undergraduate thesis).'
		}
	},
	{
		name: 'Tourism Route Generator · ISEP, Portugal',
		description: {
			'pt-BR': 'App mobile que gera roteiros turísticos personalizados.',
			'en-US': 'A mobile app that generates personalized tourism routes.'
		}
	},
	{
		name: 'LAPASSION · Erasmus+',
		description: {
			'pt-BR': 'Projetos voltados à inovação na América Latina.',
			'en-US': 'Innovation-focused projects in Latin America.'
		}
	}
]

export interface Project {
	name: string
	href: string
	stack: string
	description: Localized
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
