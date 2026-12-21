/* After `vite build`: make every clean URL work on a plain static server, and keep old links.
   - dist/<route>/index.html for each site and portal route (no server rewrite rules needed)
   - dist/<old>.html redirects for the pre-React URLs (admission.html, notice.html?id=3, portal/login.html) */
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
/* must match vite.config.ts */
const BASE = process.env.DEMO_BASE ?? '/demo/';
const site = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const portal = fs.readFileSync(path.join(dist, 'portal/index.html'), 'utf8');

/* routes: page ids from src/site/pages.ts (except home and notice) and src/portal/routes.json */
const SITE = [...fs.readFileSync(path.resolve('src/site/pages.ts'), 'utf8').matchAll(/^\s*(?:\{ \.\.\.)?P\('([a-z-]+)'/gm)]
  .map((m) => m[1]).filter((id) => id !== 'home' && id !== 'notice');
const PORTAL = JSON.parse(fs.readFileSync(path.resolve('src/portal/routes.json'), 'utf8'));
const NOTICES = 50; /* notice ids that get their own folder; others still work from /notices/?id= */

function write(rel, html) {
  const f = path.join(dist, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
}
function redirect(to, js) {
  return '<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex">' +
    '<meta http-equiv="refresh" content="0; url=' + to + '"><link rel="canonical" href="' + to + '">' +
    '<script>' + (js || 'location.replace(' + JSON.stringify(to) + ' + location.hash)') + '</script>' +
    '<a href="' + to + '">' + to + '</a>\n';
}

for (const r of SITE) write(r + '/index.html', site);
for (let i = 1; i <= NOTICES; i++) write('notices/' + i + '/index.html', site);
for (const r of PORTAL) write('portal/' + r + '/index.html', portal);

/* old URLs */
for (const r of SITE) write(r + '.html', redirect(BASE + r));
write('notice.html', redirect(BASE + 'notices', "var id=new URLSearchParams(location.search).get('id');location.replace(" + JSON.stringify(BASE + 'notices') + "+(id?'/'+encodeURIComponent(id):''))"));
write('portal/login.html', redirect(BASE + 'portal/login'));

console.log('postbuild: ' + SITE.length + ' site routes, ' + NOTICES + ' notice folders, ' + PORTAL.length + ' portal routes, redirects for old .html links');
