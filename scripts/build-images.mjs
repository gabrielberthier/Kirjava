#!/usr/bin/env node
/**
 * Produces the site's optimised images from the originals in assets/.
 *
 *   pnpm images
 *
 * The portrait is turned into a two-tone "xilogravura" (woodcut) print:
 * horizontal engraving lines whose thickness follows the photo's darkness,
 * written as a transparent PNG so it can sit on any paper colour.
 */
import { mkdir } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const SRC = join(ROOT, 'assets')
const OUT = join(ROOT, 'static', 'img')

async function woodcut({ input, crop, width, period = 5, out }) {
	const base = sharp(join(SRC, input))
		.extract(crop)
		.resize({ width })
		.greyscale()
		.clahe({ width: 48, height: 48, maxSlope: 4 })
		.normalise({ lower: 1, upper: 99 })
		.blur(0.6)

	const { data, info } = await base.raw().toBuffer({ resolveWithObject: true })
	const { width: w, height: h } = info
	const rgba = Buffer.alloc(w * h * 4)

	for (let y = 0; y < h; y++) {
		for (let x = 0; x < w; x++) {
			const lum = data[y * w + x] / 255
			// Fade everything outside an ellipse around the face back to bare paper.
			const ex = (x / w - 0.5) / 0.46
			const ey = (y / h - 0.47) / 0.52
			const fade = Math.min(1, Math.max(0, 1.6 - Math.hypot(ex, ey) * 1.3))
			const dark = Math.pow(1 - lum, 1.35) * fade
			// Lines bend gently with the image, like a gouge following a form.
			const wave = Math.sin(x / 10 + lum * 2.4) * 1.1
			const phase = (((y + wave) % period) + period) % period
			const distance = Math.abs(phase / period - 0.5) * 2 // 0 at line centre, 1 between lines
			const ink = dark > 0.82 || (dark > 0.06 && distance < dark * 1.15)
			const i = (y * w + x) * 4
			rgba[i] = 24
			rgba[i + 1] = 22
			rgba[i + 2] = 15
			rgba[i + 3] = ink ? 255 : 0
		}
	}

	await sharp(rgba, { raw: { width: w, height: h, channels: 4 } })
		.png({ palette: true, colours: 2, compressionLevel: 9 })
		.toFile(join(OUT, out))
	return `${out} ${w}x${h}`
}

async function photo(input, out, width, quality = 76) {
	const info = await sharp(join(SRC, input))
		.rotate()
		.resize({ width, withoutEnlargement: true })
		.webp({ quality, effort: 6 })
		.toFile(join(OUT, out))
	return `${out} ${info.width}x${info.height}`
}

async function logo(input, out) {
	const info = await sharp(join(SRC, input))
		.resize({
			width: 96,
			height: 96,
			fit: 'contain',
			background: { r: 255, g: 255, b: 255, alpha: 0 }
		})
		.webp({ quality: 85 })
		.toFile(join(OUT, out))
	return `${out} ${info.width}x${info.height}`
}

await mkdir(OUT, { recursive: true })
const results = await Promise.all([
	woodcut({
		input: 'me-bio.webp',
		crop: { left: 250, top: 90, width: 820, height: 980 },
		// Twice the displayed width (15rem), with lines on whole pixels at 1x and 2x.
		width: 480,
		period: 6,
		out: 'woodcut-portrait.png'
	}),
	photo('about-picture.jpg', 'gabriel.webp', 900),
	photo('dores-cover.jpg', 'as-dores-cronicas.webp', 700, 80),
	logo('worked-imgs/dm.png', 'logo-dm.webp'),
	logo('worked-imgs/ibm.png', 'logo-ibm.webp'),
	logo('worked-imgs/zappts.png', 'logo-zappts.webp'),
	logo('worked-imgs/dpe.png', 'logo-dpe.webp')
])
console.log(results.join('\n'))

// Social preview: the cover pamphlet hanging on the wall.
{
	const portrait = await sharp(join(OUT, 'woodcut-portrait.png')).resize({ width: 300 }).toBuffer()
	const meta = await sharp(portrait).metadata()
	const frame = Buffer.from(
		`<svg xmlns="http://www.w3.org/2000/svg" width="380" height="${meta.height + 80}"><rect width="380" height="${meta.height + 80}" fill="#f4d35e"/><rect x="12" y="12" width="356" height="${meta.height + 56}" fill="none" stroke="#18160f" stroke-width="3"/></svg>`
	)
	const card = await sharp(frame)
		.composite([{ input: portrait, top: 40, left: 40 }])
		.png()
		.toBuffer()
	const tilted = await sharp(card)
		.rotate(-3, { background: { r: 0, g: 0, b: 0, alpha: 0 } })
		.png()
		.toBuffer()
	const string = Buffer.from(
		`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" fill="#eff0eb"/><rect y="38" width="1200" height="3" fill="#9c7a4e"/><rect x="585" y="24" width="12" height="34" rx="2" fill="#c9a46b"/></svg>`
	)
	await sharp(string)
		.composite([{ input: tilted, top: 40, left: 410 }])
		.png({ compressionLevel: 9, palette: true })
		.toFile(join(OUT, 'og.png'))
	console.log('og.png 1200x630')
}
