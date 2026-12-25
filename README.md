# gratheon.com

This website is generated with [`blog-engine-md`](../blog-engine-md) from Markdown content.

## Development

The repo is expected to live next to `blog-engine-md`:

```bash
../blog-engine-md/blog-engine serve
# or
just serve
```

Open the local URL printed by the engine.

## Build

```bash
just build
```

This generates static files in `dist/`.

REST API specifications and Swagger UI pages are hosted by the microservices themselves, for example `https://telemetry.gratheon.com/openapi.json` and `https://telemetry.gratheon.com/docs/`. Keep OpenAPI contracts in the service repositories instead of committing generated API artifacts into this website repo.

Generate or refresh research-paper index pages from frontmatter. This keeps `/research/papers/` as a compact overview and writes dedicated sub-pages for former sections: `/research/papers/scientific-publications/`, `/research/papers/topics/`, `/research/papers/years/`, and `/research/papers/product-areas/`, plus detailed topic, year, and product-area pages under `content/research/papers/`:

```bash
just research-indexes
# or
npm run research-indexes
```

When adding individual paper notes under `content/research/papers/*.md`, keep them discoverable through generated indexes instead of the left sidebar: include YAML frontmatter with `hideNav: true`, `layout: research`, `hideToc: true`, `title`, `description`, `year`, `topics`, `productAreas`, and `paperType`. The research index generator reads this metadata and still lists hidden paper pages under topic, year, and product-area pages.

Research-paper pages should use a consistent rich format so they remain useful as a literature library:

- Keep frontmatter consistent across papers: `hideNav: true`, `layout: research`, `hideToc: true`, `title`, `description`, `year`, `orgs`, `topics`, `productAreas`, and `paperType`. Format `orgs` as a YAML list and prefix each university or research organization with the country flag, for example `- 🇪🇪 University of Tartu`.
- Include the local PDF as a Markdown link, for example `[PDF](pdfs/example.pdf)`, and embed the same local file with an `<object data={require('./pdfs/example.pdf').default} type="application/pdf" width="100%" height="800"></object>` preview.
- Add an `## External links` section with DOI, arXiv, publisher, project, dataset, or GitHub links when available.
- Add an `## Abstract` section summarizing the actual paper from the local PDF rather than only repeating the title.
- Add an `## Relevancy to Gratheon` section describing how the work maps to Gratheon web-app features, hardware products, or the long-term autonomous-apiary vision.

To publish locally into the same immutable-release layout used in production:

```bash
just publish
```

Published releases are stored under `releases/`, and the active site is the
`current` symlink. Generated output is intentionally ignored by Git.

## Deployment

Pushes to `main` deploy through `.github/workflows/deploy.yml`. The workflow expects a GitHub Actions self-hosted runner on the production server, builds the target commit in a temporary Git worktree, publishes it under `/www/website/releases`, flips `/www/website/current` atomically, updates `/www/website`, reloads nginx, and verifies `https://gratheon.com/`.

Each deploy first updates `/www/blog-engine-md` to `origin/main` and rebuilds its binary. An engine push does not deploy the site by itself: run the `Deploy website` workflow manually after it.

The production runner must be able to write `/www/website`, write and build `/www/blog-engine-md` (Go in `/usr/local/go`), and reload nginx. Nginx should use the checked-in `config/nginx.conf`, which serves `/www/website/current`.

Production keeps only the active immutable release under `/www/website/releases`. During a deploy, the new release reuses unchanged files from the active release via hardlinks when `rsync` is available; after the atomic `current` symlink switch succeeds, the old release is removed. Release pruning also runs before the build and after failed builds so stale output cannot permanently fill the server. Set `KEEP_RELEASES` to a larger positive integer for temporary rollback retention. The deploy script symlinks the build `.cache` directory to `/www/website/shared/cache` so processed image variants survive between deploys; this avoids re-encoding hundreds of large images on every run and keeps memory use low on the self-hosted runner. Image processing is intentionally configured with one parallel worker and a 1600px full-size variant to keep the first uncached deploy below typical small-runner memory limits.

If the runner user is not `root`, give it passwordless sudo for nginx reloads
(replace `www` if the runner uses another account):

```text
www ALL=(root) NOPASSWD: /usr/sbin/nginx -t, /usr/bin/systemctl reload nginx, /usr/sbin/nginx -s reload
```

Manual production deploy:

```bash
ssh root@gratheon.com
cd /www/website
runuser -u www -- git -C /www/website fetch origin main
runuser -u www -- git -C /www/website reset --hard origin/main
./restart.sh
```

## Content

- `content/` is the source used by `blog-engine-md`.
- Most pages are Markdown copied from the previous Docusaurus content roots.
- Several public sections use custom templates:
  - `content/index.md` → `templates/front.html`
  - `content/pricing.md` → `templates/pricing.html`
  - `content/research/**` → `templates/research.html` → `templates/knowledge.html`
  - `content/products/**` and `content/et/products/**` → `templates/products.html` → `templates/knowledge.html`
