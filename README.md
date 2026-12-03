# nghoapc.dev

Personal blog (Vietnamese) — **Kỹ thuật** (tech) and **Linh tinh** (random things).
Built with [Astro](https://astro.build), hosted on GitHub Pages, domain at Squarespace.

## Develop

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # output in dist/
```

## Writing

Posts live in `src/content/posts/*.md`:

```md
---
title: "Tiêu đề"
description: "Mô tả ngắn (SEO / RSS)"
date: 2026-12-03
category: tech        # tech = Code, til = #TIL, random = Linh tinh
tags: ["astro", "dns"]
draft: false          # drafts show in `npm run dev`, hidden in production
---
```

Shortcut: `npm run new -- "Tiêu đề bài viết" tech` (creates a draft).

Put images in `public/images/...` and reference them as `/images/...`.

Site name, nav, and social links: `src/consts.ts`. About page: `src/pages/about.md`.
Colors and fonts: `src/styles/global.css`.

Old Blogspot posts were imported with `node scripts/import-blogspot.mjs`
(`--force` overwrites existing files).

### #TIL

TIL notes come from the issues of [nghoapc/til](https://github.com/nghoapc/til/issues).
After opening a new issue there, run `npm run til` to add it as a post
(`src/content/posts/til-<number>-<slug>.md`), then commit and push.
`npm run til -- --force` re-imports every issue, overwriting local edits.
Issue labels become tags.

## Deploy (GitHub Pages + Squarespace DNS)

1. Create a GitHub repo (public, or private with a paid plan) and push this folder to `main`.
2. Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
   The workflow in `.github/workflows/deploy.yml` builds and deploys on every push.
3. (Recommended) Verify the domain first: GitHub → your **profile Settings → Pages → Add a domain** →
   `nghoapc.dev`, then add the `TXT` record it shows in Squarespace.
4. Squarespace → **Domains → nghoapc.dev → DNS → Custom records**. Remove the default
   Squarespace records for `@` and `www` first, then add:

   | Type  | Host | Data                   |
   | ----- | ---- | ---------------------- |
   | A     | @    | 185.199.108.153        |
   | A     | @    | 185.199.109.153        |
   | A     | @    | 185.199.110.153        |
   | A     | @    | 185.199.111.153        |
   | AAAA  | @    | 2606:50c0:8000::153    |
   | AAAA  | @    | 2606:50c0:8001::153    |
   | AAAA  | @    | 2606:50c0:8002::153    |
   | AAAA  | @    | 2606:50c0:8003::153    |
   | CNAME | www  | `<github-username>.github.io` |

5. Repo → **Settings → Pages → Custom domain**: `nghoapc.dev` (`public/CNAME` already contains it),
   wait for the DNS check to pass, then tick **Enforce HTTPS**.
   `.dev` is HSTS-preloaded, so the site won't open in browsers until the certificate is issued
   (usually a few minutes up to about an hour after DNS propagates).

Check DNS: `dig nghoapc.dev +short` should return the four `185.199.x.153` IPs.
