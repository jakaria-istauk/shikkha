/* Shikkha Model College portal prototype. Single-page app with hash routes; data lives in localStorage. */
(function () {
  'use strict';
  var SEED = window.PC_SEED, SH = window.PCShared;
  var KEY = SH.KEY;

  /* ---------- storage & session ---------- */
  var clone = SH.clone;
  var DB = SH.load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { /* not persisted */ } }

  var ROLES = {
    admin: { label: 'Principal (Admin)', name: 'Prof. Md. Abdul Karim' },
    accountant: { label: 'Accountant', name: 'Md. Habibur Rahman' },
    teacher: { label: 'Teacher', name: 'Mst. Nasrin Akter' },
    student: { label: 'Student', name: '' }
  };
  var session = (function () {
    var q = new URLSearchParams(location.search), s = null;
    /* "keep me signed in" keeps the session in localStorage (survives closing the browser);
       otherwise it lives in sessionStorage until the tab or browser is closed */
    if (q.get('as') && ROLES[q.get('as')]) {
      s = { role: q.get('as'), sid: q.get('sid') || '' };
      try {
        localStorage.removeItem('pc-session'); sessionStorage.removeItem('pc-session');
        (q.get('keep') === '1' ? localStorage : sessionStorage).setItem('pc-session', JSON.stringify(s));
      } catch (e) { /* ignore */ }
      history.replaceState(null, '', location.pathname + location.hash);
      return s;
    }
    try { s = JSON.parse(sessionStorage.getItem('pc-session')) || JSON.parse(localStorage.getItem('pc-session')); } catch (e) { /* ignore */ }
    return s && ROLES[s.role] ? s : null;
  })();
  if (!session) { location.replace('login.html'); return; }
  if (session.role === 'student') {
    var me = DB.students.filter(function (x) { return x.id === session.sid; })[0] || DB.students[0];
    session.sid = me.id; ROLES.student.name = me.name;
  }

  /* ---------- helpers ---------- */
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  function h(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tk(n) { return '৳ ' + Math.round(n).toLocaleString('en-IN'); }
  function tkShort(n) { return n >= 1e5 ? '৳' + (n / 1e5).toFixed(n >= 1e6 ? 0 : 1) + 'L' : n >= 1e3 ? '৳' + Math.round(n / 1e3) + 'k' : '৳' + n; }
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function dt(iso) { var p = iso.split('-'); return +p[2] + ' ' + MON[+p[1] - 1] + ' ' + p[0]; }
  function fyMonth(iso) { var p = iso.split('-'); return (+p[1] + 5) % 12; } /* July = 0 */
  function sum(a, f) { return a.reduce(function (t, x) { return t + (f ? f(x) : x); }, 0); }
  function uniq(a) { return a.filter(function (x, i) { return a.indexOf(x) === i; }); }
  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }
  function toast(msg) { var t = $('#toast'); t.textContent = msg; t.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(function () { t.style.display = 'none'; }, 2600); }
  function csv(name, rows) {
    var text = rows.map(function (r) { return r.map(function (c) { c = String(c == null ? '' : c); return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(','); }).join('\n');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + text], { type: 'text/csv' }));
    a.download = name; document.body.appendChild(a); a.click(); a.remove();
  }
  function printDoc(html) {
    $('#print-area').innerHTML = html;
    document.body.classList.add('printing');
    setTimeout(function () { window.print(); document.body.classList.remove('printing'); }, 50);
  }

  /* ---------- grading (HSC, Bangladesh): rules live in shared.js ---------- */
  var ABSENT = SH.ABSENT, grade = SH.grade;
  function result(s) { return SH.result(DB, s); }

  /* ---------- money ---------- */
  function counted(t) { return t.type === 'income' || t.status === 'Approved'; }
  /* Contra vouchers (type "contra") move money from one of the college's accounts to another.
     They change both accounts' balances but are neither income nor expense. */
  function flow(t, acc) {
    if (t.type === 'contra') return t.to === acc ? t.amount : t.from === acc ? -t.amount : 0;
    return t.account !== acc ? 0 : t.type === 'income' ? t.amount : -t.amount;
  }
  function balances() {
    var b = {};
    Object.keys(DB.opening).forEach(function (k) { b[k] = { opening: DB.opening[k], inc: 0, exp: 0, tin: 0, tout: 0 }; });
    DB.txns.forEach(function (t) {
      if (!counted(t)) return;
      if (t.type === 'contra') { b[t.from].tout += t.amount; b[t.to].tin += t.amount; }
      else b[t.account][t.type === 'income' ? 'inc' : 'exp'] += t.amount;
    });
    Object.keys(b).forEach(function (k) { b[k].closing = b[k].opening + b[k].inc - b[k].exp + b[k].tin - b[k].tout; });
    return b;
  }
  function monthly() {
    var inc = [0, 0, 0, 0, 0, 0], exp = [0, 0, 0, 0, 0, 0];
    DB.txns.forEach(function (t) { if (!counted(t) || t.type === 'contra') return; var m = fyMonth(t.date); if (m > 5) return; (t.type === 'income' ? inc : exp)[m] += t.amount; });
    return { inc: inc, exp: exp };
  }
  var CUR = fyMonth(DB.today);
  function dueMonths(s) { return Math.max(0, CUR - s.paidThrough); }
  function feeStatus(s) { var d = dueMonths(s); return d === 0 ? ['Paid', 'good'] : d === 1 ? ['1 month due', 'warn'] : [d + ' months due', 'bad']; }
  var ACCT = { Cash: 'Cash in hand', Bank: 'Sonali Bank, Pallabi branch', Mobile: 'bKash / Nagad merchant' };
  var ACCT_SHORT = { Cash: 'Cash', Bank: 'Bank', Mobile: 'bKash/Nagad' };
  var INC_HEADS = ['Tuition fee', 'Admission fee', 'Session charge', 'Exam fee', 'Form fill-up', 'Govt. grant', 'Other income'];
  var EXP_HEADS = ['Salary', 'Utilities', 'Maintenance', 'Exam expenses', 'Board fees', 'Stationery & printing', 'Events', 'Other expense'];

  /* ---------- charts ---------- */
  function niceMax(v) {
    var p = Math.pow(10, Math.floor(Math.log10(v || 1))), f = v / p;
    var steps = [1, 1.2, 1.6, 2, 2.4, 3, 4, 5, 6, 8, 10];   /* each divides cleanly into 4 ticks */
    for (var i = 0; i < steps.length; i++) if (f <= steps[i]) return steps[i] * p;
    return 10 * p;
  }
  function barPath(x, y, w, hgt, r) {
    r = Math.min(r, w / 2, hgt); if (hgt <= 0) return '';
    return 'M' + x + ',' + (y + hgt) + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + hgt) + 'Z';
  }
  function barChart(el, o) {
    var W = 640, H = o.height || 240, pl = 52, pr = 8, pt = 10, pb = 26;
    var all = [].concat.apply([], o.series.map(function (s) { return s.values; }));
    var max = niceMax(Math.max.apply(null, all.concat([1]))), ih = H - pt - pb, gw = (W - pl - pr) / o.cats.length;
    var ns = o.series.length, bw = Math.min(30, (gw * 0.62 - (ns - 1) * 2) / ns), y = function (v) { return pt + ih - (v / max) * ih; };
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + h(o.label) + '">';
    for (var i = 0; i <= 4; i++) {
      var v = max * i / 4, yy = y(v);
      svg += '<line class="grid-line" x1="' + pl + '" x2="' + (W - pr) + '" y1="' + yy + '" y2="' + yy + '"/><text class="axis" x="' + (pl - 8) + '" y="' + (yy + 4) + '" text-anchor="end">' + (o.short || String)(v) + '</text>';
    }
    o.cats.forEach(function (c, ci) {
      var gx = pl + gw * ci + (gw - (bw * ns + (ns - 1) * 2)) / 2;
      o.series.forEach(function (s, si) {
        var v = s.values[ci], yy = y(v);
        svg += '<path class="mark" d="' + barPath(gx + si * (bw + 2), yy, bw, pt + ih - yy, 4) + '" fill="' + s.color + '"/>';
      });
      svg += '<text class="axis" x="' + (pl + gw * ci + gw / 2) + '" y="' + (H - 8) + '" text-anchor="middle">' + h(c) + '</text>';
      svg += '<rect class="hit" data-i="' + ci + '" x="' + (pl + gw * ci) + '" y="' + pt + '" width="' + gw + '" height="' + ih + '" tabindex="0" aria-label="' + h(c + ': ' + o.series.map(function (s) { return s.name + ' ' + o.fmt(s.values[ci]); }).join(', ')) + '"/>';
    });
    svg += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + (pt + ih) + '" y2="' + (pt + ih) + '" stroke="#b9c4bf"/></svg>';
    var legend = ns > 1 ? '<div class="legend">' + o.series.map(function (s) { return '<span><i style="background:' + s.color + '"></i>' + h(s.name) + '</span>'; }).join('') + '</div>' : '';
    el.innerHTML = legend + '<div class="chart">' + svg + '<div class="tip"></div></div>';
    var box = $('.chart', el), tip = $('.tip', el), sv = $('svg', el);
    function show(e) {
      var ci = +e.target.getAttribute('data-i'), sc = sv.clientWidth / W;
      var top = Math.min.apply(null, o.series.map(function (s) { return y(s.values[ci]); }));
      tip.innerHTML = '<b>' + h(o.tipTitle ? o.tipTitle(ci) : o.cats[ci]) + '</b>' + o.series.map(function (s) { return '<div><i style="background:' + s.color + '"></i>' + h(s.name) + ': ' + o.fmt(s.values[ci]) + '</div>'; }).join('') + (o.tipExtra ? o.tipExtra(ci) : '');
      tip.style.left = Math.max(70, Math.min(sv.clientWidth - 70, (pl + gw * ci + gw / 2) * sc)) + 'px';
      tip.style.top = (top * sc) + 'px'; tip.style.display = 'block';
    }
    function hide() { tip.style.display = 'none'; }
    $$('rect.hit', box).forEach(function (r) { r.addEventListener('mouseenter', show); r.addEventListener('focus', show); r.addEventListener('mouseleave', hide); r.addEventListener('blur', hide); });
  }
  function hbars(items, color, fmt) {
    var max = Math.max.apply(null, items.map(function (i) { return i.value; }).concat([1]));
    if (!items.length) return '<div class="empty">No data for this filter.</div>';
    return '<div class="hb">' + items.map(function (i) {
      return '<div class="hb-row"><span class="hb-l">' + h(i.label) + '</span><span class="hb-track"><span class="hb-bar" style="width:' + Math.max(1.5, i.value / max * 100) + '%;background:' + color + '"></span></span><span class="hb-v num">' + fmt(i.value) + '</span></div>';
    }).join('') + '</div>';
  }

  /* ---------- icons & nav ---------- */
  var I = {
    dash: '<path d="M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z"/>',
    students: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.4"/><path d="M15.6 14.6c3 .1 5.4 1.9 5.4 5"/>',
    results: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
    fees: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
    income: '<path d="M12 19V5M5 12l7-7 7 7"/>',
    expense: '<path d="M12 5v14M19 12l-7 7-7-7"/>',
    accounts: '<path d="M4 4h16v16H4z"/><path d="M4 9h16M9 9v11"/>',
    notices: '<path d="M4 4h16v12H5.2L4 17.5z"/><path d="M8 8h8M8 12h5"/>',
    me: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>'
  };
  function icon(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[k] + '</svg>'; }

  var PAGES = {
    dashboard: { title: 'Dashboard', grp: 'Overview', icon: 'dash', roles: ['admin', 'accountant', 'teacher'] },
    me: { title: 'My dashboard', grp: 'Overview', icon: 'me', roles: ['student'] },
    students: { title: 'Students', grp: 'Academic', icon: 'students', roles: ['admin', 'accountant', 'teacher'] },
    results: { title: 'Result sheet', grp: 'Academic', icon: 'results', roles: ['admin', 'teacher'] },
    notices: { title: 'Notices', grp: 'Academic', icon: 'notices', roles: ['admin', 'teacher'] },
    fees: { title: 'Fee collection', grp: 'Finance', icon: 'fees', roles: ['admin', 'accountant'] },
    income: { title: 'Income', grp: 'Finance', icon: 'income', roles: ['admin', 'accountant'] },
    expense: { title: 'Expense', grp: 'Finance', icon: 'expense', roles: ['admin', 'accountant'] },
    accounts: { title: 'Accounts', grp: 'Finance', icon: 'accounts', roles: ['admin', 'accountant'] }
  };
  function allowed(p) { return PAGES[p] && PAGES[p].roles.indexOf(session.role) > -1; }

  /* phones: a bottom tab bar with the role's main pages; "More" opens the full menu */
  var TABS = { admin: ['dashboard', 'students', 'fees', 'accounts'], accountant: ['dashboard', 'fees', 'expense', 'accounts'], teacher: ['dashboard', 'students', 'results', 'notices'], student: ['me'] };
  var SHORT = { dashboard: 'Home', me: 'Home', students: 'Students', results: 'Results', notices: 'Notices', fees: 'Fees', income: 'Income', expense: 'Expense', accounts: 'Accounts' };
  function tabbar() {
    var more = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>';
    return '<nav class="ptabs" aria-label="Quick navigation"><ul>' + TABS[session.role].filter(allowed).map(function (k) {
      return '<li><a href="#' + k + '" data-page="' + k + '">' + icon(PAGES[k].icon) + '<span>' + SHORT[k] + '</span></a></li>';
    }).join('') + '<li><button type="button" id="tab-more" aria-controls="side" aria-expanded="false">' + more + '<span>More</span></button></li></ul></nav>';
  }
  var sideOpener = null;
  function sideMenu(open, opener) {
    var side = $('#side'), was = side.classList.contains('open');
    side.classList.toggle('open', open); $('#sideback').hidden = !open;
    ['#burger', '#tab-more'].forEach(function (id) { $(id).setAttribute('aria-expanded', open); });
    if (open) { sideOpener = opener || null; var cur = $('.side a.nav[aria-current]') || $('.side a.nav'); if (cur) cur.focus(); }
    else if (was && sideOpener && document.activeElement && side.contains(document.activeElement)) sideOpener.focus();
  }
  /* phones: each table cell carries its column name, so CSS can show rows as cards */
  function labelTables() {
    function label(root) {
      $$('table', root).forEach(function (t) {
        if (t.closest('.marks,.doc,#print-area')) return;
        var heads = $$('thead th', t).map(function (th) { return th.textContent.trim(); });
        if (!heads.length) return;
        t.classList.add('cards');
        $$('tbody tr, tfoot tr', t).forEach(function (tr) {
          var col = 0;
          Array.prototype.forEach.call(tr.cells, function (td) { if (!td.hasAttribute('data-label')) td.setAttribute('data-label', td.colSpan > 1 ? '' : heads[col] || ''); col += td.colSpan || 1; });
        });
      });
    }
    var c = $('#content'), pending = false;
    new MutationObserver(function () { if (pending) return; pending = true; Promise.resolve().then(function () { pending = false; label(c); }); }).observe(c, { childList: true, subtree: true });
  }
  function shell() {
    var role = ROLES[session.role], groups = [];
    Object.keys(PAGES).forEach(function (k) { if (allowed(k) && groups.indexOf(PAGES[k].grp) < 0) groups.push(PAGES[k].grp); });
    var nav = groups.map(function (g) {
      return '<div class="grp">' + g + '</div>' + Object.keys(PAGES).filter(function (k) { return allowed(k) && PAGES[k].grp === g; }).map(function (k) {
        return '<a class="nav" href="#' + k + '" data-page="' + k + '">' + icon(PAGES[k].icon) + PAGES[k].title + '</a>';
      }).join('');
    }).join('');
    var initials = role.name.replace(/^(Prof\.|Md\.|Mst\.)\s*/g, '').replace(/^(Md\.|Mst\.)\s*/, '').split(' ').map(function (w) { return w[0]; }).slice(0, 2).join('');
    document.body.insertAdjacentHTML('afterbegin',
      '<a class="sr-only" href="#content">Skip to content</a>' +
      '<div class="app"><aside class="side" id="side" aria-label="Portal navigation">' +
      '<a class="brand" href="../index.html"><span class="logo" aria-hidden="true">শ</span><span><b>Shikkha Model College</b><small>Management portal</small></span></a>' +
      '<nav>' + nav + '</nav>' +
      '<div class="foot"><div class="muted" style="color:#9fbab0">FY ' + DB.fy + ' · sample data</div><a href="#" id="reset">Reset demo data</a> · <a href="login.html" id="logout">Log out</a></div></aside>' +
      '<div><header class="top"><button class="burger" id="burger" aria-controls="side" aria-expanded="false" aria-label="Open menu">☰</button>' +
      '<h1 id="title"></h1><div class="user"><span class="av" aria-hidden="true">' + h(initials) + '</span><div><b>' + h(role.name) + '</b><small>' + role.label + '</small></div></div></header>' +
      '<main class="content" id="content" tabindex="-1"></main></div></div>' + tabbar() + '<div class="side-backdrop" id="sideback" hidden></div>' +
      '<dialog id="dlg"></dialog><div id="print-area" class="doc-wrap"></div><div class="toast" id="toast" role="status"></div>');
    $('#burger').addEventListener('click', function () { sideMenu(!$('#side').classList.contains('open'), this); });
    $('#tab-more').addEventListener('click', function () { sideMenu(!$('#side').classList.contains('open'), this); });
    $('#sideback').addEventListener('click', function () { sideMenu(false); });
    labelTables();
    $('#reset').addEventListener('click', function (e) { e.preventDefault(); DB = clone(SEED); save(); route(); toast('Demo data reset'); });
    $('#logout').addEventListener('click', function () { try { sessionStorage.removeItem('pc-session'); localStorage.removeItem('pc-session'); } catch (e) { /* ignore */ } });
  }

  /* ---------- router ---------- */
  var params = {};
  function route() {
    var raw = location.hash.slice(1) || '', parts = raw.split('?'), page = parts[0];
    params = Object.fromEntries(new URLSearchParams(parts[1] || ''));
    if (!allowed(page)) page = session.role === 'student' ? 'me' : 'dashboard';
    $$('.side a.nav, .ptabs a').forEach(function (a) { a.toggleAttribute('aria-current', a.dataset.page === page); if (a.dataset.page === page) a.setAttribute('aria-current', 'page'); });
    $('#title').innerHTML = '<span class="crumb">' + PAGES[page].grp + '</span>' + PAGES[page].title;
    document.title = PAGES[page].title + ' · Shikkha Model College portal';
    sideMenu(false);
    var c = $('#content'); c.innerHTML = '';
    R[page](c);
    window.scrollTo(0, 0);
  }

  /* ---------- modal ---------- */
  function modal(title, body, onSubmit) {
    var d = $('#dlg');
    d.innerHTML = '<div class="card-h"><h2>' + h(title) + '</h2><button class="x" type="button" aria-label="Close">×</button></div><form method="dialog">' + body + '<div class="actions"><button class="btn" type="button" data-close>Cancel</button><button class="btn btn-p" type="submit">Save</button></div></form>';
    $$('.x,[data-close]', d).forEach(function (b) { b.addEventListener('click', function () { d.close(); }); });
    $('form', d).addEventListener('submit', function (e) {
      e.preventDefault(); var f = new FormData(e.target), o = {}; f.forEach(function (v, k) { o[k] = v; });
      if (onSubmit(o) !== false) d.close();
    });
    d.showModal();
  }
  function txnForm(type) {
    var heads = type === 'income' ? INC_HEADS : EXP_HEADS;
    return '<div class="row"><label class="field">Date<input type="date" name="date" required value="' + DB.today + '" min="' + DB.fyStart + '"></label>' +
      '<label class="field">Head<select name="head" required>' + heads.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></label></div>' +
      '<label class="field">Description<input name="desc" required maxlength="120" placeholder="' + (type === 'income' ? 'e.g. Auditorium rent, cultural club' : 'e.g. DESCO electricity bill, December') + '"></label>' +
      '<div class="row"><label class="field">Amount (৳)<input type="number" name="amount" required min="1" step="1" inputmode="numeric"></label>' +
      '<label class="field">' + (type === 'income' ? 'Received in' : 'Paid from') + '<select name="account">' + Object.keys(ACCT).map(function (k) { return '<option value="' + k + '">' + ACCT[k] + '</option>'; }).join('') + '</select></label></div>';
  }
  function addTxn(type, o) {
    var t = { date: o.date, type: type, head: o.head, desc: o.desc.trim(), amount: Math.round(+o.amount), account: o.account, status: 'Approved' };
    if (type === 'contra') { delete t.account; t.head = 'Contra'; t.from = o.from; t.to = o.to; t.id = 'CV-' + pad(DB.counters.cv = (DB.counters.cv || 0) + 1, 4); }
    else if (type === 'income') t.id = 'MR-' + pad(++DB.counters.mr, 4);
    else { t.id = 'DV-' + pad(++DB.counters.dv, 4); t.status = session.role === 'admin' ? 'Approved' : 'Pending'; }
    if (o.sid) t.sid = o.sid;
    DB.txns.push(t); DB.txns.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; }); save();
    return t;
  }

  /* ---------- pages ---------- */
  var R = {};

  R.dashboard = function (c) {
    var st = DB.students, xi = st.filter(function (s) { return s.cls === 'XI'; }).length;
    var res = st.map(result), passed = res.filter(function (r) { return !r.fail; }).length;
    if (session.role === 'teacher') {
      var a5 = res.filter(function (r) { return r.gpa === 5; }).length;
      c.innerHTML = '<div class="grid g-4 mb">' +
        kpi('Students', st.length, 'XI: ' + xi + ' · XII: ' + (st.length - xi)) +
        kpi('Half-yearly pass rate', (passed / st.length * 100).toFixed(1) + '%', passed + ' of ' + st.length + ' passed') +
        kpi('GPA 5.00', a5, 'across all groups') +
        kpi('Published notices', DB.notices.filter(function (n) { return n.published; }).length, 'on the public website') + '</div>' +
        '<div class="grid g-2"><div class="card"><div class="card-h"><h2>Grade distribution, half-yearly 2026</h2></div><div class="card-b" id="gd"></div></div>' +
        noticeCard() + '</div>';
      gradeChart($('#gd'), res);
      return;
    }
    var bal = balances(), mo = monthly(), totInc = sum(mo.inc), totExp = sum(mo.exp);
    var closing = sum(Object.keys(bal).map(function (k) { return bal[k].closing; }));
    var dues = { paid: 0, one: 0, over: 0 }; st.forEach(function (s) { var d = dueMonths(s); if (d === 0) dues.paid++; else if (d === 1) dues.one++; else dues.over++; });
    var pending = DB.txns.filter(function (t) { return t.status === 'Pending'; });
    var cats = DB.monthNames.map(function (m) { return m.slice(0, 3); });
    c.innerHTML = '<div class="grid g-4 mb">' +
      kpi('Students enrolled', st.length, 'XI: ' + xi + ' · XII: ' + (st.length - xi)) +
      kpi('Income, FY ' + DB.fy, tk(totInc), 'Jul – ' + dt(DB.today)) +
      kpi('Expense, FY ' + DB.fy, tk(totExp), pending.length + ' voucher' + (pending.length === 1 ? '' : 's') + ' awaiting approval') +
      kpi('Closing balance', tk(closing), 'Cash ' + tkShort(bal.Cash.closing) + ' · Bank ' + tkShort(bal.Bank.closing) + ' · Mobile ' + tkShort(bal.Mobile.closing)) + '</div>' +
      '<div class="grid g-21 mb"><div class="card"><div class="card-h"><h2>Income vs expense by month</h2><span class="muted">FY ' + DB.fy + ' (December to date)</span></div><div class="card-b"><div id="ie"></div>' +
      '<details style="margin-top:8px"><summary class="muted" style="cursor:pointer">Show as table</summary><div class="tbl-wrap"><table><thead><tr><th>Month</th><th class="num">Income</th><th class="num">Expense</th><th class="num">Net</th></tr></thead><tbody>' +
      DB.monthNames.map(function (m, i) { var n = mo.inc[i] - mo.exp[i]; return '<tr><td>' + m + '</td><td class="num">' + tk(mo.inc[i]) + '</td><td class="num">' + tk(mo.exp[i]) + '</td><td class="num ' + (n < 0 ? 'out' : 'in') + '">' + tk(n) + '</td></tr>'; }).join('') +
      '</tbody></table></div></details></div></div>' +
      '<div class="card"><div class="card-h"><h2>Tuition fee status</h2><a href="#students?fee=due">View dues</a></div><div class="card-b">' +
      hbars([{ label: 'Paid up', value: dues.paid }, { label: '1 month due', value: dues.one }, { label: '2+ months due', value: dues.over }], 'var(--income)', String) +
      '<p class="muted" style="margin:12px 0 0;font-size:.88rem">Expected tuition outstanding: <b style="color:var(--ink)">' + tk(sum(st, function (s) { return dueMonths(s) * s.fee; })) + '</b></p></div></div></div>' +
      '<div class="grid g-21"><div class="card"><div class="card-h"><h2>Recent transactions</h2><a href="#accounts">Cash book</a></div><div class="tbl-wrap"><table><thead><tr><th>Date</th><th>Voucher</th><th>Description</th><th class="num">Amount</th></tr></thead><tbody>' +
      DB.txns.slice(-8).reverse().map(function (t) { return '<tr><td class="muted">' + dt(t.date) + '</td><td>' + t.id + '</td><td>' + h(t.desc) + (t.status === 'Pending' ? ' <span class="pill warn">Pending</span>' : '') + '</td>' + (t.type === 'contra' ? '<td class="num muted" title="Transfer between accounts">⇄ ' + tk(t.amount) + '</td></tr>' : '<td class="num ' + (t.type === 'income' ? 'in' : 'out') + '">' + (t.type === 'income' ? '+' : '−') + tk(t.amount) + '</td></tr>'); }).join('') +
      '</tbody></table></div></div>' +
      '<div class="card"><div class="card-h"><h2>Awaiting approval</h2></div><div class="card-b">' +
      (pending.length ? pending.map(function (t) { return '<div style="display:flex;gap:10px;align-items:center;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--line)"><div><b>' + t.id + '</b> · ' + tk(t.amount) + '<div class="muted" style="font-size:.85rem">' + h(t.desc) + '</div></div>' + (session.role === 'admin' ? '<button class="btn btn-sm" data-approve="' + t.id + '">Approve</button>' : '<span class="pill warn">Pending</span>') + '</div>'; }).join('') : '<div class="empty">Nothing pending.</div>') +
      '</div></div></div>';
    barChart($('#ie'), { label: 'Monthly income and expense', cats: cats, fmt: tk, short: tkShort, height: 250,
      tipTitle: function (i) { return DB.monthNames[i] + ' 2026'; },
      tipExtra: function (i) { return '<div style="margin-top:2px;opacity:.8">Net: ' + tk(mo.inc[i] - mo.exp[i]) + '</div>'; },
      series: [{ name: 'Income', color: 'var(--income)', values: mo.inc }, { name: 'Expense', color: 'var(--expense)', values: mo.exp }] });
    bindApprove(c, R.dashboard);
  };
  function kpi(label, val, note) { return '<div class="card kpi"><small>' + h(label) + '</small><b>' + h(val) + '</b><span class="delta">' + h(note) + '</span></div>'; }
  function noticeCard() {
    return '<div class="card"><div class="card-h"><h2>Latest notices</h2><a href="#notices">Manage</a></div><div class="card-b">' +
      DB.notices.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 5).map(function (n) { return '<div style="padding:6px 0;border-bottom:1px solid var(--line)">' + h(n.title) + '<div class="muted" style="font-size:.85rem">' + dt(n.date) + ' · ' + h(n.cat) + (n.published ? '' : ' · draft') + '</div></div>'; }).join('') + '</div></div>';
  }
  function gradeChart(el, res) {
    var gs = ['A+', 'A', 'A-', 'B', 'C', 'D', 'F'], counts = gs.map(function (g) { return res.filter(function (r) { return r.letter === g; }).length; });
    barChart(el, { label: 'Number of students by grade', cats: gs, fmt: function (v) { return v + ' students'; }, short: function (v) { return Math.round(v); }, height: 220,
      tipTitle: function (i) { return 'Grade ' + gs[i]; }, series: [{ name: 'Students', color: 'var(--income)', values: counts }] });
  }
  function bindApprove(c, rerender) {
    $$('[data-approve]', c).forEach(function (b) {
      b.addEventListener('click', function () {
        var t = DB.txns.filter(function (x) { return x.id === b.dataset.approve; })[0];
        t.status = 'Approved'; save(); toast(t.id + ' approved'); rerender(c);
      });
    });
  }

  /* students */
  var sf = { q: '', cls: '', group: '', fee: '', page: 0 };
  R.students = function (c) {
    if (params.fee) { sf.fee = params.fee; params = {}; }
    c.innerHTML = '<div class="card"><div class="card-h"><div class="toolbar">' +
      '<label class="field">Search<input id="sq" type="search" placeholder="Name, ID or roll" value="' + h(sf.q) + '"></label>' +
      sel('scls', 'Class', ['', 'XI', 'XII'], sf.cls, { '': 'All classes' }) +
      sel('sgrp', 'Group', ['', 'Science', 'Humanities', 'Business'], sf.group, { '': 'All groups' }) +
      sel('sfee', 'Tuition fee', ['', 'paid', 'due'], sf.fee, { '': 'Any status', paid: 'Paid up', due: 'Has dues' }) +
      '</div><button class="btn" id="sexp">Export CSV</button></div><div id="slist"></div></div>';
    function draw() {
      var q = sf.q.toLowerCase(), rows = DB.students.filter(function (s) {
        return (!q || s.name.toLowerCase().indexOf(q) > -1 || s.id.indexOf(q) > -1 || String(s.roll) === q) && (!sf.cls || s.cls === sf.cls) && (!sf.group || s.group === sf.group) &&
          (!sf.fee || (sf.fee === 'paid' ? dueMonths(s) === 0 : dueMonths(s) > 0));
      });
      var per = 20, pages = Math.max(1, Math.ceil(rows.length / per)); sf.page = Math.min(sf.page, pages - 1);
      var canFee = allowed('fees'), canRes = allowed('results');
      $('#slist').innerHTML = '<div class="tbl-wrap"><table><thead><tr><th>Student ID</th><th>Roll</th><th>Name</th><th>Class</th><th>Group</th><th>Guardian</th><th>Phone</th><th>Tuition fee</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody>' +
        (rows.slice(sf.page * per, sf.page * per + per).map(function (s) {
          var f = feeStatus(s);
          return '<tr><td>' + s.id + '</td><td>' + s.roll + '</td><td><b>' + h(s.name) + '</b></td><td>' + s.cls + '</td><td>' + s.group + '</td><td class="muted">' + h(s.guardian) + '</td><td class="muted">' + s.phone + '</td><td><span class="pill ' + f[1] + '">' + f[0] + '</span></td><td style="white-space:nowrap">' +
            (canFee && dueMonths(s) ? '<a class="btn btn-sm" href="#fees?sid=' + s.id + '">Collect</a> ' : '') + (canRes ? '<button class="btn btn-sm" data-ms="' + s.id + '">Marksheet</button>' : '') + '</td></tr>';
        }).join('') || '<tr><td colspan="9" class="empty">No students match.</td></tr>') +
        '</tbody></table></div><div class="card-h" style="border:0;border-top:1px solid var(--line)"><span class="muted">' + rows.length + ' students</span><div class="toolbar">' +
        '<button class="btn btn-sm" id="pprev"' + (sf.page ? '' : ' disabled') + '>‹ Prev</button><span class="muted">Page ' + (sf.page + 1) + ' of ' + pages + '</span><button class="btn btn-sm" id="pnext"' + (sf.page < pages - 1 ? '' : ' disabled') + '>Next ›</button></div></div>';
      $('#pprev').onclick = function () { sf.page--; draw(); };
      $('#pnext').onclick = function () { sf.page++; draw(); };
      $$('[data-ms]').forEach(function (b) { b.onclick = function () { showMarksheet(b.dataset.ms); }; });
      draw.rows = rows;
    }
    $('#sq').addEventListener('input', function () { sf.q = this.value.trim(); sf.page = 0; draw(); });
    [['scls', 'cls'], ['sgrp', 'group'], ['sfee', 'fee']].forEach(function (p) { $('#' + p[0]).addEventListener('change', function () { sf[p[1]] = this.value; sf.page = 0; draw(); }); });
    $('#sexp').onclick = function () { csv('students.csv', [['ID', 'Roll', 'Name', 'Class', 'Group', 'Session', 'Guardian', 'Phone', 'Months due']].concat(draw.rows.map(function (s) { return [s.id, s.roll, s.name, s.cls, s.group, s.session, s.guardian, s.phone, dueMonths(s)]; }))); };
    draw();
  };
  function sel(id, label, opts, val, names) {
    return '<label class="field">' + label + '<select id="' + id + '">' + opts.map(function (o) { return '<option value="' + h(o) + '"' + (o === val ? ' selected' : '') + '>' + h((names && names[o]) || o) + '</option>'; }).join('') + '</select></label>';
  }

  /* result sheet */
  /* "" = empty, "AB" = absent, 0–100 = mark, null = not a valid entry */
  function parseMark(v) {
    v = String(v == null ? '' : v).trim();
    if (!v) return '';
    if (/^a(b(sent)?)?$/i.test(v)) return ABSENT;
    if (!/^\d{1,3}$/.test(v)) return null;
    var n = +v; return n <= 100 ? n : null;
  }
  function showMark(m) { return m === ABSENT ? 'AB' : m == null ? '' : String(m); }
  function stamp() { var d = new Date(); return pad(d.getHours(), 2) + ':' + pad(d.getMinutes(), 2) + ':' + pad(d.getSeconds(), 2); }
  var rf = { cls: 'XI', group: 'Science', mode: 'sheet', sub: 'BAN' };
  R.results = function (c) {
    var subs = DB.subjects[rf.group];
    if (!subs.some(function (s) { return s.code === rf.sub; })) rf.sub = subs[0].code;
    var list = DB.students.filter(function (s) { return s.cls === rf.cls && s.group === rf.group; });
    var modes = [['sheet', 'Tabulation sheet'], ['entry', 'Marks entry']];
    c.innerHTML = '<div class="toolbar mb no-print" role="tablist" aria-label="Result sheet view">' + modes.map(function (m) { return '<button class="btn' + (rf.mode === m[0] ? ' btn-p' : '') + '" role="tab" aria-selected="' + (rf.mode === m[0]) + '" data-mode="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div>' +
      '<div class="card mb no-print"><div class="card-h"><div class="toolbar">' +
      sel('rcls', 'Class', ['XI', 'XII'], rf.cls) + sel('rgrp', 'Group', ['Science', 'Humanities', 'Business'], rf.group) +
      (rf.mode === 'entry' ? sel('rsub', 'Subject', subs.map(function (s) { return s.code; }), rf.sub, subs.reduce(function (o, s) { o[s.code] = s.name + (s.fourth ? ' (4th subject)' : ''); return o; }, {})) : '') +
      '<label class="field">Exam<select><option>Half-yearly exam 2026</option><option disabled>Test exam 2027 (not started)</option></select></label></div>' +
      (rf.mode === 'entry' ? '<span class="save-state" id="mstate" role="status">All marks saved</span>' :
        '<div class="toolbar"><button class="btn" id="rerank">Re-rank merit</button><button class="btn" id="rcsv">Export CSV</button><button class="btn btn-p" id="rprint">Print tabulation sheet</button></div>') + '</div></div><div id="rbody"></div>';
    $$('[data-mode]', c).forEach(function (b) { b.onclick = function () { rf.mode = b.dataset.mode; R.results(c); }; });
    $('#rcls').onchange = function () { rf.cls = this.value; R.results(c); };
    $('#rgrp').onchange = function () { rf.group = this.value; R.results(c); };
    if (rf.mode === 'entry') { $('#rsub').onchange = function () { rf.sub = this.value; R.results(c); }; marksEntry($('#rbody'), list, subs); return; }
    tabulation(c, $('#rbody'), list, subs);
  };

  function tabulation(c, el, list, subs) {
    var ranked = list.map(function (s) { return { s: s, r: result(s) }; }).sort(function (a, b) { return b.r.gpa - a.r.gpa || b.r.total - a.r.total || a.s.roll - b.s.roll; });
    el.innerHTML = '<div class="grid g-4 mb no-print" id="rsum"></div>' +
      '<div class="grid g-21 mb no-print"><div class="card"><div class="card-h"><h2>Grade distribution</h2></div><div class="card-b" id="rgd"></div></div>' +
      '<div class="card"><div class="card-h"><h2>Grading scale</h2></div><div class="tbl-wrap"><table><thead><tr><th>Marks</th><th>Grade</th><th class="num">Point</th></tr></thead><tbody>' +
      [['80–100', 'A+', '5.00'], ['70–79', 'A', '4.00'], ['60–69', 'A-', '3.50'], ['50–59', 'B', '3.00'], ['40–49', 'C', '2.00'], ['33–39', 'D', '1.00'], ['0–32', 'F', '0.00'], ['Absent (AB)', 'F', '0.00']].map(function (g) { return '<tr><td>' + g[0] + '</td><td>' + g[1] + '</td><td class="num">' + g[2] + '</td></tr>'; }).join('') +
      '</tbody></table><p class="muted" style="font-size:.82rem;padding:0 12px">4th subject: points above 2.00 are added. Fail or absent in any main subject = F.</p></div></div></div>' +
      '<div class="card" id="sheet"><div class="sheet-head"><h2>Shikkha Model College, Pallabi, Mirpur, Dhaka-1216</h2><p>Tabulation sheet · Half-yearly exam 2026 · Class ' + rf.cls + ', ' + rf.group + ' group · Session ' + (rf.cls === 'XI' ? '2026-27' : '2025-26') + '</p></div>' +
      '<p class="muted no-print" style="margin:0;padding:0 18px 8px;font-size:.85rem">Type a mark from 0 to 100, or AB for absent. A mark is saved when you press Enter or leave the box.</p>' +
      '<div class="tbl-wrap"><table class="marks"><thead><tr><th>Merit</th><th>Name</th><th>Roll</th>' +
      subs.map(function (s) { return '<th title="' + h(s.name) + '">' + s.code + (s.fourth ? '<span class="gp">4th</span>' : '') + '</th>'; }).join('') +
      '<th>Total</th><th>GPA</th><th>Grade</th></tr></thead><tbody>' +
      ranked.map(function (x, i) {
        var mk = DB.marks[x.s.id];
        return '<tr data-sid="' + x.s.id + '"><td>' + (i + 1) + '</td><td><a href="#" data-ms="' + x.s.id + '">' + h(x.s.name) + '</a></td><td>' + x.s.roll + '</td>' +
          subs.map(function (sub) { var g = grade(mk[sub.code]); return '<td><label class="sr-only" for="m-' + x.s.id + sub.code + '">' + h(x.s.name) + ', ' + sub.name + '</label><input id="m-' + x.s.id + sub.code + '" type="text" inputmode="numeric" maxlength="3" autocomplete="off" data-sub="' + sub.code + '" value="' + showMark(mk[sub.code]) + '"><span class="gp' + (g[1] === 0 && !sub.fourth ? ' f' : '') + '">' + g[0] + '</span></td>'; }).join('') +
          '<td class="tot">' + x.r.total + '</td><td class="gpa"><b>' + x.r.gpa.toFixed(2) + '</b></td><td class="lt">' + gradePill(x.r.letter) + '</td></tr>';
      }).join('') + '</tbody></table></div></div>';
    function summary() {
      var res = list.map(result), p = res.filter(function (r) { return !r.fail; }).length;
      $('#rsum').innerHTML = kpi('Examinees', list.length, 'Class ' + rf.cls + ', ' + rf.group) + kpi('Passed', p, (list.length - p) + ' failed') +
        kpi('Pass rate', (p / list.length * 100).toFixed(1) + '%', 'half-yearly 2026') + kpi('GPA 5.00', res.filter(function (r) { return r.gpa === 5; }).length, 'average GPA ' + (sum(res, function (r) { return r.gpa; }) / res.length).toFixed(2));
      gradeChart($('#rgd'), res);
    }
    summary();
    $('#rerank').onclick = function () { R.results(c); toast('Merit positions updated'); };
    $('#rprint').onclick = function () { printDoc($('#sheet').outerHTML); };
    $('#rcsv').onclick = function () {
      csv('tabulation-' + rf.cls + '-' + rf.group + '.csv', [['Merit', 'Roll', 'Name'].concat(subs.map(function (s) { return s.name; }), ['Total', 'GPA', 'Grade'])].concat(ranked.map(function (x, i) {
        var r = result(x.s); return [i + 1, x.s.roll, x.s.name].concat(subs.map(function (s) { return showMark(DB.marks[x.s.id][s.code]); }), [r.total, r.gpa.toFixed(2), r.letter]);
      })));
    };
    $$('[data-ms]', el).forEach(function (a) { a.onclick = function (e) { e.preventDefault(); showMarksheet(a.dataset.ms); }; });
    $$('.marks input', el).forEach(function (inp) {
      inp.addEventListener('input', function () { var v = parseMark(inp.value); inp.setAttribute('aria-invalid', v === null); });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); inp.dispatchEvent(new Event('change')); } });
      inp.addEventListener('change', function () {     /* saved on Enter or when leaving the field, never half-typed */
        var v = parseMark(inp.value), ok = v !== null && v !== '';
        if (!ok) return;
        var tr = inp.closest('tr'), sid = tr.dataset.sid, s = DB.students.filter(function (x) { return x.id === sid; })[0];
        var fourth = DB.subjects[s.group].filter(function (x) { return x.code === inp.dataset.sub; })[0].fourth;
        DB.marks[sid][inp.dataset.sub] = v; save();
        var g = grade(v), gp = inp.nextElementSibling; gp.textContent = g[0]; gp.classList.toggle('f', g[1] === 0 && !fourth);
        var r = result(s); $('.tot', tr).textContent = r.total; $('.gpa', tr).innerHTML = '<b>' + r.gpa.toFixed(2) + '</b>'; $('.lt', tr).innerHTML = gradePill(r.letter);
        clearTimeout(summary.t); summary.t = setTimeout(summary, 300);
      });
      inp.addEventListener('blur', function () { inp.value = showMark(DB.marks[inp.closest('tr').dataset.sid][inp.dataset.sub]); inp.removeAttribute('aria-invalid'); });
    });
  }

  /* one subject, one input per student, in roll order */
  function marksEntry(el, list, subs) {
    var sub = subs.filter(function (s) { return s.code === rf.sub; })[0];
    var rows = list.slice().sort(function (a, b) { return a.roll - b.roll; });
    el.innerHTML = '<div class="card"><div class="card-h"><h2>' + h(sub.name) + (sub.fourth ? ' <span class="pill neutral">4th subject</span>' : '') + ' · Class ' + rf.cls + ', ' + rf.group + '</h2><span class="muted" id="mprog"></span></div>' +
      '<p class="card-b muted" id="mhelp" style="margin:0;padding-bottom:0;font-size:.88rem">Full marks 100, pass mark 33. Type a whole number from 0 to 100, then press <kbd>Enter</kbd> or <kbd>↓</kbd> for the next student (<kbd>↑</kbd> goes back). Tick <b>Absent</b> or type <b>AB</b> for an absent student; absent counts as F. Each mark is saved as soon as it is valid.</p>' +
      '<div class="tbl-wrap"><table class="entry"><thead><tr><th class="num">Roll</th><th>Name</th><th>Mark</th><th>Absent</th><th>Grade</th><th><span class="sr-only">Save status</span></th></tr></thead><tbody>' +
      rows.map(function (s, i) {
        var m = DB.marks[s.id][sub.code], g = grade(m), ab = m === ABSENT;
        return '<tr data-sid="' + s.id + '"><td class="num">' + s.roll + '</td><td><b>' + h(s.name) + '</b><div class="muted" style="font-size:.8rem">' + s.id + '</div></td>' +
          '<td><label class="sr-only" for="e-' + s.id + '">Mark for ' + h(s.name) + ', roll ' + s.roll + '</label><input class="mark-in" id="e-' + s.id + '" data-i="' + i + '" type="text" inputmode="numeric" maxlength="6" autocomplete="off" aria-describedby="mhelp err-' + s.id + '" value="' + showMark(m) + '"><span class="err" id="err-' + s.id + '"></span></td>' +
          '<td><label class="ab"><input type="checkbox" data-ab="' + s.id + '"' + (ab ? ' checked' : '') + '><span>Absent<span class="sr-only">: ' + h(s.name) + '</span></span></label></td>' +
          '<td class="g">' + gradeCell(g, sub.fourth, ab) + '</td><td class="st"></td></tr>';
      }).join('') + '</tbody></table></div></div>';

    var state = $('#mstate'), inputs = $$('.mark-in', el);
    function progress() {
      var vals = rows.map(function (s) { return DB.marks[s.id][sub.code]; });
      var ab = vals.filter(function (v) { return v === ABSENT; }).length, f = vals.filter(function (v) { return v !== ABSENT && v !== '' && v != null && +v < 33; }).length;
      var done = vals.filter(function (v) { return v !== '' && v != null; }).length;
      $('#mprog').textContent = done + ' of ' + rows.length + ' entered · ' + ab + ' absent · ' + (f + (sub.fourth ? 0 : ab)) + ' F';
    }
    function commit(tr, v) {
      var sid = tr.dataset.sid, inp = $('.mark-in', tr), err = $('.err', tr);
      if (v === null || v === '') {
        inp.setAttribute('aria-invalid', 'true'); tr.classList.add('bad');
        err.textContent = v === '' ? 'Enter a mark or tick Absent' : 'Use 0–100 or AB';
        state.textContent = 'Roll ' + tr.firstChild.textContent + ': not saved'; state.className = 'save-state bad';
        return false;
      }
      inp.removeAttribute('aria-invalid'); tr.classList.remove('bad'); err.textContent = '';
      if (DB.marks[sid][sub.code] === v) return true;
      DB.marks[sid][sub.code] = v; save();
      $('[data-ab]', tr).checked = v === ABSENT;
      $('.g', tr).innerHTML = gradeCell(grade(v), sub.fourth, v === ABSENT);
      var st = $('.st', tr); st.innerHTML = '<span class="saved">✓ Saved</span>'; clearTimeout(st.t); st.t = setTimeout(function () { st.innerHTML = ''; }, 1600);
      state.textContent = 'All marks saved · ' + stamp(); state.className = 'save-state good';
      progress(); return true;
    }
    function go(i) { var n = inputs[i]; if (n) { n.focus(); n.select(); } }
    var PARTIAL_AB = /^a(b(s(e(n(t)?)?)?)?)?$/i;     /* still typing "absent" */
    inputs.forEach(function (inp) {
      var tr = inp.closest('tr'), i = +inp.dataset.i;
      /* while typing: check and preview only; the mark is saved on Enter, arrow keys or leaving the field */
      inp.addEventListener('input', function () {
        var t = inp.value.trim(), v = parseMark(t), err = $('.err', tr);
        var bad = v === null && !PARTIAL_AB.test(t);
        inp.setAttribute('aria-invalid', bad); tr.classList.toggle('bad', bad); err.textContent = bad ? 'Use 0–100 or AB' : '';
        if (v !== null && v !== '') $('.g', tr).innerHTML = gradeCell(grade(v), sub.fourth, v === ABSENT);
        if (!bad && v !== DB.marks[tr.dataset.sid][sub.code]) { state.textContent = 'Unsaved change, roll ' + tr.firstChild.textContent; state.className = 'save-state warn'; }
      });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault(); if (commit(tr, parseMark(inp.value))) go(i + (e.key === 'ArrowUp' ? -1 : 1));
        }
      });
      inp.addEventListener('blur', function () {
        var v = parseMark(inp.value), stored = DB.marks[tr.dataset.sid][sub.code];
        if (v !== null && v !== '') { commit(tr, v); inp.value = showMark(v); return; }
        if (stored === '' || stored == null) return;        /* keep the error visible until a mark is entered */
        inp.value = showMark(stored); inp.removeAttribute('aria-invalid'); tr.classList.remove('bad'); $('.err', tr).textContent = '';
        $('.g', tr).innerHTML = gradeCell(grade(stored), sub.fourth, stored === ABSENT);
        if (v === null) { state.textContent = 'Roll ' + tr.firstChild.textContent + ': invalid mark discarded, kept ' + showMark(stored); state.className = 'save-state bad'; }
      });
    });
    $$('[data-ab]', el).forEach(function (cb) {
      cb.addEventListener('change', function () {
        var tr = cb.closest('tr'), inp = $('.mark-in', tr);
        if (cb.checked) { inp.value = 'AB'; commit(tr, ABSENT); return; }
        DB.marks[tr.dataset.sid][sub.code] = ''; save();
        inp.value = ''; $('.g', tr).innerHTML = gradeCell(grade(''), sub.fourth, false);
        commit(tr, ''); progress(); inp.focus();
      });
    });
    progress();
    if (inputs[0]) go(0);
  }
  function gradeCell(g, fourth, ab) { return ab ? '<span class="pill bad">Absent · F</span>' : '<span class="' + (g[1] === 0 && !fourth ? 'gp f' : 'gp') + '" style="display:inline;font-size:.9rem">' + g[0] + ' (' + g[1].toFixed(2) + ')</span>'; }
  function gradePill(l) { return '<span class="pill ' + (l === 'F' ? 'bad' : l === 'A+' ? 'good' : 'neutral') + '">' + l + '</span>'; }
  function marksheetHTML(sid) {
    var s = DB.students.filter(function (x) { return x.id === sid; })[0], r = result(s), mk = DB.marks[sid];
    return '<div class="doc"><div class="hd"><span class="logo" aria-hidden="true">শ</span><div><h3>Shikkha Model College</h3><div class="muted">Pallabi, Mirpur, Dhaka-1216 · EIIN 108742</div></div><div style="margin-left:auto;text-align:right"><b>Academic transcript</b><div class="muted">Half-yearly exam 2026</div></div></div>' +
      '<dl><dt>Name</dt><dd>' + h(s.name) + '</dd><dt>Student ID</dt><dd>' + s.id + '</dd><dt>Class</dt><dd>' + s.cls + '</dd><dt>Roll</dt><dd>' + s.roll + '</dd><dt>Group</dt><dd>' + s.group + '</dd><dt>Session</dt><dd>' + s.session + '</dd></dl>' +
      '<table><thead><tr><th>Subject</th><th class="num">Marks</th><th>Grade</th><th class="num">Point</th></tr></thead><tbody>' +
      DB.subjects[s.group].map(function (sub) { var g = grade(mk[sub.code]); return '<tr><td>' + sub.name + (sub.fourth ? ' <span class="muted">(4th subject)</span>' : '') + '</td><td class="num">' + (mk[sub.code] === ABSENT ? 'Absent' : showMark(mk[sub.code])) + '</td><td>' + g[0] + '</td><td class="num">' + g[1].toFixed(2) + '</td></tr>'; }).join('') +
      '</tbody><tfoot><tr><td>Total</td><td class="num">' + r.total + '</td><td>' + r.letter + '</td><td class="num">GPA ' + r.gpa.toFixed(2) + '</td></tr></tfoot></table>' +
      '<p style="margin-top:14px">Result: <b class="' + (r.fail ? 'out' : 'in') + '">' + (r.fail ? 'Failed' : 'Passed') + '</b></p>' +
      '<div class="sign"><span>Class teacher</span><span>Controller of exams</span><span>Principal</span></div></div>';
  }
  function showMarksheet(sid) {
    var d = $('#dlg');
    d.style.width = 'min(760px, calc(100vw - 32px))';
    d.innerHTML = '<div class="card-h"><h2>Marksheet</h2><div class="toolbar"><button class="btn btn-p btn-sm" id="msp">Print</button><button class="x" aria-label="Close">×</button></div></div>' + marksheetHTML(sid);
    $('.x', d).onclick = function () { d.close(); };
    $('#msp').onclick = function () { d.close(); printDoc(marksheetHTML(sid)); };
    d.addEventListener('close', function f() { d.style.width = ''; d.removeEventListener('close', f); });
    d.showModal();
  }

  /* fee collection */
  var lastReceipt = null;
  R.fees = function (c) {
    var today = DB.txns.filter(function (t) { return t.date === DB.today && t.type === 'income' && t.sid; });
    c.innerHTML = '<div class="grid g-21"><div><div class="card mb"><div class="card-h"><h2>Collect tuition fee</h2></div><form class="card-b" id="ff" style="display:grid;gap:12px">' +
      '<div class="field picker"><label for="fstu">Find student</label>' +
      '<input id="fstu" type="search" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="fstu-list" aria-describedby="fstu-hint" placeholder="Name, student ID, roll, class or group" autocomplete="off" spellcheck="false">' +
      '<ul id="fstu-list" class="pick-list" role="listbox" aria-label="Matching students" hidden></ul>' +
      '<span id="fstu-hint" class="pick-hint">Try “Nusrat”, “261014”, or “XI science 12”. Use ↑ ↓ and Enter to pick.</span></div>' +
      '<div id="finfo"></div></form></div><div id="receipt"></div></div>' +
      '<div class="card"><div class="card-h"><h2>Collected today</h2><span class="muted">' + dt(DB.today) + '</span></div><div class="card-b" id="ftoday">' +
      (today.length ? today.map(function (t) { return '<div style="display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid var(--line)"><span>' + t.id + '<div class="muted" style="font-size:.85rem">' + h(t.desc) + '</div></span><b class="num in">' + tk(t.amount) + '</b></div>'; }).join('') + '<p style="text-align:right;margin:10px 0 0">Total: <b>' + tk(sum(today, function (t) { return t.amount; })) + '</b></p>' : '<div class="empty">No receipts yet today.</div>') +
      '</div></div></div>';
    if (lastReceipt) { $('#receipt').innerHTML = receiptCard(lastReceipt); bindReceipt(); }
    var inp = $('#fstu'), list = $('#fstu-list'), selected = null, matches = [], active = -1;

    /* every typed word must appear in the student's ID, name, class, group or "roll N" */
    function search(q) {
      var words = q.toLowerCase().split(/\s+/).filter(Boolean);
      if (!words.length) return [];
      var hits = DB.students.filter(function (s) {
        var hay = (s.id + ' ' + s.name + ' ' + s.cls + ' ' + s.group + ' roll ' + s.roll).toLowerCase();
        return words.every(function (w) {
          if (w === 'xi' || w === 'xii') return s.cls.toLowerCase() === w;   /* "xi" must not match "XII" */
          return hay.indexOf(w) > -1 || String(s.roll) === w;
        });
      });
      var q0 = words[0];
      function rank(s) { return s.id === q0 ? 0 : s.name.toLowerCase().indexOf(q0) === 0 ? 1 : 2; }
      return hits.sort(function (a, b) { return rank(a) - rank(b) || a.name.localeCompare(b.name); });
    }
    function mark(text, q) {
      var out = h(text);
      q.toLowerCase().split(/\s+/).filter(function (w) { return w.length > 1; }).forEach(function (w) {
        out = out.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>');
      });
      return out;
    }
    function openList(open) { list.hidden = !open; inp.setAttribute('aria-expanded', open); if (!open) { active = -1; inp.removeAttribute('aria-activedescendant'); } }
    function renderList() {
      var q = inp.value.trim();
      matches = search(q);
      if (!q) { openList(false); return; }
      var shown = matches.slice(0, 8);
      active = shown.length ? 0 : -1;
      list.innerHTML = shown.length ? shown.map(function (s, i) {
        var f = feeStatus(s);
        return '<li id="fstu-o' + i + '" role="option" data-i="' + i + '" aria-selected="' + (i === active) + '">' +
          '<span class="pick-name">' + mark(s.name, q) + '</span><span class="pill ' + f[1] + '">' + f[0] + '</span>' +
          '<span class="pick-meta">' + mark(s.id, q) + ' · Class ' + s.cls + ', ' + s.group + ' · Roll ' + s.roll + '</span></li>';
      }).join('') + (matches.length > 8 ? '<li class="pick-more" role="presentation">' + (matches.length - 8) + ' more. Keep typing to narrow down.</li>' : '')
        : '<li class="pick-more" role="presentation">No student matches “' + h(q) + '”.</li>';
      openList(true); highlight();
    }
    function highlight() {
      $$('[role=option]', list).forEach(function (li) { li.setAttribute('aria-selected', +li.dataset.i === active); });
      var cur = $('#fstu-o' + active);
      if (cur) { inp.setAttribute('aria-activedescendant', cur.id); cur.scrollIntoView({ block: 'nearest' }); } else inp.removeAttribute('aria-activedescendant');
    }
    function choose(s) { selected = s; inp.value = s.name + ' (' + s.id + ')'; openList(false); info(); $('#fmon') && $('#fmon').focus(); }
    inp.addEventListener('input', function () { if (selected) { selected = null; info(); } renderList(); });
    inp.addEventListener('focus', function () { if (!selected && inp.value.trim()) renderList(); });
    inp.addEventListener('keydown', function (e) {
      var n = Math.min(matches.length, 8);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); if (list.hidden) { renderList(); return; } if (!n) return;
        active = (active + (e.key === 'ArrowDown' ? 1 : -1) + n) % n; highlight();
      } else if (e.key === 'Enter' && !list.hidden) {
        e.preventDefault(); if (active > -1 && matches[active]) choose(matches[active]);
      } else if (e.key === 'Escape' && !list.hidden) { e.stopPropagation(); openList(false); }
    });
    list.addEventListener('mousedown', function (e) {           /* mousedown keeps focus from leaving before the pick */
      var li = e.target.closest('[role=option]'); if (!li) return;
      e.preventDefault(); choose(matches[+li.dataset.i]);
    });
    inp.addEventListener('blur', function () { setTimeout(function () { openList(false); }, 120); });

    function info() {
      var s = selected, box = $('#finfo');
      info.s = s; info.total = null;
      if (!s) { box.innerHTML = ''; return; }
      var due = dueMonths(s), f = feeStatus(s), maxM = 11 - s.paidThrough;
      box.innerHTML = '<div class="card" style="padding:12px 14px;background:#fafcfb"><b>' + h(s.name) + '</b> <span class="pill ' + f[1] + '">' + f[0] + '</span><div class="muted" style="font-size:.9rem">' + s.id + ' · Class ' + s.cls + ', ' + s.group + ' · Roll ' + s.roll + ' · Guardian: ' + h(s.guardian) + '</div>' +
        '<div class="muted" style="font-size:.9rem">Monthly tuition ' + tk(s.fee) + ' · Paid through <b style="color:var(--ink)">' + (s.paidThrough >= 0 ? ['July', 'August', 'September', 'October', 'November', 'December', 'January', 'February', 'March', 'April', 'May', 'June'][s.paidThrough] : '—') + ' 2026</b></div></div>' +
        '<div class="toolbar"><label class="field">Months to pay<select id="fmon">' + Array.from({ length: Math.max(1, maxM) }, function (_, i) { return '<option value="' + (i + 1) + '"' + (i + 1 === Math.max(1, due) ? ' selected' : '') + '>' + (i + 1) + '</option>'; }).join('') + '</select></label>' +
        '<label class="field">Payment method<select id="fpay"><option value="Cash">Cash</option><option value="Mobile">bKash / Nagad</option><option value="Bank">Bank deposit</option></select></label>' +
        '<label class="field" style="flex-direction:row;align-items:center;gap:6px;padding-bottom:6px"><input type="checkbox" id="ffine"' + (due > 1 ? ' checked' : '') + '> Late fine (৳ 50 × ' + Math.max(0, due - 1) + ')</label></div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><span>Total payable: <b id="ftot" style="font-size:1.3rem"></b></span><button class="btn btn-p" type="submit">Collect &amp; print receipt</button></div>';
      function total() { var m = +$('#fmon').value, fine = $('#ffine').checked ? 50 * Math.max(0, due - 1) : 0; $('#ftot').textContent = tk(m * s.fee + fine); return { m: m, fine: fine, amt: m * s.fee + fine }; }
      $('#fmon').onchange = total; $('#ffine').onchange = total; total();
      info.s = s; info.total = total;
    }
    var pre = params.sid && DB.students.filter(function (s) { return s.id === params.sid; })[0];
    if (pre) choose(pre); else info();
    $('#ff').addEventListener('submit', function (e) {
      e.preventDefault(); var s = info.s; if (!s || !info.total) return;
      var t = info.total(), from = s.paidThrough + 1, names = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
      var period = names[from] + (t.m > 1 ? '–' + names[from + t.m - 1] : '');
      var tx = addTxn('income', { date: DB.today, head: 'Tuition fee', desc: 'Tuition ' + period + (t.fine ? ' + late fine' : '') + ', ' + s.name + ' (' + s.id + ')', amount: t.amt, account: $('#fpay').value, sid: s.id });
      s.paidThrough += t.m; save();
      lastReceipt = { tx: tx, s: s, period: period, months: t.m, fine: t.fine, method: $('#fpay').selectedOptions[0].text };
      params = {}; history.replaceState(null, '', '#fees'); R.fees(c); toast('Receipt ' + tx.id + ' saved');
    });
  };
  function receiptHTML(r) {
    return '<div class="doc"><div class="hd"><span class="logo" aria-hidden="true">শ</span><div><h3>Shikkha Model College</h3><div class="muted">Pallabi, Mirpur, Dhaka-1216</div></div><div style="margin-left:auto;text-align:right"><b>Money receipt</b><div class="muted">' + r.tx.id + '</div></div></div>' +
      '<dl><dt>Name</dt><dd>' + h(r.s.name) + '</dd><dt>Date</dt><dd>' + dt(r.tx.date) + '</dd><dt>Student ID</dt><dd>' + r.s.id + '</dd><dt>Class</dt><dd>' + r.s.cls + ', ' + r.s.group + '</dd><dt>Roll</dt><dd>' + r.s.roll + '</dd><dt>Paid by</dt><dd>' + h(r.method) + '</dd></dl>' +
      '<table><thead><tr><th>Particulars</th><th class="num">Amount</th></tr></thead><tbody><tr><td>Tuition fee, ' + r.period + ' (' + r.months + ' × ' + tk(r.s.fee) + ')</td><td class="num">' + tk(r.months * r.s.fee) + '</td></tr>' +
      (r.fine ? '<tr><td>Late fine</td><td class="num">' + tk(r.fine) + '</td></tr>' : '') + '</tbody><tfoot><tr><td>Total</td><td class="num">' + tk(r.tx.amount) + '</td></tr></tfoot></table>' +
      '<div class="sign"><span>Received by</span><span>Accountant</span></div></div>';
  }
  function receiptCard(r) { return '<div class="card"><div class="card-h"><h2>Receipt ' + r.tx.id + '</h2><button class="btn btn-sm btn-p" id="rcp">Print</button></div>' + receiptHTML(r) + '</div>'; }
  function bindReceipt() { $('#rcp').onclick = function () { printDoc(receiptHTML(lastReceipt)); }; }

  /* income & expense */
  var lf = { income: { from: DB.fyStart, to: DB.today, head: '', acc: '', q: '', st: '' }, expense: { from: DB.fyStart, to: DB.today, head: '', acc: '', q: '', st: '' } };
  function ledger(type) {
    return function (c) {
      var f = lf[type], heads = type === 'income' ? INC_HEADS : EXP_HEADS, isExp = type === 'expense';
      c.innerHTML = '<div class="card mb"><div class="card-h"><div class="toolbar">' +
        '<label class="field">From<input type="date" id="lfrom" value="' + f.from + '"></label><label class="field">To<input type="date" id="lto" value="' + f.to + '"></label>' +
        sel('lhead', 'Head', [''].concat(heads), f.head, { '': 'All heads' }) +
        sel('lacc', 'Account', ['', 'Cash', 'Bank', 'Mobile'], f.acc, { '': 'All accounts', Cash: 'Cash', Bank: 'Bank', Mobile: 'bKash / Nagad' }) +
        (isExp ? sel('lst', 'Status', ['', 'Approved', 'Pending'], f.st, { '': 'Any status' }) : '') +
        '<label class="field">Search<input type="search" id="lq" value="' + h(f.q) + '" placeholder="Description or voucher"></label></div>' +
        '<div class="toolbar"><button class="btn" id="lcsv">Export CSV</button><button class="btn btn-p" id="ladd">+ Add ' + type + '</button></div></div></div>' +
        '<div class="card mb"><div class="card-h"><h2>By head</h2><span class="muted">for the filter above</span></div><div class="card-b" id="lby"></div></div>' +
        '<div class="card"><div class="card-h"><h2 id="lttl"></h2></div><div class="tbl-wrap" id="ltbl"></div></div>';
      function rows() {
        var q = f.q.toLowerCase();
        return DB.txns.filter(function (t) { return t.type === type && t.date >= f.from && t.date <= f.to && (!f.head || t.head === f.head) && (!f.acc || t.account === f.acc) && (!f.st || t.status === f.st) && (!q || (t.desc + ' ' + t.id).toLowerCase().indexOf(q) > -1); });
      }
      function draw() {
        var rs = rows().slice().reverse(), tot = sum(rs, function (t) { return t.amount; });
        $('#lttl').textContent = rs.length + ' ' + (isExp ? 'vouchers' : 'receipts') + ' · ' + tk(tot);
        $('#ltbl').innerHTML = '<table><thead><tr><th>Date</th><th>Voucher</th><th>Head</th><th>Description</th><th>Account</th>' + (isExp ? '<th>Status</th>' : '') + '<th class="num">Amount</th></tr></thead><tbody>' +
          (rs.map(function (t) {
            return '<tr><td class="muted" style="white-space:nowrap">' + dt(t.date) + '</td><td>' + t.id + '</td><td>' + h(t.head) + '</td><td>' + h(t.desc) + '</td><td class="muted">' + (t.account === 'Mobile' ? 'bKash/Nagad' : t.account) + '</td>' +
              (isExp ? '<td>' + (t.status === 'Pending' ? (session.role === 'admin' ? '<button class="btn btn-sm" data-approve="' + t.id + '">Approve</button>' : '<span class="pill warn">Pending</span>') : '<span class="pill good">Approved</span>') + '</td>' : '') +
              '<td class="num ' + (isExp ? 'out' : 'in') + '">' + tk(t.amount) + '</td></tr>';
          }).join('') || '<tr><td colspan="7" class="empty">No entries for this filter.</td></tr>') +
          '</tbody><tfoot><tr><td colspan="' + (isExp ? 6 : 5) + '">Total</td><td class="num">' + tk(tot) + '</td></tr></tfoot></table>';
        var by = {}; rs.forEach(function (t) { by[t.head] = (by[t.head] || 0) + t.amount; });
        $('#lby').innerHTML = hbars(Object.keys(by).map(function (k) { return { label: k, value: by[k] }; }).sort(function (a, b) { return b.value - a.value; }), isExp ? 'var(--expense)' : 'var(--income)', tk);
        bindApprove(c, function () { draw(); });
        draw.rs = rs;
      }
      [['lfrom', 'from'], ['lto', 'to'], ['lhead', 'head'], ['lacc', 'acc'], ['lst', 'st'], ['lq', 'q']].forEach(function (p) { var el = $('#' + p[0]); if (el) el.addEventListener(p[1] === 'q' ? 'input' : 'change', function () { f[p[1]] = this.value; draw(); }); });
      $('#lcsv').onclick = function () { csv(type + '.csv', [['Date', 'Voucher', 'Head', 'Description', 'Account', 'Status', 'Amount']].concat(draw.rs.map(function (t) { return [t.date, t.id, t.head, t.desc, t.account, t.status, t.amount]; }))); };
      $('#ladd').onclick = function () {
        modal('Add ' + type, txnForm(type), function (o) { var t = addTxn(type, o); draw(); toast(t.id + ' saved' + (t.status === 'Pending' ? ', awaiting principal\'s approval' : '')); });
      };
      draw();
    };
  }
  R.income = ledger('income');
  R.expense = ledger('expense');

  /* accounts */
  var af = { tab: 'balances', acc: 'Cash' };
  R.accounts = function (c) {
    var tabs = [['balances', 'Account balances'], ['cashbook', 'Cash book'], ['rp', 'Receipts & payments']];
    c.innerHTML = '<div class="acc-bar mb no-print"><div class="toolbar" role="tablist">' + tabs.map(function (t) { return '<button class="btn' + (af.tab === t[0] ? ' btn-p' : '') + '" role="tab" aria-selected="' + (af.tab === t[0]) + '" data-tab="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div><button class="btn btn-p" id="avou">+ New voucher</button></div><div id="atab"></div>';
    $$('[data-tab]', c).forEach(function (b) { b.onclick = function () { af.tab = b.dataset.tab; R.accounts(c); }; });
    $('#avou').onclick = function () { voucherModal(function () { R.accounts(c); }); };
    var el = $('#atab'), bal = balances();
    if (af.tab === 'balances') {
      var keys = Object.keys(bal);
      el.innerHTML = '<div class="card"><div class="card-h"><h2>Account balances, FY ' + DB.fy + '</h2><span class="muted">1 Jul 2026 – ' + dt(DB.today) + '</span></div><div class="tbl-wrap"><table><thead><tr><th>Account</th><th class="num">Opening</th><th class="num">Receipts</th><th class="num">Payments</th><th class="num">Transfers in</th><th class="num">Transfers out</th><th class="num">Closing</th></tr></thead><tbody>' +
        keys.map(function (k) { var b = bal[k]; return '<tr><td><b>' + ACCT[k] + '</b></td><td class="num">' + tk(b.opening) + '</td><td class="num in">' + tk(b.inc) + '</td><td class="num out">' + tk(b.exp) + '</td><td class="num">' + tk(b.tin) + '</td><td class="num">' + tk(b.tout) + '</td><td class="num"><b>' + tk(b.closing) + '</b></td></tr>'; }).join('') +
        '</tbody><tfoot><tr><td>Total</td>' + ['opening', 'inc', 'exp', 'tin', 'tout', 'closing'].map(function (f) { return '<td class="num">' + tk(sum(keys, function (k) { return bal[k][f]; })) + '</td>'; }).join('') + '</tr></tfoot></table></div>' +
        '<p class="muted card-b" style="margin:0;font-size:.88rem">Transfers (contra vouchers) move money between these accounts, so they add up to the same total in and out and do not change the overall balance. Pending expense vouchers are not deducted until approved: ' + tk(sum(DB.txns.filter(function (t) { return t.status === 'Pending'; }), function (t) { return t.amount; })) + ' pending.</p></div>';
    } else if (af.tab === 'cashbook') {
      var run = DB.opening[af.acc], rs = DB.txns.filter(function (t) { return counted(t) && flow(t, af.acc) !== 0; });
      var din = sum(rs, function (t) { return Math.max(0, flow(t, af.acc)); }), dout = sum(rs, function (t) { return Math.max(0, -flow(t, af.acc)); });
      function part(t) { return h(t.desc) + (t.type === 'contra' ? ' <span class="pill neutral">Contra: ' + ACCT_SHORT[t.from] + ' → ' + ACCT_SHORT[t.to] + '</span>' : ''); }
      el.innerHTML = '<div class="card"><div class="card-h"><div class="toolbar">' + sel('aacc', 'Account', ['Cash', 'Bank', 'Mobile'], af.acc, ACCT) + '</div><button class="btn" id="acsv">Export CSV</button></div><div class="tbl-wrap"><table><thead><tr><th>Date</th><th>Voucher</th><th>Particulars</th><th class="num">Debit (in)</th><th class="num">Credit (out)</th><th class="num">Balance</th></tr></thead><tbody>' +
        '<tr><td class="muted">1 Jul 2026</td><td></td><td><b>Opening balance</b></td><td></td><td></td><td class="num"><b>' + tk(run) + '</b></td></tr>' +
        rs.map(function (t) { var f = flow(t, af.acc); run += f; return '<tr><td class="muted" style="white-space:nowrap">' + dt(t.date) + '</td><td>' + t.id + '</td><td>' + part(t) + '</td><td class="num in">' + (f > 0 ? tk(f) : '') + '</td><td class="num out">' + (f < 0 ? tk(-f) : '') + '</td><td class="num">' + tk(run) + '</td></tr>'; }).join('') +
        '</tbody><tfoot><tr><td colspan="3">Closing balance</td><td class="num">' + tk(din) + '</td><td class="num">' + tk(dout) + '</td><td class="num">' + tk(run) + '</td></tr></tfoot></table></div></div>';
      $('#aacc').onchange = function () { af.acc = this.value; R.accounts(c); };
      $('#acsv').onclick = function () { var b = DB.opening[af.acc]; csv('cashbook-' + af.acc + '.csv', [['Date', 'Voucher', 'Particulars', 'Debit', 'Credit', 'Balance'], ['2026-07-01', '', 'Opening balance', '', '', b]].concat(rs.map(function (t) { var f = flow(t, af.acc); b += f; return [t.date, t.id, t.desc + (t.type === 'contra' ? ' (Contra ' + ACCT_SHORT[t.from] + ' to ' + ACCT_SHORT[t.to] + ')' : ''), f > 0 ? f : '', f < 0 ? -f : '', b]; }))); };
    } else {
      var inc = {}, exp = {}; DB.txns.forEach(function (t) { if (!counted(t) || t.type === 'contra') return; var o = t.type === 'income' ? inc : exp; o[t.head] = (o[t.head] || 0) + t.amount; });
      var ti = sum(Object.keys(inc).map(function (k) { return inc[k]; })), te = sum(Object.keys(exp).map(function (k) { return exp[k]; }));
      var openT = sum(Object.keys(DB.opening).map(function (k) { return DB.opening[k]; }));
      function side(o) { return Object.keys(o).sort(function (a, b) { return o[b] - o[a]; }).map(function (k) { return '<tr><td>' + h(k) + '</td><td class="num">' + tk(o[k]) + '</td></tr>'; }).join(''); }
      el.innerHTML = '<div class="card"><div class="card-h"><h2>Receipts &amp; payments account</h2><button class="btn" id="aprint">Print</button></div><div class="grid g-2 card-b" id="rpbody">' +
        '<div><h3 style="margin:0 0 6px;font-size:1rem" class="in">Receipts</h3><table><tbody><tr><td>Opening balance (all accounts)</td><td class="num">' + tk(openT) + '</td></tr>' + side(inc) + '</tbody><tfoot><tr><td>Total</td><td class="num">' + tk(openT + ti) + '</td></tr></tfoot></table></div>' +
        '<div><h3 style="margin:0 0 6px;font-size:1rem" class="out">Payments</h3><table><tbody>' + side(exp) + '<tr><td>Closing balance (all accounts)</td><td class="num">' + tk(openT + ti - te) + '</td></tr></tbody><tfoot><tr><td>Total</td><td class="num">' + tk(openT + ti) + '</td></tr></tfoot></table></div>' +
        '</div><p class="card-b muted" style="margin:0;font-size:.88rem">Surplus of receipts over payments this year: <b style="color:var(--ink)">' + tk(ti - te) + '</b></p></div>';
      $('#aprint').onclick = function () { printDoc('<div class="doc"><div class="hd"><span class="logo">শ</span><div><h3>Shikkha Model College</h3><div class="muted">Receipts &amp; payments, FY ' + DB.fy + ' (to ' + dt(DB.today) + ')</div></div></div>' + $('#rpbody').innerHTML + '</div>'); };
    }
  };

  /* voucher entry: receipt (income), payment (expense) or contra (transfer between accounts) */
  var VTYPES = [['income', 'Receipt', 'Money received (income)'], ['expense', 'Payment', 'Money paid out (expense)'], ['contra', 'Contra', 'Transfer between Cash, Bank and bKash/Nagad']];
  function accOpts(name, val) { return '<select name="' + name + '" required>' + Object.keys(ACCT).map(function (k) { return '<option value="' + k + '"' + (k === val ? ' selected' : '') + '>' + ACCT[k] + '</option>'; }).join('') + '</select>'; }
  function voucherModal(done) {
    var bal = balances();
    var body = '<fieldset class="vtype"><legend>Voucher type</legend>' + VTYPES.map(function (v, i) {
        return '<label><input type="radio" name="vt" value="' + v[0] + '"' + (i ? '' : ' checked') + '><span><b>' + v[1] + '</b><small>' + v[2] + '</small></span></label>';
      }).join('') + '</fieldset>' +
      VTYPES.map(function (v) {
        if (v[0] !== 'contra') return '<div data-vt="' + v[0] + '" class="vpanel">' + txnForm(v[0]) + '</div>';
        return '<div data-vt="contra" class="vpanel"><div class="row"><label class="field">Date<input type="date" name="date" required value="' + DB.today + '" min="' + DB.fyStart + '"></label>' +
          '<label class="field">Amount (৳)<input type="number" name="amount" required min="1" step="1" inputmode="numeric"></label></div>' +
          '<div class="row"><label class="field">From account' + accOpts('from', 'Cash') + '</label><label class="field">To account' + accOpts('to', 'Bank') + '</label></div>' +
          '<label class="field">Narration<input name="desc" required maxlength="120" placeholder="e.g. Cash deposited to Sonali Bank, slip no. 4471"></label>' +
          '<p class="muted" style="margin:0;font-size:.85rem">A contra voucher only moves money between the college\'s own accounts. It is not income or expense and appears in both accounts\' cash books.</p></div>';
      }).join('') +
      '<p class="muted vbal" style="margin:0;font-size:.85rem">Balances now: ' + Object.keys(ACCT).map(function (k) { return ACCT_SHORT[k] + ' ' + tk(bal[k].closing); }).join(' · ') + '</p>' +
      '<p class="form-err" role="alert" id="verr"></p>';
    modal('New voucher', body, function (o) {
      var type = o.vt, err = $('#verr'), amt = Math.round(+o.amount);
      err.textContent = '';
      if (type === 'contra' && o.from === o.to) { err.textContent = 'From and To must be different accounts.'; return false; }
      var src = type === 'contra' ? o.from : type === 'expense' ? o.account : null;
      if (src && amt > bal[src].closing) { err.textContent = ACCT[src] + ' has only ' + tk(bal[src].closing) + '. Enter ' + tk(bal[src].closing) + ' or less.'; return false; }
      var t = addTxn(type, o);
      toast(t.id + ' saved' + (t.status === 'Pending' ? ', awaiting principal\'s approval' : ''));
      done();
    });
    var d = $('#dlg');
    function show() {
      var v = $('input[name=vt]:checked', d).value;
      $$('.vpanel', d).forEach(function (p) { var on = p.dataset.vt === v; p.hidden = !on; $$('input,select', p).forEach(function (i) { i.disabled = !on; }); });
      $('#verr').textContent = '';
    }
    $$('input[name=vt]', d).forEach(function (r) { r.addEventListener('change', show); });
    show();
  }

  /* notices */
  R.notices = function (c) {
    var list = DB.notices.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    c.innerHTML = '<div class="card"><div class="card-h"><h2>Notices on the public website</h2><button class="btn btn-p" id="nadd">+ New notice</button></div><div class="tbl-wrap"><table><thead><tr><th>Date</th><th>Title</th><th>Category</th><th>Status</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody>' +
      list.map(function (n) { return '<tr><td class="muted" style="white-space:nowrap">' + dt(n.date) + '</td><td>' + h(n.title) + '</td><td>' + h(n.cat) + '</td><td>' + (n.published ? '<span class="pill good">Published</span>' : '<span class="pill neutral">Draft</span>') + '</td><td style="white-space:nowrap"><button class="btn btn-sm" data-pub="' + n.id + '">' + (n.published ? 'Unpublish' : 'Publish') + '</button> <button class="btn btn-sm btn-danger" data-del="' + n.id + '" aria-label="Delete notice: ' + h(n.title) + '">Delete</button></td></tr>'; }).join('') +
      '</tbody></table></div></div>';
    $('#nadd').onclick = function () {
      modal('New notice', '<label class="field">Title (English)<input name="title" required maxlength="140"></label><label class="field">Title (Bangla, optional)<input name="titleBn" maxlength="140" lang="bn"></label><div class="row"><label class="field">Date<input type="date" name="date" required value="' + DB.today + '"></label><label class="field">Category<select name="cat"><option>General</option><option>Exam</option><option>Result</option><option>Admission</option><option>Holiday</option><option>Event</option></select></label></div><label class="field">Details (English, optional)<textarea name="body" maxlength="2000" placeholder="One paragraph per line"></textarea></label><label class="field">Details (Bangla, optional)<textarea name="bodyBn" maxlength="2000" lang="bn"></textarea></label><label class="field">Attachment (PDF)<input type="file" name="file" accept="application/pdf"><span style="font-size:.8rem">Prototype: the file is not uploaded.</span></label><label class="field" style="flex-direction:row;gap:6px;align-items:center"><input type="checkbox" name="pub" checked> Publish now</label>',
        function (o) {
          function paras(t) { return String(t || '').split(/\n+/).map(function (x) { return x.trim(); }).filter(Boolean); }
          var n = { id: Date.now(), date: o.date, title: o.title.trim(), cat: o.cat, published: !!o.pub };
          if (o.titleBn.trim()) n.titleBn = o.titleBn.trim();
          if (paras(o.body).length) n.body = paras(o.body);
          if (paras(o.bodyBn).length) n.bodyBn = paras(o.bodyBn);
          DB.notices.push(n); save(); R.notices(c); toast('Notice saved' + (n.published ? ', shown on the website' : ''));
        });
    };
    $$('[data-pub]', c).forEach(function (b) { b.onclick = function () { var n = DB.notices.filter(function (x) { return x.id == b.dataset.pub; })[0]; n.published = !n.published; save(); R.notices(c); }; });
    $$('[data-del]', c).forEach(function (b) { b.onclick = function () { DB.notices = DB.notices.filter(function (x) { return x.id != b.dataset.del; }); save(); R.notices(c); toast('Notice deleted'); }; });
  };

  /* student self-service */
  R.me = function (c) {
    var s = DB.students.filter(function (x) { return x.id === session.sid; })[0], f = feeStatus(s), r = result(s);
    var pays = DB.txns.filter(function (t) { return t.sid === s.id; });
    c.innerHTML = '<div class="grid g-4 mb">' + kpi('Class', s.cls + ', ' + s.group, 'Roll ' + s.roll + ' · Session ' + s.session) + kpi('Half-yearly GPA', r.gpa.toFixed(2), 'Grade ' + r.letter) +
      kpi('Tuition fee', f[0], dueMonths(s) ? tk(dueMonths(s) * s.fee) + ' outstanding' : 'Thank you') + kpi('Monthly tuition', tk(s.fee), 'Pay at the office or by bKash / Nagad') + '</div>' +
      '<div class="grid g-21"><div class="card"><div class="card-h"><h2>Marksheet</h2><button class="btn btn-sm btn-p" id="myp">Print</button></div>' + marksheetHTML(s.id) + '</div>' +
      '<div><div class="card mb"><div class="card-h"><h2>My payments</h2></div><div class="card-b">' + (pays.length ? pays.map(function (t) { return '<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--line)"><span>' + t.id + '<div class="muted" style="font-size:.85rem">' + dt(t.date) + '</div></span><b>' + tk(t.amount) + '</b></div>'; }).join('') : '<div class="empty">Older payments are in the office register.</div>') + '</div></div>' + noticeCard() + '</div></div>';
    $('#myp').onclick = function () { printDoc(marksheetHTML(s.id)); };
  };

  /* ---------- boot ---------- */
  shell();
  window.addEventListener('hashchange', route);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('#side').classList.contains('open')) sideMenu(false); });
  route();
})();