- The shared `knowledge.html` template is used for research/product pages to avoid the old reference-page left rail while preserving deep navigation as a wide knowledge map. Keep this layout visually restrained: square panels, strong typography, white space, images/visuals, and no rounded content cards or gradients.

Legacy Docusaurus files have been removed; `content/` is the source of truth.

## Internationalization

The site supports the same language list as `~/git/gratheon/web-app/src/config/languages.ts`:
`en`, `ru`, `et`, `tr`, `pl`, `de`, `fr`, `zh`, `hi`, `es`, `ar`, `he`, `bn`, `pt`, `ja`, `lv`, `lt`, `hu`, `uk`, `it`, `ro`, `ko`, `nl`.

Right-to-left languages such as Arabic (`ar`) and Hebrew (`he`) must set `direction: "rtl"` in `config.yaml`. `blog-engine-md` exposes this as `.Page.Direction`, and Gratheon templates must emit `<html lang="{{.Page.Language}}" dir="{{.Page.Direction}}">` so browser bidi behavior, CSS selectors, and accessibility tools agree on page direction.

Language URLs are generated from localized `content/<lang>/index.md` files and exposed in the text-only language dropdown in `templates/gratheon.html` (no country flags). English (`en`) is the default locale and is served only from root canonical paths such as `/`, `/blog/`, `/pricing/`, and `/docs/`; it must not be duplicated under `content/en` or linked as `/en/...`. Non-default locales continue to use explicit prefixes such as `/ru/`, `/et/`, etc. The nginx config keeps legacy `/en/...` requests redirecting to their root canonical equivalents.

The front page has one source for all languages in `scripts/front/`: `front.html` (markup), `front.css` (styles, inlined into the page), `strings/<lang>.json` (texts) and `hive.js` (source of the 3D hive). After changing them run `python3 scripts/generate-front.py` and commit the regenerated `templates/front-<lang>.html`; do not edit those by hand. `content/<lang>/index.md` points to its template with `layout: front-<lang>`, and `content/index.md` uses `layout: front`, which delegates to `templates/front-en.html`. The page does not load `main.css`. Its behaviour is in `content/triangle/home/home.js`, images are in `content/img/home/`.

Keep homepage image sources in PNG or JPEG: the engine turns white into light grey (255 to 235) when it re-encodes a WebP source.

The pricing page is localized for every supported non-default language with standalone templates: `content/<lang>/pricing/index.md` uses `layout: pricing-<lang>`, which maps to `templates/pricing-<lang>.html`. The canonical `/pricing/` page remains English; localized pricing copies intentionally keep plan names and prices exact while translating descriptions, features, limits, and CTAs.

Top-level translated placeholders such as `/<lang>/about/`, `/<lang>/docs/`, and `/<lang>/research/` intentionally redirect to the current English sections until those sections are localized. `/ru/blog/` is backed by a curated set of translated posts, and `/et/blog/` is backed by translated Estonian posts mirroring the current English blog set. Other untranslated non-default blog placeholders still redirect to the English blog until localized.

As of June 2026, Russian `/ru/docs/` and nested `/ru/docs/**` pages are real localized docs copied from `content/docs/**`. Header labels and localized header targets are derived from content frontmatter and localized routes; other languages without localized docs may keep redirect placeholders.

Localized docs must not duplicate heavy binary assets. Keep shared docs images and downloads under `content/img/docs/**`, mirroring the canonical docs content hierarchy (for example `content/img/docs/beehive-sensors/img/example.jpg`). Markdown image embeds in any language should reference the shared image by processed relative path such as `![](docs/beehive-sensors/img/example.jpg)` so the image transformer can generate responsive variants. Non-image downloads/PDF links should use the public shared asset URL such as `/assets/img/docs/robotic-beehive/img/manual.pdf`.

As of June 2026, Estonian `/et/about/` and `/et/products/` are real localized sections instead of redirect placeholders. The localized scope intentionally covers the About landing page, Products landing page, top-level product pages, and a small set of important product subpages. Product and brand names such as Gratheon, Entrance Observer, Live Queen Finder, and Varroa destructor stay unchanged in localized copy, while supporting labels and explanatory text are translated. Links outside that Estonian localization scope should point to stable English canonical pages rather than unresolved local markdown links.

As of June 2026, Estonian `/et/research/`, Spanish `/es/research/`, Portuguese `/pt/research/`, and Polish `/pl/research/` are real localized research landing pages. `/et/research/models/**`, `/es/research/models/**`, `/pt/research/models/**`, `/pl/research/models/**`, and Russian `/ru/research/models/**` mirror the English model-page split. Research paper indexes, datasets, hacker projects, and most detailed paper pages may still link to English canonical routes until those larger sections are localized. Localized research pages must not copy heavy images, videos, or PDFs; reuse generated shared asset URLs such as `/assets/img/research/img/research-preview.webp` and `/assets/entrance-observer-whitepaper.pdf`.

For localized research model pages, keep model repositories, videos, and examples linked from shared external or generated asset URLs; do not copy screenshots, PDFs, or other heavy binaries into localized `content/<lang>/` research sections.
