export const locales = ['pt-BR', 'en-US'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'pt-BR'

export function isLocale(value: unknown): value is Locale {
	return typeof value === 'string' && (locales as readonly string[]).includes(value)
}

/** Picks the best supported locale from an Accept-Language header. */
export function negotiateLocale(header: string | null): Locale {
	if (!header) return defaultLocale
	const ranked = header
		.split(',')
		.map((part) => {
			const [tag = '', q] = part.trim().split(';q=')
			return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 }
		})
		.sort((a, b) => b.q - a.q)
	for (const { tag } of ranked) {
		if (tag.startsWith('pt')) return 'pt-BR'
		if (tag.startsWith('en')) return 'en-US'
	}
	return defaultLocale
}

const ptBR = {
	languageName: 'Português',
	switchTo: 'English',
	nav: {
		writing: 'Escritos',
		projects: 'Projetos',
		books: 'Livros',
		speaking: 'Palestras',
		about: 'Sobre'
	},
	skip: 'Pular para o conteúdo',
	theme: { toDark: 'Usar tema escuro', toLight: 'Usar tema claro' },
	menu: { open: 'Menu', title: 'Navegação', close: 'Fechar menu' },
	home: {
		title: 'Gabriel Berthier',
		role: 'Desenvolvedor full stack, músico wannabe, escritor e pai da Maria Julia.',
		intro:
			'Um dev vivendo em São Luís (MA), Brazilzilzil. Construo microsserviços em Python, Node.js e Go na nuvem, faço mestrado em Computação Aplicada no IFMA e escrevo ora ou outra sobre coisas de que gosto.',
		recent: 'Escritos recentes',
		allWriting: 'Ver todos os escritos',
		follow: (network: string) => `Seguir no ${network}`,
		pathTitle: 'Trajetória',
		githubTitle: 'Mexendo no GitHub',
		githubEmpty: 'Não consegui buscar os repositórios agora.',
		githubAll: 'Todos os repositórios',
		fullProfile: 'Ver perfil completo',
		now: 'hoje'
	},
	writing: {
		title: 'Escritos',
		text: 'Tecnologia, arquitetura de software e o que mais eu quiser. Tudo num lugar só, em ordem de publicação.',
		empty: 'Nenhum escrito publicado ainda.',
		read: 'Ler escrito'
	},
	post: {
		back: 'Todos os escritos',
		minutes: (n: number) => `${n} min de leitura`,
		updated: 'Atualizado em',
		contents: 'Neste texto',
		source: 'Publicado também no Medium',
		discuss: 'Comentários? Responda por e-mail.',
		previous: 'Anterior',
		next: 'Próximo',
		writtenIn: 'Escrito em',
		backLabel: 'Voltar para os escritos'
	},
	comments: {
		title: 'Comentários',
		via: 'Comentários pelo Disqus. Eles carregam quando você chega aqui.',
		loading: 'Carregando comentários…',
		noScript: 'Ative o JavaScript para ver e escrever comentários.'
	},
	projects: {
		title: 'Projetos',
		text: 'Coisas que construí em C#, PHP, Python, TypeScript e outras linguagens, umas por trabalho, outras por curiosidade.',
		open: 'Abrir'
	},
	books: {
		title: 'Livros',
		text: 'Sim, eu também escrevo fora do código.',
		doresCronicas:
			'As Dores Crônicas é um livro de crônicas, poesias e prosas reunidas em um único volume, que satiriza ainda no título a forma de arte pela qual se propõe a se expressar. Compreendendo um longo período da vida do autor, a obra se baseia em perspectivas e relatos da própria vivência, usando a escrita em diferentes linhas de expressão para dar voz às narrativas que se acumularam no convívio social e nas suas relações ao longo de diferentes períodos.',
		buy: 'Comprar na'
	},
	speaking: {
		title: 'Palestras',
		text: 'Gravações de conversas que dei sobre desenvolvimento de software.',
		play: 'Assistir à palestra',
		watch: 'Assistir',
		section: 'Palestras gravadas'
	},
	about: {
		title:
			'Sou Gabriel Berthier: engenheiro de software, músico entusiasta, escritor, artesão da web e pai de menina.',
		paragraphs: [
			'Curioso desde criança, sempre gostei de entender um pouco de tudo. De desmontar e remontar peças de computador e eletrônicos a escrever músicas que ninguém ouviria, a criatividade crescente me fez buscar algumas das minhas principais paixões atuais: escrever, compor, desenhar arquiteturas de software e desenvolver. Dediquei boa parte da vida à computação, com alguns grandes momentos na carreira, como a participação no Projeto Erasmus+, meus primeiros empregos e o desenvolvimento de aplicações de Realidade Aumentada (uma delas, inclusive, foi o meu TCC).',
			'Como desenvolvedor, passei por Zappts, IBM, DMCard e YDUQS, e hoje estou na AIQFOME. São lugares que sempre me acolheram muito bem e onde deixei objetivos cumpridos e novos companheiros. Afinal, talvez o One Piece sejam os amigos que fazemos pelo caminho. Nesses lugares conheci e me aprofundei em cloud e automação, virei um (excelente) desenvolvedor Python e, vez ou outra, me via dando palpites na arquitetura dos projetos, o que me levou a novos objetivos, alguns concluídos, outros ainda por concluir, como ser AWS Solutions Architect.',
			'Embora seja bacharel em Sistemas de Informação, sempre sonhei em ser autor das minhas próprias obras e transmitir pensamentos, por vezes tão abstratos, em texto. Cresci cercado de livros e de autores que ainda guardo com carinho, como Florbela Espanca, Fernando Pessoa, Paulo Leminski e Gonçalves Dias, que me influenciaram da escrita à própria maneira de enxergar o mundo.',
			'Pessoalmente, levo a vida com um laptop, objetivos longos e a filha mais linda que eu poderia sonhar.'
		],
		elsewhere: 'Em outros lugares',
		profile: 'Perfil profissional',
		experience: 'Experiência',
		skills: 'Ferramentas',
		education: 'Formação',
		certifications: 'Certificações',
		languages: 'Idiomas',
		research: 'Pesquisa e projetos acadêmicos',
		since: 'desde',
		photoAlt: 'Gabriel Berthier, de óculos redondos, sorrindo de canto.'
	},
	notFound: {
		title: 'Página não encontrada',
		text: 'A página que você procurou não existe ou mudou de lugar.',
		home: 'Voltar ao início',
		error: 'Algo deu errado ao montar esta página.'
	},
	footer: {
		feed: 'RSS'
	}
}

