# Shikkha: college website and management portal prototype

**Live prototype:** https://pallabicollage.oorol.com · portal login: https://pallabicollage.oorol.com/portal/login (any password works)

Prototype of a Bangladeshi college website and its management portal, shown for a sample college, Shikkha Model College (শিক্ষা মডেল কলেজ). All names, numbers and records are sample data; photos are from Wikimedia Commons (see `public/images/CREDITS.md`).

Built with React, TypeScript and Vite as two apps that share one data layer:

- **Public website** (`/`): Bangla first with an English toggle, built against the government website and accessibility guidelines.
- **Portal** (`/portal`): staff and student portal (dashboard, students, result sheet, fee collection, income, expense, accounts, notices). Data is generated in `src/data/seed.ts` and kept in the browser's localStorage.

## Layout

```
index.html            site entry (Vite)
portal/index.html     portal entry (Vite)
public/               served as is: files/ (PDFs), images/, robots.txt
src/
  data/               seed data, types, storage and HSC grading (shared)
  i18n/lang.tsx       Bangla/English: <T en="…">…</T>, t(bn, en), Num, bnNum
  site/
    pages.ts          page list, menu groups and footer links
    components/       Layout, Header, Footer, Page frame, shared pieces
    pages/            one component per page
    styles/site.css
  portal/             portal app: routes, components, pages, portal.css
scripts/postbuild.mjs writes a folder per route and redirects for old .html links
dist/                 the built site (committed; this is what the server serves)
```

## Develop

```sh
npm install
npm run dev
```

Open http://localhost:5173/ and http://localhost:5173/portal/login. The portal login accepts any password.

## Build and deploy

```sh
npm run build
```

This type-checks, builds into `dist/` and runs `scripts/postbuild.mjs`, which writes `dist/<route>/index.html` for every page so clean URLs such as `/admission` and `/portal/fees` work on any static server without rewrite rules. Old links such as `admission.html`, `notice.html?id=3` and `portal/login.html` redirect to the new URLs.

`dist/` is committed. Rebuild and commit it with every change; the web server's document root must point at `dist/`.
