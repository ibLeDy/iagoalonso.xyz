# iagoalonso.xyz

Iago Alonso's personal website and professional CV. It is a custom Astro site
that builds to static HTML, CSS, and optimized images with no client-side
JavaScript or third-party browser requests.

## Development

Requires Node.js 22.23.4 or newer. Node.js 24 is used in CI and the container
build.

```bash
npm ci
npm run dev
```

The main commands are:

```bash
npm run check         # Astro and TypeScript diagnostics
npm run format:check  # formatting validation
npm run build         # production build and output/privacy checks
npm test              # all repository-level application checks
```

## Structure

- `src/data/site.ts` — professional content and public profile data.
- `src/pages/` — static routes.
- `src/components/` — reusable presentation components.
- `src/styles/global.css` — design system, responsive layout, and print styles.
- `src/assets/profile.jpeg` — source avatar; transformed variants are the only
  copies published by the build.
- `scripts/` — deterministic social-card generation and production-output
  checks.
- `deploy/` — unprivileged static nginx configuration.
- `docs/deployment.md` — self-hosting and Cloudflare guidance.

## Container and rollout

Follow [deployment](docs/deployment.md) for an isolated local check and a
separately approved cutover. CI validates changes to `main` and pull requests.
It does not publish to Pages or change the live site.

## Privacy

The generated site includes only the deliberately public name, professional
email, portrait, work history, and profile links. It has no visitor-side
analytics, remote fonts, contact form, exact location, phone number, or embedded
third-party content. The build checks guard against reintroducing common tracking
origins and structured address fields.

## Licensing

The original source code for this Astro site is available under the
[MIT License](LICENSE). Personal CV text and data, the portrait, and personal
branding are not included in that software license and remain copyright Iago
Alonso, all rights reserved. See [CONTENT-LICENSE.md](CONTENT-LICENSE.md) for the
exact boundary. Third-party dependencies remain subject to their own licenses.