type Dictionary = typeof ptBR

const enUS: Dictionary = {
	languageName: 'English',
	switchTo: 'Português',
	nav: {
		writing: 'Writing',
		projects: 'Projects',
		books: 'Books',
		speaking: 'Speaking',
		about: 'About'
	},
	skip: 'Skip to content',
	theme: { toDark: 'Use dark theme', toLight: 'Use light theme' },
	menu: { open: 'Menu', title: 'Navigation', close: 'Close menu' },
	home: {
		title: 'Gabriel Berthier',
		role: "Full stack developer, wannabe musician, writer and Maria Julia's father.",
		intro:
			"A developer based in São Luís, Brazil. I build microservices in Python, Node.js and Go on the cloud, I'm working on a master's in Applied Computing at IFMA, and I write now and then about things I like, mostly in Portuguese.",
		recent: 'Recent writing',
		allWriting: 'See all writing',
		follow: (network: string) => `Follow on ${network}`,
		pathTitle: 'Work',
		githubTitle: 'Tinkering on GitHub',
		githubEmpty: "Couldn't load the repositories right now.",
		githubAll: 'All repositories',
		fullProfile: 'See full profile',
		now: 'now'
	},
	writing: {
		title: 'Writing',
		text: 'Technology, software architecture and whatever else I feel like, newest first. Most pieces are in Portuguese.',
		empty: 'Nothing published yet.',
		read: 'Read article'
	},
	post: {
		back: 'All writing',
		minutes: (n: number) => `${n} min read`,
		updated: 'Updated',
		contents: 'In this piece',
		source: 'Also published on Medium',
		discuss: 'Thoughts? Reply by email.',
		previous: 'Previous',
		next: 'Next',
		writtenIn: 'Written in',
		backLabel: 'Back to all writing'
	},
	comments: {
		title: 'Comments',
		via: 'Comments by Disqus. They load when you scroll down here.',
		loading: 'Loading comments…',
		noScript: 'Turn on JavaScript to read and write comments.'
	},
	projects: {
		title: 'Projects',
		text: 'Things I built in C#, PHP, Python, TypeScript and other languages, some for work, some out of curiosity.',
		open: 'Open'
	},
	books: {
		title: 'Books',
		text: 'Yes, I write outside of code too.',
		doresCronicas:
			"As Dores Crônicas is a book of chronicles, poetry and prose gathered in a single volume, whose title satirises the very art form it uses to express itself. Spanning a long period of the author's life, it draws on his own perspectives and experiences, writing in different registers to give voice to the stories that built up through social life and relationships over the years.",
		buy: 'Buy from'
	},
	speaking: {
		title: 'Speaking',
		text: 'Recordings of talks I gave about software development.',
		play: 'Watch the talk',
		watch: 'Watch video',
		section: 'Recorded talks'
	},
	about: {
		title:
			"I'm Gabriel Berthier: software engineer, music enthusiast, writer, web artisan and a girl's dad.",
		paragraphs: [
			'Curious since I was a child, I always liked to understand a little of everything. From taking computers and electronics apart and putting them back together to writing songs nobody would hear, that growing creativity led me to the passions I have today: writing, composing, designing software architectures and building. I have dedicated a good part of my life to computing, with some great moments along the way, such as taking part in the Erasmus+ programme, my first jobs and building Augmented Reality applications (one of them was my undergraduate thesis).',
			'As a developer I have worked at Zappts, IBM, DMCard and YDUQS, and I am now at AIQFOME. They always welcomed me, and I left each with goals met and new friends. There I went deep into cloud and automation, became an (excellent) Python developer and every now and then found myself weighing in on architecture, which set me new goals, some done and some still ahead, like becoming an AWS Solutions Architect.',
			'Although my degree is in Information Systems, I always dreamed of authoring my own work and putting thoughts, sometimes very abstract ones, into words. I grew up surrounded by books and by authors I still hold dear, like Florbela Espanca, Fernando Pessoa, Paulo Leminski and Gonçalves Dias, who shaped both how I write and how I see the world.',
			'Personally, I go through life with a laptop, long goals and the most beautiful daughter I could ever dream of.'
		],
		elsewhere: 'Elsewhere',
		profile: 'Professional profile',
		experience: 'Experience',
		skills: 'Tools',
		education: 'Education',
		certifications: 'Certifications',
		languages: 'Languages',
		research: 'Research and academic projects',
		since: 'since',
		photoAlt: 'Gabriel Berthier in round glasses, with a half smile.'
	},
	notFound: {
		title: 'Page not found',
		text: "The page you're looking for doesn't exist or has moved.",
		home: 'Back to the start',
		error: 'Something went wrong while building this page.'
	},
	footer: {
		feed: 'RSS'
	}
}

const dictionaries: Record<Locale, Dictionary> = { 'pt-BR': ptBR, 'en-US': enUS }

export function t(locale: Locale): Dictionary {
	return dictionaries[locale]
}

export function otherLocale(locale: Locale): Locale {
	return locale === 'pt-BR' ? 'en-US' : 'pt-BR'
}

/** Moves a pathname like /pt-BR/posts/x to another locale. */
export function localizePath(pathname: string, locale: Locale): string {
	const [, first = '', ...rest] = pathname.split('/')
	const tail = isLocale(first) ? rest : [first, ...rest]
	return ['', locale, ...tail].join('/').replace(/\/$/, '')
}

export function formatDate(iso: string, locale: Locale, style: 'long' | 'short' = 'long'): string {
	return new Intl.DateTimeFormat(locale, {
		day: 'numeric',
		month: style === 'long' ? 'long' : 'short',
		year: 'numeric',
		timeZone: 'UTC'
	}).format(new Date(iso))
}

export function formatMonth(yearMonth: string, locale: Locale): string {
	return new Intl.DateTimeFormat(locale, {
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC'
	}).format(new Date(`${yearMonth}-01T00:00:00Z`))
}
