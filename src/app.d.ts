// See https://svelte.dev/docs/kit/types#app.d.ts
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	/** Disqus's embed reads its settings from this callback. */
	interface DisqusConfig {
		page: { url?: string; identifier?: string; title?: string }
		language?: string
	}
	interface Window {
		disqus_config?: (this: DisqusConfig) => void
		DISQUS?: { reset(options: { reload: boolean; config: (this: DisqusConfig) => void }): void }
	}
}

export {}
