#!/usr/bin/env node
/**
 * Produces the site's optimised images from the originals in assets/.
 *
 *   pnpm images
 */
import { mkdir } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SRC = join(ROOT, 'assets')
const OUT = join(ROOT, 'static', 'img')

/** Square crop around the face, for the round avatar in the header and hero. */
const AVATAR_CROP = { left: 100, top: 20, width: 1040, height: 1040 }

async function photo(input, out, width, quality = 76) {
	const info = await sharp(join(SRC, input))
		.rotate()
		.resize({ width, withoutEnlargement: true })
		.webp({ quality, effort: 6 })
		.toFile(join(OUT, out))
	return `${out} ${info.width}x${info.height}`
}

async function avatar(size) {
	const out = `avatar-${size}.webp`
	await sharp(join(SRC, 'me-bio.webp'))
		.extract(AVATAR_CROP)
		.resize(size, size)
		.webp({ quality: 80, effort: 6 })
		.toFile(join(OUT, out))
	return `${out} ${size}x${size}`
}

await mkdir(OUT, { recursive: true })
const results = await Promise.all([
	// 2x the 6rem hero avatar, and 2x+ the 2.25rem header avatar.
	avatar(192),
	avatar(128),
	photo('about-picture.jpg', 'gabriel.webp', 900),
	photo('dores-cover.jpg', 'as-dores-cronicas.webp', 700, 80)
])
console.log(results.join('\n'))

// Social preview: the avatar and name on the white sheet, like the home page.
{
	const size = 160
	const round = Buffer.from(
		`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}"/></svg>`
	)
	const face = await sharp(join(SRC, 'me-bio.webp'))
		.extract(AVATAR_CROP)
		.resize(size, size)
		.composite([{ input: round, blend: 'dest-in' }])
		.png()
		.toBuffer()
	const sheet = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
	<rect width="1200" height="630" fill="#fafafa"/>
	<rect x="80" width="1040" height="630" fill="#ffffff"/>
	<rect x="80" width="1" height="630" fill="#f4f4f5"/>
	<rect x="1119" width="1" height="630" fill="#f4f4f5"/>
	<text x="180" y="400" font-family="Inter, Helvetica, Arial, sans-serif" font-size="68" font-weight="700" letter-spacing="-1.5" fill="#27272a">Gabriel Berthier</text>
	<text x="180" y="462" font-family="Inter, Helvetica, Arial, sans-serif" font-size="30" fill="#52525b">Full stack developer, writer and Maria Julia's father.</text>
	<text x="180" y="530" font-family="Inter, Helvetica, Arial, sans-serif" font-size="26" font-weight="600" fill="#0ea5e9">gabrieu.dev</text>
</svg>`)
	await sharp(sheet)
		.composite([{ input: face, top: 150, left: 180 }])
		.png({ compressionLevel: 9 })
		.toFile(join(OUT, 'og.png'))
	console.log('og.png 1200x630')
}
