import adapter from '@sveltejs/adapter-vercel'
import { sveltekit } from '@sveltejs/kit/vite'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { site } from './src/lib/site.ts'

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter({ runtime: 'nodejs22.x' }),
			paths: { origin: site.url },
			prerender: {
				// Every page is static. The language-less entry points (/, old Ghost
				// URLs) are answered by hooks.server.ts at request time.
				entries: ['/pt-BR', '/en-US', '/rss.xml', '/sitemap.xml'],
				handleMissingId: 'fail'
			}
		})
	]
})
