@AGENTS.md

# Morph website: project context and handoff

Read this first. It records what has been built, why, and how to ship changes, so a new chat can pick up without the earlier conversation.

## What this is

Morph Digital Solutions (Bengaluru, India; Dubai studio) makes AI/brand films, immersive experience centres and events, and digital/AI technology. This repo is the redesigned company website.

- Repo: https://github.com/AnishSinghMorph/getmorph (this folder: `/Users/macbook/Desktop/getmorph-github`)
- Live: https://anishsinghmorph.github.io/getmorph/ (GitHub Pages)
- `/Users/macbook/Desktop/getmorph.com` is a **different** repo: the legacy site on GitLab (`master`). Never push redesign work there.

## Live URLs

| URL | What it is |
|---|---|
| `/getmorph/` | **Current site, Zephyr-style design.** The main company website. |
| `/getmorph/v2/` | Frozen copy of the Kontra-style design (main commit 34a8f55). |
| `/getmorph/v3/` | Frozen copy of the original design, before Kontra (main commit 57cd4b8). |
| `/getmorph/lab/` | Animation lab: a gallery of seven interactive prototypes. |

v2, v3 and lab are prebuilt static files in `public/v2/`, `public/v3/` and `public/lab/`, so every normal build carries them unchanged. All three are `noindex` and are not in the sitemap. Do not edit them by hand. To rebuild one: check out its commit in a worktree, run `npm ci` there (v3 needs its own install, because its fonts are no longer in main's node_modules), build with `NEXT_PUBLIC_BASE_PATH=/getmorph/v2` (or `/v3`), remove `lab/`, `sitemap.xml` and `robots.txt` from that build, add `<meta name="robots" content="noindex"/>` to every HTML file, then replace the folder in `public/`.

## v2, v3 and lab in detail

**/v2/ — the Kontra design** (added 2026-12-22)
- The whole site as it was at main commit `34a8f55`: Kontra layout, Kontra PDF wording, plus the two-row "The work speaks." carousel. That carousel is in the current site too.
- Built from that commit with `NEXT_PUBLIC_BASE_PATH=/getmorph/v2`; the static output is stored in `public/v2/` (about 32 MB).
- It used the hosted-form mode, like the live site.

**/v3/ — the original design** (added 2026-12-23)
- The whole site as it was at main commit `57cd4b8`, just before the Kontra redesign (`0ba7190`). Headline "Creating what's NXT+", built from the positioning brief and the wireframe.
- Built from that commit with `NEXT_PUBLIC_BASE_PATH=/getmorph/v3`; the static output is stored in `public/v3/` (about 31 MB).
- That commit uses the Barlow Condensed and Instrument Sans fonts, so it needs its own `npm ci` in its worktree; linking main's node_modules fails.

**/lab/ — the animation lab** (added 2026-12-14)
- Plain HTML in `public/lab/`, with no Next.js involved. `index.html` is the gallery and links to seven prototypes:
  - `shatter-v20.html` — Glass shatter
  - `grass-v4.html` — Living field
  - `ocean-v2.html` — Mirror × Ocean
  - `city-v12.html` — The city that builds itself
  - `inside-morph.html` — Inside Morph
  - `world-underneath.html` — The World Underneath
  - `experience-centre.html` — The Experience Centre (its media is in `ec-media/`)
- The `.jpg` files in `public/lab/` are real Morph stills that the prototypes use.
- The originals came from a brainstorm folder in the old `getmorph.com` repo. The copies here are now the ones to edit: change the file in `public/lab/`, keep its links relative, and redeploy.

The live root, v2 and v3 are three separate copies of the site. A change to the main site does **not** affect v2 or v3. Only change them if the user asks.

## Design history (newest first)

1. **Zephyr (current).** Reference: https://zephyr-studio.webflow.io/. Cream paper (`--paper #faf7e8`), black rounded panels, orange accent (`--orange #f26b2b`), mint hero headline (`--mint`), Archivo font, pill buttons with an orange dot, section labels as "• Label".
   - Home sections, top to bottom: hero (showreel video, greyscale with a warm tint) · About the studio + stats · Clients logo tiles · Portfolio (3 cards) · What we do (numbered, expanding service rows) · Engagement models · 4-step process (orange gradient cards) · Why Morph? · Future-ready capabilities · "The work speaks." two rows drifting in opposite directions · FAQ (numbered cards) · Ideas & perspectives (3 article cards) · closing panel · footer.
   - Home copy comes from `Morph_Zephyr_Website_Content.pdf` (the user's Downloads folder) and is stored as `homeZ` in `lib/copy.ts`, word for word.
2. **Kontra (now /v2).** Reference: https://kontrastudio.framer.website/. Copy from `Morph_Kontra_Complete_Website_Copy.pdf`. All non-home pages still use that copy (`lib/copy.ts`: `servicePages`, `projectCopy`, `articleCopy`, `about`, `contact` and so on), now restyled in Zephyr.
3. **Original (now /v3).** Built from the positioning brief and the wireframe.

## Code map

- `app/page.tsx`: home page (Zephyr). `app/[slug]/page.tsx`: the nine service pages, rendered from blocks in `lib/copy.ts`. Other routes: `about`, `case-studies`, `case-studies/[slug]`, `insights`, `insights/[slug]`, `services`, `emerging-technologies`, `contact`, `media`, `warranty`, `concept`, `uae`, `aero-show-experience`, `privacy`, `links`.
- `lib/copy.ts`: **all site wording**, taken from the PDFs. `lib/content.ts` + `projects.json` + `guides.json`: project and article data (slugs, images, scope, place).
- `components/Blocks.tsx`: shared pieces (`Btn`, `Title` (adds the trailing full stop), `Eyebrow`, `PageHero`, `Head`, `WorkCard`, `ArticleCards`, `ArticleRows`, `Faq`, `Closing`).
- `components/Shell.tsx`: header (see-through over the home hero, black pill bar elsewhere; mobile sheet) and footer (wordmark, columns, theme switcher).
- `components/ServiceSwitcher.tsx` (home service rows), `Voices.tsx` (two-row carousel), `Clients.tsx` (logo marquee), `Method.tsx` (drag track, used on service pages), `Enquiry.tsx` / `RegionalEnquiry.tsx` (contact forms).
- `lib/motion.ts`: GSAP + ScrollTrigger + Lenis (word-split headings, reveals, parallax, counters, hero intro).
- `app/style.css`: one stylesheet. The Kontra-era base sits at the top; the **"Zephyr-style layer"** at the bottom overrides it. Add new styles at the end.
- Stack: Next.js 16 static export (`--webpack`, `trailingSlash`), React 19, gsap, lenis. `sitePath()` in `lib/site.ts` adds the base path to every internal URL; always use it.

## Rules the user has set

- Use **only real Morph content**: wording from the PDFs, real project media. Never invent testimonials, reviews, client names, ratings, prices, awards or statistics. The "The work speaks." carousel shows real project descriptions instead of reviews; the user chose to keep it until real, approved client quotes arrive.
- Do not copy the reference sites' own assets, images or branding. Only borrow the layout and style.
- "Don't ask me to decide things you can reasonably decide yourself." Keep features that already work.
- Commit and push only when the user asks (they usually say "push").
- **Never submit the live contact form as a test.** Live sends go to hello@getmorph.com. Test locally with `NEXT_PUBLIC_ENQUIRY_MODE=email` (opens an email draft) and do not send.
- Don't put the user's personal details into requests to outside services.

## Build, test, deploy

```bash
# local check (email-draft form mode)
NEXT_PUBLIC_BASE_PATH=/getmorph NEXT_PUBLIC_ENQUIRY_MODE=email npm run build
# serve: link a folder named getmorph -> out/, then run `python3 -m http.server` in its parent
# open http://localhost:<port>/getmorph/

# production deploy (gh-pages is updated by hand; nothing auto-deploys)
NEXT_PUBLIC_BASE_PATH=/getmorph npm run build
touch out/.nojekyll
git worktree add <scratch>/ghp gh-pages && (cd <scratch>/ghp && git pull --ff-only)
rsync -a --delete --checksum --exclude .git out/ <scratch>/ghp/   # --checksum is required
diff -rq --exclude .git out <scratch>/ghp                        # must print nothing
# in the worktree: commit "Deploy Morph <main short sha>" and push gh-pages, then remove the worktree
```

Why `--checksum`: macOS rsync once skipped HTML files that changed but kept the same size, which left pages pointing at deleted CSS. After a deploy, wait about 40 seconds, then confirm that every URL in `out/sitemap.xml`, plus `/v2/`, `/v3/` and `/lab/`, returns 200.

For visual checks, the user's earlier sessions used `playwright-core` from `node_modules` with `channel: "chrome"`, headless. On the home page, wait for `load` rather than `networkidle`, because the hero video keeps the network busy.

## Open items

- **Contact form on GitHub Pages:** production builds use the hosted-form mode, whose POST cannot work on GitHub Pages, so a visitor sees the "please email hello@getmorph.com" error. The fix is to deploy with `NEXT_PUBLIC_ENQUIRY_MODE=email` (the form then opens an email draft) or to host somewhere that supports form posts. Waiting on the user's decision.
- Non-home pages still use the Kontra PDF wording. The Zephyr PDF only covers the home page.
- When real, approved client testimonials exist, put them in `components/Voices.tsx` (keep the layout; swap the data).
- `lib/content.ts` still exports some unused data (`verticals`, `positioning`, `audiences`), and the react-native-reanimated packages are unused. Safe to clean up.
