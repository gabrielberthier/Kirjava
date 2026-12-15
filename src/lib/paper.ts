/**
 * The newsprint stocks cordel pamphlets are printed on. Posts take them in
 * publication order (oldest first), so neighbours never share a colour and a
 * post keeps its colour when newer ones are added. Set `paper` in the
 * frontmatter to choose one by hand.
 */
export const papers = ['canario', 'rosa', 'ceu', 'capim', 'laranja', 'lilas'] as const
export type Paper = (typeof papers)[number]

export function paperAt(index: number): Paper {
	return papers[index % papers.length] ?? 'rosa'
}
