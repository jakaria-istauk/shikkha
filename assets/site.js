/* Shikkha Model College public site: renders the shared header, menu and footer, and runs the
   language, text-size and contrast controls on every page.

   A page marks where the header and footer go with <div id="site-header"></div> and
   <div id="site-footer"></div>, names itself with <body data-page="id">, and puts its
   content in <main id="main">. Text that switches language carries data-en (HTML),
   data-en-label (aria-label), data-en-alt, data-en-title or data-en-ph (placeholder). */
(function () {
  'use strict';
  var root = document.documentElement;
  var CO = { bn: 'শিক্ষা মডেল কলেজ', en: 'Shikkha Model College' };

  /* every page of the site: id, file, Bangla and English name, menu group */
  var PAGES = [
    ['home', 'index.html', 'প্রথম পাতা', 'Home'],
    ['history', 'history.html', 'ইতিহাস', 'History', 'about'],
    ['principal', 'principal.html', 'অধ্যক্ষের বাণী', 'Principal\'s message', 'about'],
    ['governing-body', 'governing-body.html', 'গভর্নিং বডি', 'Governing body', 'about'],
    ['former-principals', 'former-principals.html', 'সাবেক অধ্যক্ষগণ', 'Former principals', 'about'],
    ['infrastructure', 'infrastructure.html', 'অবকাঠামো', 'Infrastructure', 'about'],
    ['departments', 'departments.html', 'বিভাগ ও প্রোগ্রাম', 'Departments &amp; programs', 'academic'],
    ['teachers', 'teachers.html', 'শিক্ষকমণ্ডলী', 'Teachers', 'academic'],
    ['staff', 'staff.html', 'কর্মকর্তা-কর্মচারী', 'Office staff', 'academic'],
    ['routine', 'routine.html', 'ক্লাস রুটিন', 'Class routine', 'academic'],
    ['calendar', 'calendar.html', 'একাডেমিক ক্যালেন্ডার', 'Academic calendar', 'academic'],
    ['syllabus', 'syllabus.html', 'সিলেবাস', 'Syllabus', 'academic'],
    ['admission', 'admission.html', 'ভর্তি', 'Admission'],
    ['notices', 'notices.html', 'নোটিশ', 'Notices'],
    ['results', 'results.html', 'ফলাফল', 'Results'],
    ['citizen-charter', 'citizen-charter.html', 'সেবা প্রদান প্রতিশ্রুতি', 'Citizen charter', 'gov'],
    ['rti', 'rti.html', 'তথ্য অধিকার', 'Right to information', 'gov'],
    ['grs', 'grs.html', 'অভিযোগ প্রতিকার (জিআরএস)', 'Grievance redress (GRS)', 'gov'],
    ['apa', 'apa.html', 'বার্ষিক কর্মসম্পাদন চুক্তি', 'Annual performance agreement', 'gov'],
    ['integrity', 'integrity.html', 'শুদ্ধাচার কৌশল', 'Integrity strategy', 'gov'],
    ['gallery', 'gallery.html', 'গ্যালারি', 'Gallery'],
    ['contact', 'contact.html', 'যোগাযোগ', 'Contact'],
    /* not in the main menu */
    ['fees', 'fees.html', 'ফি পরিশোধ', 'Fee payment', '', 1],
    ['downloads', 'downloads.html', 'ফরম ডাউনলোড', 'Download forms', '', 1],
    ['accessibility', 'accessibility.html', 'অ্যাক্সেসিবিলিটি বিবৃতি', 'Accessibility statement', '', 1],
    ['privacy', 'privacy.html', 'গোপনীয়তা নীতি', 'Privacy policy', '', 1],
    ['sitemap', 'sitemap.html', 'সাইটম্যাপ', 'Sitemap', '', 1],
    ['feedback', 'feedback.html', 'মতামত', 'Feedback', '', 1],
    ['search', 'search.html', 'অনুসন্ধান', 'Search', '', 1],
    ['notice', 'notices.html', 'নোটিশ', 'Notice', '', 2]
  ].map(function (p) { return { id: p[0], href: p[1], bn: p[2], en: p[3], grp: p[4] || '', extra: p[5] || 0 }; });  /* extra 1: footer/sitemap only, 2: hidden */
  var BY = {}; PAGES.forEach(function (p) { BY[p.id] = p; });
  var GROUPS = { about: ['কলেজ সম্পর্কে', 'About'], academic: ['একাডেমিক', 'Academic'], gov: ['সুশাসন', 'Governance'] };
  var MENU = ['home', 'about', 'academic', 'admission', 'notices', 'results', 'gov', 'gallery', 'contact'];
  var FOOT = [['দ্রুত লিংক', 'Quick links', ['admission', 'notices', 'results', 'calendar', 'fees', 'downloads']], ['সুশাসন', 'Governance', ['citizen-charter', 'rti', 'grs', 'apa', 'integrity']], ['সাইট', 'Site', ['contact', 'accessibility', 'privacy', 'sitemap', 'feedback']]];

  var pageId = document.body.getAttribute('data-page') || 'home';
  var page = BY[pageId] || { id: pageId, bn: '', en: '', grp: '' };
  /* a page that is not in the menu (a notice, say) can name its parent */
  var parent = BY[document.body.getAttribute('data-parent')] || null;

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function t(bn, en) { return '<span data-en="' + esc(en) + '">' + bn + '</span>'; }
  function link(id, attrs) {
    var p = BY[id], cur = id === pageId || (parent && parent.id === id);
    return '<a href="' + p.href + '"' + (cur ? ' aria-current="page"' : '') + (attrs || '') + ' data-en="' + esc(p.en) + '">' + p.bn + '</a>';
  }

  /* ---------- header ---------- */
  var ICON = {
    home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    notices: '<path d="M4 4h16v12H5.2L4 17.5z"/><path d="M8 8h8M8 12h5"/>',
    results: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
    admission: '<path d="M12 3 2 8l10 5 10-5-10-5Z"/><path d="M6 10v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>'
  };
  function icon(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + ICON[k] + '</svg>'; }
  function sizeButtons() {
    return '<button type="button" data-size="-1" aria-label="লেখা ছোট করুন" data-en-label="Decrease text size">অ-</button>' +
      '<button type="button" data-size="0" aria-label="স্বাভাবিক লেখা" data-en-label="Default text size">অ</button>' +
      '<button type="button" data-size="1" aria-label="লেখা বড় করুন" data-en-label="Increase text size">অ+</button>';
  }
  /* phones: bottom tab bar, like an app */
  function tabbar() {
    function tab(id, ic) {
      var p = BY[id], cur = id === pageId || (parent && parent.id === id);
      return '<li><a href="' + p.href + '"' + (cur ? ' aria-current="page"' : '') + '>' + icon(ic) + '<span data-en="' + esc(p.en) + '">' + p.bn + '</span></a></li>';
    }
    return '<nav class="tabbar" aria-label="দ্রুত নেভিগেশন" data-en-label="Quick navigation"><ul>' +
      tab('home', 'home') + tab('notices', 'notices') + tab('results', 'results') + tab('admission', 'admission') +
      '<li><button type="button" class="tab-menu" aria-expanded="false" aria-controls="site-nav">' + icon('menu') + '<span data-en="Menu">মেনু</span></button></li></ul></nav>';
  }
  function header() {
    var menu = MENU.map(function (m) {
      if (BY[m]) return '<li>' + link(m) + '</li>';
      var g = GROUPS[m], ids = PAGES.filter(function (p) { return p.grp === m; }).map(function (p) { return p.id; });
      var here = page.grp === m || (parent && parent.grp === m);
      return '<li><button type="button" aria-expanded="false" aria-controls="m-' + m + '"' + (here ? ' class="has-current"' : '') + ' data-en="' + g[1] + '">' + g[0] + '</button>' +
        '<ul class="sub" id="m-' + m + '">' + ids.map(function (id) { return '<li>' + link(id) + '</li>'; }).join('') + '</ul></li>';
    }).join('');
    var isHome = pageId === 'home';
    return '<a class="skip" href="#main" data-en="Skip to main content">মূল বিষয়বস্তুতে যান</a>' +
      '<div class="proto" role="note" data-en="Prototype with sample data and stock photos — not the official website.">প্রোটোটাইপ — নমুনা তথ্য ও স্টক ছবি ব্যবহৃত; এটি অফিসিয়াল ওয়েবসাইট নয়।</div>' +
      '<div class="topbar"><div class="wrap"><div><span data-en="Today:">আজ:</span> <time id="today"></time></div>' +
      '<div class="tools" role="group" aria-label="অ্যাক্সেসিবিলিটি সরঞ্জাম" data-en-label="Accessibility tools">' + sizeButtons() +
      '<span class="sep" aria-hidden="true"></span><button type="button" id="contrast" class="js-contrast" aria-pressed="false" data-en="High contrast">উচ্চ কনট্রাস্ট</button>' +
      '<span class="sep" aria-hidden="true"></span><a href="portal/login.html" class="portal-link" data-en="Staff &amp;amp; student portal">পোর্টাল লগইন</a>' +
      '<span class="sep" aria-hidden="true"></span><button type="button" id="lang" class="js-lang" lang="en" aria-label="Switch to English">English</button></div></div></div>' +
      '<header class="masthead"><div class="wrap"><a class="brand" href="index.html"><div class="logo" aria-hidden="true">শ</div><div>' +
      (isHome ? '<h1 class="brand-name" data-en="Shikkha Model College">শিক্ষা মডেল কলেজ</h1>' : '<p class="brand-name" data-en="Shikkha Model College">শিক্ষা মডেল কলেজ</p>') +
      '<p><span data-en="Pallabi, Mirpur, Dhaka-1216">পল্লবী, মিরপুর, ঢাকা-১২১৬</span> · <span data-en="EIIN:">ইআইআইএন:</span> <span class="ph" data-en="108742">১০৮৭৪২</span> · <span data-en="Est.">স্থাপিত:</span> <span class="ph" data-en="1995">১৯৯৫</span></p></div></a>' +
      '<div class="appbar-actions"><button type="button" class="ab-btn" id="ab-search" aria-expanded="false" aria-controls="site-search" aria-label="খুঁজুন" data-en-label="Search">' + icon('search') + '</button>' +
      '<button type="button" class="ab-btn ab-lang js-lang" lang="en" aria-label="Switch to English">EN</button></div>' +
      '<form class="search" id="site-search" role="search" action="search.html" method="get"><label for="q" class="sr-only" data-en="Search the site">সাইটে খুঁজুন</label>' +
      '<input id="q" name="q" type="search" required placeholder="খুঁজুন…" data-en-ph="Search…"><button type="submit" data-en="Search">খুঁজুন</button></form></div></header>' +
      '<nav class="site-nav" id="site-nav" aria-label="প্রধান মেনু" data-en-label="Main menu"><div class="wrap">' +
      '<div class="drawer-head"><span class="drawer-title" data-en="Menu">মেনু</span><button type="button" class="ab-btn drawer-close" aria-label="মেনু বন্ধ করুন" data-en-label="Close menu">' + icon('close') + '</button></div>' +
      '<button class="menu-toggle" aria-expanded="false" aria-controls="menu" data-en="☰ Menu">☰ মেনু</button>' +
      '<ul class="menu" id="menu">' + menu + '</ul>' +
      '<div class="drawer-tools"><p class="drawer-label" data-en="Text size &amp;amp; display">লেখার আকার ও প্রদর্শন</p>' +
      '<div class="tools" role="group" aria-label="অ্যাক্সেসিবিলিটি সরঞ্জাম" data-en-label="Accessibility tools">' + sizeButtons() +
      '<button type="button" class="js-contrast" aria-pressed="false" data-en="High contrast">উচ্চ কনট্রাস্ট</button></div>' +
      '<a href="portal/login.html" class="portal-link" data-en="Staff &amp;amp; student portal">পোর্টাল লগইন</a></div>' +
      '</div></nav>' + tabbar();
  }

  /* ---------- footer ---------- */
  function footer() {
    function col(c) { return '<div><h2 data-en="' + c[1] + '">' + c[0] + '</h2><ul>' + c[2].map(function (id) { return '<li>' + link(id) + '</li>'; }).join('') + '</ul></div>'; }
    return '<footer class="site-footer"><div class="wrap foot-grid">' +
      '<div><h2 data-en="Shikkha Model College">শিক্ষা মডেল কলেজ</h2><p style="margin:0" data-en="Pallabi, Mirpur, Dhaka-1216">পল্লবী, মিরপুর, ঢাকা-১২১৬</p>' +
      '<p style="margin:6px 0 0"><span data-en="EIIN:">ইআইআইএন:</span> <span class="ph" data-en="108742">১০৮৭৪২</span> · <span data-en="College code:">কলেজ কোড:</span> <span class="ph" data-en="1186">১১৮৬</span></p></div>' +
      FOOT.map(col).join('') +
      '</div><div class="foot-bottom"><div class="wrap">' +
      '<span data-en="© 2026 Shikkha Model College. All rights reserved.">© ২০২৬ শিক্ষা মডেল কলেজ। সর্বস্বত্ব সংরক্ষিত।</span>' +
      '<a href="images/CREDITS.md" data-en="Photo credits: Wikimedia Commons">ছবি কৃতজ্ঞতা: উইকিমিডিয়া কমন্স</a>' +
      '<span><span data-en="Last updated:">সর্বশেষ হালনাগাদ:</span> <time datetime="2026-12-09" data-en="9 Dec 2026">৯ ডিসেম্বর ২০২৬</time></span></div></div></footer>';
  }

  /* ---------- inner page frame: breadcrumb, title, section menu ---------- */
  function frame() {
    var main = document.getElementById('main');
    if (pageId === 'home' || !main) return;
    main.classList.add('inner');
    var lead = main.querySelector(':scope > .lead');
    var trail = '<li><a href="index.html" data-en="Home">প্রথম পাতা</a></li>';
    var grp = page.grp || (parent && parent.grp);
    if (grp) trail += '<li>' + t(GROUPS[grp][0], GROUPS[grp][1]) + '</li>';
    if (parent) trail += '<li>' + link(parent.id) + '</li>';
    trail += '<li aria-current="page" id="crumb-cur" data-en="' + esc(page.en) + '">' + page.bn + '</li>';
    var head = document.createElement('div');
    head.className = 'page-head';
    head.innerHTML = '<div class="wrap"><nav class="crumbs" aria-label="অবস্থান" data-en-label="Breadcrumb"><ol>' + trail + '</ol></nav>' +
      '<h1 id="page-title" data-en="' + esc(page.en) + '">' + page.bn + '</h1></div>';
    if (lead) head.firstChild.appendChild(lead);
    var body = document.createElement('div');
    body.className = 'page-body';
    while (main.firstChild) body.appendChild(main.firstChild);
    var side = '', sib = grp ? PAGES.filter(function (p) { return p.grp === grp; }) : null;
    if (sib && document.body.getAttribute('data-side') !== 'off') {
      side = '<aside class="side-nav card" aria-labelledby="side-h"><h2 id="side-h" data-en="' + GROUPS[grp][1] + '">' + GROUPS[grp][0] + '</h2><ul>' +
        sib.map(function (p) { return '<li>' + link(p.id) + '</li>'; }).join('') + '</ul></aside>';
    }
    var grid = document.createElement('div');
    grid.className = 'wrap page-grid' + (side ? '' : ' full');
    grid.appendChild(body);
    if (side) grid.insertAdjacentHTML('beforeend', side);
    main.appendChild(head); main.appendChild(grid);
  }

  /* ---------- language ---------- */
  var listeners = [];
  function lang() { return root.lang === 'en' ? 'en' : 'bn'; }
  function swap(scope, en) {
    scope = scope || document;
    scope.querySelectorAll('[data-en]').forEach(function (el) {
      if (el.dataset.bn === undefined) el.dataset.bn = el.innerHTML;
      el.innerHTML = en ? el.dataset.en : el.dataset.bn;
    });
    scope.querySelectorAll('[data-en-label]').forEach(function (el) {
      if (el.dataset.bnLabel === undefined) el.dataset.bnLabel = el.getAttribute('aria-label');
      el.setAttribute('aria-label', en ? el.dataset.enLabel : el.dataset.bnLabel);
    });
    [['enAlt', 'alt'], ['enTitle', 'title']].forEach(function (p) {
      var attr = 'data-' + p[0].replace(/[A-Z]/g, function (c) { return '-' + c.toLowerCase(); });
      scope.querySelectorAll('[' + attr + ']').forEach(function (el) {
        var k = 'bn_' + p[1];
        if (el.dataset[k] === undefined) el.dataset[k] = el.getAttribute(p[1]);
        el.setAttribute(p[1], en ? el.dataset[p[0]] : el.dataset[k]);
      });
    });
    scope.querySelectorAll('[data-en-ph]').forEach(function (el) {
      if (el.dataset.bnPh === undefined) el.dataset.bnPh = el.placeholder;
      el.placeholder = en ? el.dataset.enPh : el.dataset.bnPh;
    });
  }
  function setTitle() {
    var en = lang() === 'en', h1 = document.getElementById('page-title');
    var name = h1 ? h1.textContent : '';
    document.title = pageId === 'home' ? (en ? 'Shikkha Model College' : 'শিক্ষা মডেল কলেজ | Shikkha Model College') : name + ' | ' + (en ? CO.en : CO.bn);
  }
  function applyLang(l) {
    var en = l === 'en';
    root.lang = en ? 'en' : 'bn';
    swap(document, en);
    document.querySelectorAll('.js-lang').forEach(function (b) {
      b.textContent = b.classList.contains('ab-lang') ? (en ? 'বাং' : 'EN') : en ? 'বাংলা' : 'English';
      b.lang = en ? 'bn' : 'en';
      b.setAttribute('aria-label', en ? 'বাংলায় দেখুন' : 'Switch to English');
    });
    renderDate(); setTitle();
    listeners.forEach(function (f) { f(root.lang); });
  }
  function renderDate() {
    var el = document.getElementById('today'), d = new Date();
    el.dateTime = d.toISOString().slice(0, 10);
    el.textContent = d.toLocaleDateString(lang() === 'en' ? 'en-GB' : 'bn-BD', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }

  /* ---------- controls ---------- */
  function controls() {
    var sizes = [87.5, 100, 112.5, 125, 137.5], idx = +(store('pc-size') || 1);
    if (!(idx >= 0 && idx < sizes.length)) idx = 1;
    function applySize() { root.style.fontSize = sizes[idx] + '%'; }
    document.querySelectorAll('[data-size]').forEach(function (b) {
      b.addEventListener('click', function () {
        var s = +b.dataset.size;
        idx = s === 0 ? 1 : Math.min(sizes.length - 1, Math.max(0, idx + s));
        store('pc-size', idx); applySize();
      });
    });
    var hcs = document.querySelectorAll('.js-contrast');
    function applyHc(on) { root.classList.toggle('hc', on); hcs.forEach(function (b) { b.setAttribute('aria-pressed', on); }); }
    hcs.forEach(function (b) { b.addEventListener('click', function () { var on = !root.classList.contains('hc'); applyHc(on); store('pc-hc', on ? '1' : '0'); }); });
    document.querySelectorAll('.js-lang').forEach(function (b) { b.addEventListener('click', function () { var l = lang() === 'en' ? 'bn' : 'en'; store('pc-lang', l); applyLang(l); }); });

    /* phones: search opens from the app bar; the menu is a full-screen drawer */
    var sBtn = document.getElementById('ab-search'), sForm = document.getElementById('site-search');
    sBtn.addEventListener('click', function () {
      var o = sForm.classList.toggle('open'); sBtn.setAttribute('aria-expanded', o);
      if (o) document.getElementById('q').focus();
    });
    var nav = document.getElementById('site-nav'), tabMenu = document.querySelector('.tab-menu');
    function setDrawer(open) {
      nav.classList.toggle('open', open); document.body.classList.toggle('drawer-open', open);
      tabMenu.setAttribute('aria-expanded', open);
      Array.prototype.forEach.call(document.body.children, function (el) { if (el !== nav && el.tagName !== 'SCRIPT') el.inert = open; });
      if (open) nav.querySelector('.drawer-close').focus(); else tabMenu.focus();
    }
    tabMenu.addEventListener('click', function () { setDrawer(true); });
    nav.querySelector('.drawer-close').addEventListener('click', function () { setDrawer(false); });
    nav.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open') && !nav.querySelector('.sub.open')) { e.stopPropagation(); setDrawer(false); } });
    var phone = window.matchMedia('(max-width: 760px)');
    (phone.addEventListener ? phone.addEventListener.bind(phone, 'change') : phone.addListener.bind(phone))(function (m) { if (!m.matches && nav.classList.contains('open')) setDrawer(false); });

    var toggle = document.querySelector('.menu-toggle'), menu = document.getElementById('menu');
    toggle.addEventListener('click', function () { var o = menu.classList.toggle('open'); toggle.setAttribute('aria-expanded', o); });
    var subBtns = document.querySelectorAll('.menu>li>button');
    function closeAll(except) { subBtns.forEach(function (b) { if (b !== except) { b.setAttribute('aria-expanded', 'false'); document.getElementById(b.getAttribute('aria-controls')).classList.remove('open'); } }); }
    subBtns.forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var sub = document.getElementById(b.getAttribute('aria-controls'));
        var o = !sub.classList.contains('open'); closeAll(b);
        sub.classList.toggle('open', o); b.setAttribute('aria-expanded', o);
      });
    });
    document.addEventListener('click', function () { closeAll(); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      var open = document.querySelector('.menu>li>button[aria-expanded="true"]');
      closeAll(); if (open) open.focus();
    });
    applySize();
    applyHc(store('pc-hc') === '1');
  }

  /* ---------- helpers for page scripts ---------- */
  var BN_DIGITS = '০১২৩৪৫৬৭৮৯';
  window.PCSite = {
    pages: PAGES, page: page, esc: esc, t: t,
    lang: lang,
    /* call after adding content with data-en attributes */
    refresh: function (scope) { swap(scope, lang() === 'en'); setTitle(); },
    onLang: function (f) { listeners.push(f); },
    bnNum: function (s) { return String(s).replace(/\d/g, function (d) { return BN_DIGITS[d]; }); },
    /* both spellings of a number: bn digits and Latin digits */
    num: function (s) { return '<span data-en="' + esc(s) + '">' + window.PCSite.bnNum(s) + '</span>'; },
    setTitle: function (bn, en) {
      var h1 = document.getElementById('page-title'), cur = document.getElementById('crumb-cur');
      [h1, cur].forEach(function (el) { if (!el) return; el.dataset.en = en; el.dataset.bn = bn; el.innerHTML = lang() === 'en' ? en : bn; });
      setTitle();
    }
  };

  /* ---------- boot ---------- */
  var hd = document.getElementById('site-header'), ft = document.getElementById('site-footer');
  if (hd) hd.outerHTML = header();
  if (ft) ft.outerHTML = footer();
  frame();
  controls();
  if (pageId === 'search') { try { document.getElementById('q').value = new URLSearchParams(location.search).get('q') || ''; } catch (e) { /* old browser */ } }
  applyLang(store('pc-lang') === 'en' ? 'en' : 'bn');
})();
