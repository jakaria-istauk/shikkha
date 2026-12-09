/* Site search: fetches every page listed in site.js, reads its text in both languages, and
   matches every word typed. Published notices come from the portal data. Nothing leaves the
   browser except requests for this site's own pages. */
(function () {
  'use strict';
  var S = window.PCSite, esc = S.esc, out = document.getElementById('app');
  var q = (new URLSearchParams(location.search).get('q') || '').trim();
  var C = window.PCCollege;
  function bi(bn, en, tag, attrs) { tag = tag || 'span'; return '<' + tag + (attrs || '') + ' data-en="' + esc(en) + '">' + bn + '</' + tag + '>'; }
  if (!q) {
    out.innerHTML = bi('উপরের খোঁজার ঘরে কিছু লিখে খুঁজুন, যেমন “ভর্তি”, “ফি” বা “রুটিন”।', 'Type in the search box above, for example “admission”, “fee” or “routine”.', 'p');
    S.refresh(out); return;
  }
  out.innerHTML = bi('খোঁজা হচ্ছে…', 'Searching…', 'p', ' role="status" id="sstat"');
  S.refresh(out);
  var words = q.toLowerCase().split(/\s+/).filter(Boolean);
  function textOf(doc) {
    var main = doc.getElementById('main'); if (!main) return { bn: '', en: '' };
    main.querySelectorAll('script,style').forEach(function (x) { x.remove(); });
    var en = Array.prototype.map.call(main.querySelectorAll('[data-en]'), function (el) { return el.getAttribute('data-en').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&'); }).join(' ');
    var tw = doc.createTreeWalker(main, NodeFilter.SHOW_TEXT), bits = [], n;
    while ((n = tw.nextNode())) bits.push(n.nodeValue);
    return { bn: bits.join(' ').replace(/\s+/g, ' '), en: en.replace(/\s+/g, ' ') };
  }
  function snippet(text) {
    var low = text.toLowerCase(), i = -1;
    words.some(function (w) { i = low.indexOf(w); return i > -1; });
    if (i < 0) return '';
    var a = Math.max(0, i - 70), e = Math.min(text.length, i + 110);
    if (a) { var sp = text.indexOf(' ', a); a = sp > -1 && sp < i ? sp + 1 : a; }
    var sp2 = text.lastIndexOf(' ', e); if (e < text.length && sp2 > i) e = sp2;
    var s = (a ? '…' : '') + text.slice(a, e).trim() + (e < text.length ? '…' : '');
    var h = esc(s);
    words.forEach(function (w) { if (w.length > 1) h = h.replace(new RegExp('(' + esc(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); });
    return h;
  }
  function hit(text) { var low = text.toLowerCase(); return words.every(function (w) { return low.indexOf(w) > -1; }); }
  var pages = S.pages.filter(function (p) { return p.extra !== 2 && p.id !== 'search' && p.href.indexOf('#') < 0; });
  Promise.all(pages.map(function (p) {
    return fetch(p.href).then(function (r) { return r.ok ? r.text() : ''; }).catch(function () { return ''; }).then(function (html) {
      var t = html ? textOf(new DOMParser().parseFromString(html, 'text/html')) : { bn: '', en: '' };
      var name = p.bn + ' ' + p.en.replace(/&amp;/g, '&');
      return { p: p, bn: t.bn, en: t.en, score: (hit(name) ? 10 : 0) + (hit(t.bn) ? 2 : 0) + (hit(t.en) ? 2 : 0) };
    });
  })).then(function (res) {
    var found = res.filter(function (r) { return r.score > 0; }).sort(function (a, b) { return b.score - a.score; });
    var notes = (C ? C.published() : []).filter(function (n) { return hit((n.titleBn || '') + ' ' + n.title + ' ' + (n.bodyBn || []).join(' ') + ' ' + (n.body || []).join(' ')); });
    var total = found.length + notes.length;
    out.innerHTML = bi('“' + esc(q) + '” খুঁজে ' + S.bnNum(total) + 'টি ফল পাওয়া গেছে', total + ' result' + (total === 1 ? '' : 's') + ' for “' + esc(q) + '”', 'p', ' role="status" class="n-count"') +
      (total ? '<ol class="results-list">' +
        found.map(function (r) {
          return '<li class="box"><h2><a href="' + r.p.href + '" data-en="' + esc(r.p.en) + '">' + r.p.bn + '</a></h2>' +
            '<p class="snip" data-en="' + esc(snippet(r.en) || snippet(r.bn)) + '">' + (snippet(r.bn) || snippet(r.en)) + '</p></li>';
        }).join('') +
        notes.map(function (n) {
          var t = C.title(n);
          return '<li class="box"><h2><a href="notice.html?id=' + encodeURIComponent(n.id) + '" data-en="' + esc(t.en) + '">' + t.bn + '</a></h2>' + bi('নোটিশ', 'Notice', 'p', ' class="snip"') + '</li>';
        }).join('') + '</ol>' :
        '<div class="callout">' + bi('কিছু পাওয়া যায়নি। অন্য শব্দ দিয়ে চেষ্টা করুন অথবা <a href="sitemap.html">সাইটম্যাপ</a> দেখুন।', 'Nothing found. Try other words or see the <a href="sitemap.html">sitemap</a>.', 'p', ' style="margin:0"') + '</div>');
    S.refresh(out);
  });
})();
