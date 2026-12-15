# Kirjava

Gabriel Berthier's site and writing. The layout follows Tailwind's Spotlight
template, as the site always has.

Built with SvelteKit 3, Svelte 5, Vite 8 and Tailwind CSS 4. Every page is prerendered at
build time; there is no CMS, database or server to keep running.

## Writing a post

Posts are flat Markdown files in [`posts/`](posts). The filename is the URL:
`posts/my-new-post.md` is published at `/pt-BR/posts/my-new-post`.

````md
---
title: Result Types
description: One or two sentences, shown on the pamphlet and in search results.
date: 2026-01-15
updated: 2026-01-20 # optional
tags: [typescript, functional-programming]
lang: pt-BR # pt-BR (default) or en-US: the language the post is written in
draft: true # optional: visible in `pnpm dev`, left out of the build
source: https://… # optional: where else it was published
---

Text in **Markdown**, with GitHub-flavoured tables and fenced code blocks:

    ```ts
    const ok = true
    ```
````

Put images in `static/media/<slug>/` and link them as `/media/<slug>/name.webp`.
Write a caption with the image title: `![alt text](/media/x/01.webp "Caption")`.

The frontmatter is validated on every build, so a typo stops the build and
says which file and which field are wrong.

### Is this safe?

Yes. Posts are data, not code:

- Markdown is turned into HTML at build time by a fixed pipeline
  ([`src/lib/server/markdown.ts`](src/lib/server/markdown.ts)). Raw HTML in a
  post is discarded, the result is sanitised, and only `http(s)` and `mailto`
  links survive (no `javascript:` or `data:` URLs).
- Nothing is fetched at request time, so there is no API key to leak and no
  admin panel to attack. The only server code left is a small redirect for
  language-less URLs.

## Importing from Medium

```bash
pnpm import:medium           # adds stories that aren't in posts/ yet
pnpm import:medium --force   # re-imports and overwrites them
```

The importer reads the Medium RSS feed, converts each story to Markdown,
downloads its images (from Medium's CDN only) as resized WebP files under
`static/media/<slug>/` and writes `posts/<slug>.md`. Per-story slug or title
fixes go in `OVERRIDES` at the top of
[`scripts/import-medium.mjs`](scripts/import-medium.mjs). The feed only lists
the 10 most recent stories.

## Site content

- Name, links, jobs, projects, talks and books:
  [`src/lib/site.ts`](src/lib/site.ts)
- Interface text in Portuguese and English: [`src/lib/i18n.ts`](src/lib/i18n.ts)
- Theme, type scale, accent colour and post typography: [`src/app.css`](src/app.css)
- Shared building blocks (container, card, section, button, icons):
  [`src/lib/components/ui/`](src/lib/components/ui)
- The avatar, photos and social preview image are generated from `assets/`
  with `pnpm images`.
- Comments come from Disqus (forum `gabrieu`, set in `src/lib/site.ts`). They
  load only when a reader scrolls near them. Each post's thread is keyed by its
  slug, so both languages share it. The site's domain must be listed under
  Trusted Domains in the Disqus admin.

## Development

Requires Node 22.17 or newer and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm check      # types
pnpm lint       # prettier + eslint
pnpm build      # prerenders everything into .vercel/output
pnpm preview
```

`GITHUB_TOKEN` (optional, build time) raises the GitHub API rate limit for the
"Tinkering on GitHub" list on the home page. If the request fails, the page
links to GitHub instead.

Deployed on Vercel with `@sveltejs/adapter-vercel`.
