#!/bin/sh
# Put the landing page and the built demo together for GitHub Pages:
#   _site/          landing page (root of shikkha.oorol.com)
#   _site/demo/     website and portal demo (dist/)
set -e
rm -rf _site
mkdir -p _site
cp -R landing/. _site/
cp -R dist _site/demo
# unknown addresses under /demo/ load the demo (it shows its home page); others go to the landing page
cat > _site/404.html <<'HTML'
<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Page not found · Shikkha</title>
<script>var p=location.pathname;location.replace(p.indexOf('/demo/portal')===0?'/demo/portal/login':p.indexOf('/demo/')===0?'/demo/':'/');</script>
<p>Page not found. <a href="/">Go to the home page</a>.</p>
HTML
echo "assembled _site/"
