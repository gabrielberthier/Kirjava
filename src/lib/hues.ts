/**
 * Colour that carries meaning: each company keeps its own hue in the work
 * timelines, and repositories show GitHub's own language colours.
 * Class names are written out in full so Tailwind can see them.
 */
const companyHues = [
	'bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300',
	'bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300',
	'bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300',
	'bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300',
	'bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300',
	'bg-indigo-100 text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300'
] as const

export function companyHue(index: number): string {
	return companyHues[index % companyHues.length]!
}

const languageColours: Record<string, string> = {
	Python: '#3572a5',
	PHP: '#4f5d95',
	TypeScript: '#3178c6',
	JavaScript: '#f1e05a',
	Svelte: '#ff3e00',
	Go: '#00add8',
	'C#': '#178600',
	Java: '#b07219',
	Shell: '#89e051',
	HTML: '#e34c26',
	CSS: '#663399',
	Dockerfile: '#384d54',
	Vue: '#41b883'
}

export function languageColour(language: string | null): string {
	return (language && languageColours[language]) || '#a1a1aa'
}
