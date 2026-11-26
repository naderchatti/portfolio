# naderchatti.com

Personal site of Nader Chatti — bilingual (EN/FR), statically exported and hosted on Cloudflare Pages.

## Stack

- Next.js 16 (App Router, `output: 'export'`), React 19, TypeScript (strict)
- Tailwind CSS v4 (CSS-first tokens in `app/globals.css`), shadcn/ui (new-york, zinc), lucide-react
- Geist / Geist Mono via the `geist` package, `next-themes` (light/dark/system, black-first)
- i18n: the URL is the source of truth — English at the root (`/`, `/lab/`, `/log/<slug>/`), French under `/fr/`
  (`/fr/`, `/fr/lab/`, …). UI strings live in `messages/*.json`; build locale paths with `localeHref()` from `lib/i18n.ts`.
- Routes: two route groups with their own root layout — `app/(en)/…` (`<html lang="en">`) and `app/(fr)/fr/…`
  (`<html lang="fr">`). Each route file is a thin wrapper around the shared page in `components/pages/`.

## Scripts

| Command          | What it does                                                   |
| ---------------- | -------------------------------------------------------------- |
| `pnpm dev`       | Next dev server                                                |
| `pnpm build`     | Static export to `out/`                                        |
| `pnpm start`     | Serve `out/` locally with `serve`                              |
| `pnpm preview`   | Serve `out/` with `wrangler pages dev` (runs `functions/` and `_redirects`) |
| `pnpm lint`      | ESLint 9 flat config (`eslint.config.mjs`)                     |
| `pnpm typecheck` | Route type generation + `tsc` for the app and Pages Functions  |
| `pnpm media`     | Rebuild `public/media` (AVIF/WebP) + `content/media.generated.ts` from `MEDIA_SRC` |
| `pnpm data:activity` | Refresh `content/activity.generated.json` from GitHub's public contributions page (no token) |
| `pnpm check:content` | Post counts, translations, `media:`/`diagram:` refs, MDX compile, manifest files |

Icons (`app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`, `public/icon-*.png`) are generated from
`lib/cat-paths.ts` with `node scripts/generate-icons.mjs` (requires ImageMagick).

## Content

- `content/*.ts` — typed bilingual data (`{ en, fr }` strings, read with `t(value, lang)`).
- `content/log/<slug>/{en,fr}.mdx` — posts, compiled at build time by `lib/posts.ts` (`@mdx-js/mdx`, GFM,
  rehype-pretty-code). `![alt](media:name)` renders a `<Figure>`, `![alt](diagram:slug)` a `<WiringDiagram>`.
- Media and the GitHub activity snapshot are generated locally and committed; the build never hits the network.

## Deploy (Cloudflare Pages)

- Build command: `pnpm install && pnpm build`
- Output directory: `out`
- Environment variable: `NODE_VERSION=22`
- No language redirect: `/` is the English home page, `/fr/` the French one. Pages are static files;
  `public/_headers` sets security headers and immutable caching for `/_next/static/*`.
- `public/_redirects` 301s the former English prefix to the root: `/en`, `/en/` → `/`, `/en/*` → `/:splat`.
  Plain static servers (`pnpm start`, `python -m http.server`) ignore it; check it with `pnpm preview` or on a
  Pages preview deployment.

## Live GitHub activity

- `functions/api/activity.ts` serves `/api/activity`: the contribution calendar of `naderchatti`, parsed from the
  public `https://github.com/users/naderchatti/contributions` page (shared parser in
  `lib/activity/parse-contributions.ts`), in the same shape as `content/activity.generated.json`. That page counts
  private contributions anonymously, like the profile graph; the GraphQL API with a public-only token does not.
- No secret needed: the former `GITHUB_TOKEN` Pages secret is unused and can be deleted.
  GitHub error, unparseable page or 5 s timeout → 502 `{ error }` with `no-store`.
- Cached at the edge with the Workers Cache API:
  `Cache-Control: public, max-age=3600, s-maxage=21600, stale-while-revalidate=86400`.
- The home heatmap renders the committed snapshot, then swaps in the live data after mount when it validates
  and its total is at least 80% of the snapshot's (skipped in `pnpm dev`); any failure silently keeps the snapshot.
- Local test: `pnpm build`, then `pnpm preview` (or `npx wrangler pages dev out`); open `/api/activity`.
