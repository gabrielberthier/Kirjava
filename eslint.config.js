import js from '@eslint/js'
import prettier from 'eslint-config-prettier'
import svelte from 'eslint-plugin-svelte'
import globals from 'globals'
import ts from 'typescript-eslint'

export default ts.config(
	{ ignores: ['.svelte-kit/', '.vercel/', 'build/', 'node_modules/'] },
	js.configs.recommended,
	...ts.configs.recommended,
	...svelte.configs.recommended,
	prettier,
	...svelte.configs.prettier,
	{
		languageOptions: { globals: { ...globals.browser, ...globals.node } }
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts'],
		languageOptions: { parserOptions: { parser: ts.parser, extraFileExtensions: ['.svelte'] } },
		rules: {
			// Post HTML is produced by our own sanitising Markdown pipeline.
			'svelte/no-at-html-tags': 'off',
			// The site is served from the domain root (no `paths.base`), and most links are external.
			'svelte/no-navigation-without-resolve': 'off'
		}
	}
)
