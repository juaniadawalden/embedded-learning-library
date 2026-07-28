# Embedded Learning Library — MVP

A white-label reading platform for corporate learning libraries. Companies embed
this instead of shipping PDFs.

## Run it

The Next.js app lives in `apps/web` (its own `package.json`, config, and
`node_modules`) and reads content from `../../packages/` — that's the
"apps + packages" structure from the brief.

```bash
cd apps/web
npm install
npm run dev
```

(Or from the repo root: `npm run install:web` then `npm run dev`.)

Open http://localhost:3000 — pick a demo client, or jump straight to:

- http://localhost:3000/acme
- http://localhost:3000/northfield

Each one re-skins the same library and reader from `packages/branding/clients.json` —
that's the white-label engine. No code changes needed to onboard a new client,
just a new entry in that file (name, logo, colors, fonts).

## What's implemented (MVP scope)

- **Library**: grid of books, search, category filter, cover cards
- **Reader**: table of contents, in-book search, reading-progress ribbon,
  bookmarks, light/dark mode, autosaved reading position, prev/next chapter nav
- **White-label branding**: per-client colors/fonts/logo applied via CSS variables,
  set in `apps/web/app/[client]/layout.tsx`
- **Widget embed**: `public/embed.js` — a client drops
  `<div id="ell-library" data-client="acme"></div>` plus the script tag, and it
  injects a responsive iframe. Try it in `embed-demo.html` (open directly in a
  browser once `npm run dev` is running).
- **iFrame integration**: any client can just `<iframe src="…/acme">` directly

## Content model

Books live in `packages/content/` as flat files — no database yet, per spec:

```
packages/content/
  books.json              ← catalog (title, author, category, chapters)
  grant-writing/
    metadata.json
    chapter-1.html
    chapter-2.html
```

Chapters are plain HTML, rendered directly into the reader's typography system
(`.book-copy` in `globals.css`). To add a book: add an entry to `books.json`,
create a folder with the same slug, and drop in `chapter-N.html` files.

## Design notes

- **Palette**: warm paper background, near-black ink, a quiet indigo default
  brand accent — deliberately not the cream/terracotta or near-black/acid-green
  looks that show up by default; each client's own primary color takes over
  everywhere the demo brand appears.
- **Type**: a restrained serif (Source Serif 4 / Lora, swappable per client)
  for anything that is "the book" — titles, chapter copy — paired with Inter
  for UI chrome, so the reading experience feels like a book and the
  navigation around it stays quiet.
- **Signature element**: the progress ribbon at the top of the reader is a
  deliberate nod to a physical bookmark ribbon, and it's the one place a
  bright brand color is used at full strength — everywhere else the brand
  color stays quiet (hover states, active filters).

## Not in this MVP (by design)

Quizzes, activities, AI chat, certificates, discussion forums, video, gamification,
a real database, the REST API, and LTI. All future scope per the brief.

## Next steps toward production

1. Swap the JSON content layer for a real database + a simple admin UI for
   uploading chapters.
2. Move `X-Frame-Options: ALLOWALL` in `next.config.mjs` to an allow-list of
   each client's actual embedding domain before going live.
3. Add the REST API and LTI integrations (both explicitly future-scope above).
4. Consider a dedicated mobile app with encrypted offline storage (out of
   scope for the MVP per the brief).
