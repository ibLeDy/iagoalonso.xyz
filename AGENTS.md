# Repository guidance for coding agents

This file describes how to work safely and maintainably in this repository. It
records the current implementation, not a commitment to keep it. Proposed
replacements belong in a design plan and must not be presented as existing
architecture.

## Purpose

This repository contains Iago Alonso's personal website and professional CV at
`iagoalonso.xyz`. Treat it as both a public professional profile and a small
production website: content accuracy, privacy, accessibility, performance, and
stable deployment all matter.

## Start with discovery

Before proposing or making changes:

1. Confirm the working directory, branch, and worktree state with `pwd`,
   `git branch --show-current`, and `git status --short`.
2. Inventory the repository with `rg --files`, including hidden configuration
   when relevant.
3. Read the files that currently control the requested behavior. For broad site
   work, start with `README.md`, `package.json`, `astro.config.mjs`,
   `src/data/site.ts`, `src/pages/index.astro`, `src/layouts/BaseLayout.astro`,
   `src/styles/global.css`, `Dockerfile`, `deploy/nginx.conf`, and
   `docs/current-architecture.md`.
4. Distinguish verified repository facts from assumptions about hosting or
   external configuration. GitHub, Cloudflare, DNS, and analytics settings are
   not fully represented by local files.
5. Inspect existing user changes before editing and preserve unrelated work.

Do not choose a framework, hosting platform, visual direction, or content model
merely because another repository uses it. Compare options against this site's
actual needs first.

## Current implementation

The site is an Astro 7 project that produces static HTML, CSS, and optimized
images. The container serves the generated files from an unprivileged nginx
container; no Node.js application runtime is present after the build.

- `src/data/site.ts` is the source of truth for CV content and public links.
- `src/pages/index.astro` composes the single-page site; `404.astro` and
  `sitemap.xml.ts` provide supporting routes.
- `src/layouts/BaseLayout.astro` owns metadata, canonical URLs, social cards,
  and privacy-conscious structured data.
- `src/components/` contains reusable presentational components.
- `src/styles/global.css` contains the visual system, responsive breakpoints,
  reduced-motion behavior, and print styles.
- `src/assets/profile.jpeg` is a source-only portrait. Astro publishes re-encoded
  variants and does not copy the original file to `dist/`.
- `scripts/generate-og.mjs` generates the social preview card;
  `scripts/check-build.mjs` verifies required production output and privacy
  invariants.
- `Dockerfile`, `compose.yaml`, and `deploy/nginx.conf` define self-hosting on a
  localhost-bound port behind a reverse proxy or Cloudflare Tunnel.
- `dist/`, `.astro/`, `node_modules/`, and `public/og-card.png` are generated and
  git-ignored; never edit or commit them.

## Local commands

Use Node.js 24 as in CI. Install with `npm ci`, develop with `npm run dev`,
and run `npm test` (format, types, build, privacy), `npm audit` and
`pre-commit run --all-files`. Do not bypass peer conflicts or use forced fixes.
Follow [deployment](docs/deployment.md) for isolated container verification.
The default branch is `main`. CI does not deploy. Verify live configuration
separately before discussing operational changes.

## Quality bar

- Keep professional claims precise, specific, and supportable. Do not invent
  metrics, responsibilities, employers, dates, or project capabilities.
- Keep content easy to update. Structured data may be useful, but avoid
  abstractions that make a small site harder to understand.
- Prefer semantic HTML, keyboard accessibility, visible focus states, sufficient
  color contrast, useful alternative text, reduced-motion support, and a logical
  heading hierarchy.
- Prefer static output and progressive enhancement. Add client-side JavaScript
  only when it materially improves the experience.
- Preserve or deliberately replace SEO metadata, canonical URLs, social preview
  metadata, favicons, the custom domain, and analytics behavior.
- Optimize images and fonts, prevent layout shift, and avoid unnecessary third-
  party requests.
- Test the production build and inspect desktop, mobile, and print layouts after
  meaningful presentation changes.

## Privacy and public identity

The site may intentionally publish a name, professional portrait, professional
email address, and links to public professional profiles. Each is an explicit
content decision, not a default.

- Never add a home address, precise personal location, personal phone number,
  travel pattern, private email address, or hidden image/location metadata.
- A broad location such as a country, region, or time zone may be added only when
  it has clear professional value and the owner explicitly wants it public.
- Do not add new tracking, contact forms, data collection, or third-party embeds
  without documenting the privacy and maintenance implications.
- When replacing the portrait, keep it in `src/assets/`, strip hidden metadata,
  rebuild, and verify that only Astro-generated image variants appear in
  `dist/`. The typographic social card deliberately does not contain the face.

## Documentation

Use `docs/plans/YYYY-MM-DD-topic.md` for design decisions and implementation
plans that have not yet become current architecture. Use `docs/tasks/` only for
durable follow-up notes that are useful beyond an issue or pull request.

Update `docs/current-architecture.md` when an architectural change ships. Keep
future intent out of that document.

## Delivery

Use an isolated feature worktree, preserve existing work and commit focused
changes. Include desktop, mobile and print evidence for layout changes. Keep
the previous deployable version until a preview of the replacement is verified.
Never treat a merge as permission to alter DNS, Pages or the live origin.
