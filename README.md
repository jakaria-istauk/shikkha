# Shikkha: college website and management portal

**Website:** https://shikkha.oorol.com
**Live demo:** [college website](https://shikkha.oorol.com/demo/) · [management portal](https://shikkha.oorol.com/demo/portal/login) (any password works)

Shikkha is a college website and management portal for schools and colleges in Bangladesh. The demo shows it for a sample college, Shikkha Model College (শিক্ষা মডেল কলেজ). All names, numbers and records are sample data; photos are from Wikimedia Commons (see `public/images/CREDITS.md`).

![Shikkha website and portal](landing/images/og.jpg)

It is built with React, TypeScript and Vite as two apps that share one data layer:

- **Public website** (`/demo/`): Bangla first with an English toggle, built against the government website and accessibility guidelines. Notices, results with marksheets, admission, fees, academic pages and the governance pages (citizen charter, RTI, GRS, APA, integrity).
- **Portal** (`/demo/portal/`): staff and student portal with a dashboard, students, result sheet, fee collection, income, expense, accounts and notices. Data is generated in `src/data/seed.ts` and kept in the browser's localStorage.

## Layout

```
index.html            site entry (Vite)
portal/index.html     portal entry (Vite)
public/               served as is: files/ (PDFs), images/, robots.txt
src/
  data/               seed data, types, storage and HSC grading (shared)
  i18n/lang.tsx       Bangla/English: <T en="…">…</T>, t(bn, en), Num, bnNum
  shared/             base path helper, WhatsApp contact button
  site/
    pages.ts          page list, menu groups and footer links
    components/       Layout, Header, Footer, Page frame, shared pieces
    pages/            one component per page
    styles/site.css
  portal/             portal app: routes, components, pages, portal.css
landing/              the product landing page (static HTML, SEO tags, sitemap, CNAME)
scripts/
  postbuild.mjs       writes a folder per route and redirects for old .html links
  assemble-pages.sh   puts landing/ and the built demo together in _site/
.github/workflows/pages.yml   builds and publishes to GitHub Pages
```

## Develop

```sh
npm install
npm run dev
```

Open http://localhost:5173/demo/ and http://localhost:5173/demo/portal/login. The portal login accepts any password.

## Build

```sh
npm run build                    # type-check, build into dist/, write route folders
sh scripts/assemble-pages.sh     # landing page at _site/, demo at _site/demo/
python3 -m http.server -d _site  # preview the whole site
```

The demo is built for the base path `/demo/`. Set `DEMO_BASE` to build it for another path, for example `DEMO_BASE=/ npm run build` to serve it at a domain root.

`scripts/postbuild.mjs` writes `dist/<route>/index.html` for every page, so clean URLs such as `/demo/admission` and `/demo/portal/fees` work on any static host without rewrite rules. Old links such as `admission.html`, `notice.html?id=3` and `portal/login.html` redirect to the new URLs.

## Deploy

Every push to `master` runs `.github/workflows/pages.yml`, which builds the demo, assembles it with the landing page and publishes it to GitHub Pages at https://shikkha.oorol.com. `dist/` and `_site/` are build output and are not committed.

The custom domain needs a DNS record: `CNAME shikkha → jakaria-istauk.github.io`.

## Contact

Want this for your school or college? [Message the developer on WhatsApp](https://wa.me/8801886160957).

Designed and developed by [Jakaria Istauk](https://jakaria.com.bd).
