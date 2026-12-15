const entities: Record<string, string> = {
	'&': '&amp;',
	'<': '&lt;',
	'>': '&gt;',
	'"': '&quot;',
	"'": '&apos;'
}

export function xml(value: string): string {
	return value.replace(/[&<>"']/g, (char) => entities[char] ?? char)
}
