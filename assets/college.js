/* Public pages that show the portal's data: notices and results. Reads the same data as the
   portal (portal/data.js plus changes saved in this browser), through portal/shared.js.
   Load after portal/data.js, portal/shared.js and assets/site.js. */
(function () {
  'use strict';
  var S = window.PCSite, SH = window.PCShared, DB = SH.load();
  var esc = S.esc, num = S.num, bnNum = S.bnNum;

  var MON_BN = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
  var MON_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var MON_BN_S = ['জানু', 'ফেব্রু', 'মার্চ', 'এপ্রি', 'মে', 'জুন', 'জুলা', 'আগ', 'সেপ্টে', 'অক্টো', 'নভে', 'ডিসে'];
  var CAT = { General: 'সাধারণ', Exam: 'পরীক্ষা', Result: 'ফলাফল', Admission: 'ভর্তি', Holiday: 'ছুটি', Event: 'অনুষ্ঠান' };
  function bi(bn, en, tag, attrs) { tag = tag || 'span'; return '<' + tag + (attrs || '') + ' data-en="' + esc(en) + '">' + bn + '</' + tag + '>'; }
  function parts(iso) { var p = iso.split('-'); return { y: p[0], m: +p[1] - 1, d: +p[2] }; }
  function longDate(iso) { var p = parts(iso); return bi(bnNum(p.d) + ' ' + MON_BN[p.m] + ' ' + bnNum(p.y), p.d + ' ' + MON_EN[p.m] + ' ' + p.y, 'time', ' datetime="' + iso + '"'); }
  function shortMonth(iso) { var p = parts(iso); return bi(MON_BN_S[p.m] + ' ' + bnNum(p.y), MON_EN[p.m].slice(0, 3) + ' ' + p.y, 'small'); }
  function cat(c) { return bi(CAT[c] || esc(c), esc(c)); }
  function title(n) { return { bn: esc(n.titleBn || n.title), en: esc(n.title) }; }
  function daysBetween(a, b) { return Math.round((new Date(b) - new Date(a)) / 864e5); }
  function isNew(n) { var d = daysBetween(n.date, DB.today); return d >= 0 && d <= 7; }

  /* published notices, newest first */
  function published() {
    return DB.notices.filter(function (n) { return n.published; })
      .sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id; });
  }
  function noticeHref(n) { return 'notice.html?id=' + encodeURIComponent(n.id); }
  function pdfLink(n) {
    if (!n.pdf) return '';
    var t = title(n);
    return '<a class="dl" href="' + esc(n.pdf) + '" download aria-label="' + t.bn + ' — পিডিএফ ডাউনলোড" data-en-label="' + t.en + ' — download PDF" data-pdf="' + esc(n.pdf) + '">' + bi('পিডিএফ', 'PDF') + '<span class="sz"></span></a>';
  }
  /* show each PDF's real size, read from the server */
  function sizes(el) {
    if (!window.fetch) return;
    el.querySelectorAll('[data-pdf]').forEach(function (a) {
      fetch(a.getAttribute('data-pdf'), { method: 'HEAD' }).then(function (r) {
        var n = +r.headers.get('content-length'); if (!r.ok || !n) return;
        var kb = Math.max(1, Math.round(n / 1024)), sz = a.querySelector('.sz');
        sz.setAttribute('data-en', ' (' + kb + ' KB)'); sz.removeAttribute('data-bn');
        sz.innerHTML = ' (' + bnNum(kb) + ' কেবি)'; S.refresh(sz.parentNode);
      }).catch(function () { /* size stays hidden */ });
    });
  }
  function item(n) {
    var p = parts(n.date), t = title(n);
    return '<li><div class="date">' + bi(bnNum(String(p.d).padStart(2, '0')), String(p.d).padStart(2, '0'), 'b') + shortMonth(n.date) + '</div>' +
      '<div><a class="t" href="' + noticeHref(n) + '" data-en="' + t.en + '">' + t.bn + '</a>' + (isNew(n) ? '<span class="tag" data-en="New">নতুন</span>' : '') +
      '<div class="n-meta">' + cat(n.cat) + '</div></div>' + pdfLink(n) + '</li>';
  }

  /* ---------- home: notice board and ticker ---------- */
  function home() {
    var list = published(), board = document.getElementById('home-notices'), tick = document.getElementById('ticker-list');
    if (board) {
      board.innerHTML = list.slice(0, 5).map(item).join('') || '<li>' + bi('এখন কোনো নোটিশ নেই।', 'No notices right now.') + '</li>';
      S.refresh(board); sizes(board);
    }
    if (tick) {
      var top = list.slice(0, 3);
      function li(n, hidden) { var t = title(n); return '<li' + (hidden ? ' aria-hidden="true"' : '') + '><a href="' + noticeHref(n) + '"' + (hidden ? ' tabindex="-1"' : '') + ' data-en="' + t.en + '">' + t.bn + '</a></li>'; }
      tick.innerHTML = top.map(function (n) { return li(n); }).join('') + top.map(function (n) { return li(n, true); }).join('');
      S.refresh(tick);
    }
  }

  /* ---------- notices list ---------- */
  function noticesPage(el) {
    var f = { q: '', cat: '' }, per = 10, page = 0;
    var cats = Object.keys(CAT);
    el.innerHTML = '<div class="box n-filter"><div class="form-inline">' +
      '<div class="field"><label for="nq" data-en="Search notices">নোটিশ খুঁজুন</label><input id="nq" type="search" placeholder="শিরোনাম লিখুন…" data-en-ph="Type a title…"></div>' +
      '<div class="field"><label for="ncat" data-en="Category">ধরন</label><select id="ncat"><option value="" data-en="All categories">সকল ধরন</option>' +
      cats.map(function (c) { return '<option value="' + c + '" data-en="' + c + '">' + CAT[c] + '</option>'; }).join('') + '</select></div></div>' +
      '<p class="n-count" role="status" id="ncount"></p></div><ul class="notices card" id="nlist"></ul><nav class="pager" id="npager" aria-label="পাতা" data-en-label="Pages"></nav>';
    var params = new URLSearchParams(location.search);
    if (params.get('cat') && CAT[params.get('cat')]) f.cat = params.get('cat');
    document.getElementById('ncat').value = f.cat;
    function draw() {
      var q = f.q.toLowerCase(), rows = published().filter(function (n) {
        return (!f.cat || n.cat === f.cat) && (!q || ((n.titleBn || '') + ' ' + n.title + ' ' + (n.memo || '')).toLowerCase().indexOf(q) > -1);
      });
      var pages = Math.max(1, Math.ceil(rows.length / per)); page = Math.min(page, pages - 1);
      var list = document.getElementById('nlist');
      list.innerHTML = rows.slice(page * per, page * per + per).map(item).join('') || '<li class="empty">' + bi('কোনো নোটিশ পাওয়া যায়নি।', 'No notices match.') + '</li>';
      document.getElementById('ncount').innerHTML = bi('মোট ' + bnNum(rows.length) + 'টি নোটিশ', rows.length + ' notice' + (rows.length === 1 ? '' : 's'));
      var pg = document.getElementById('npager');
      pg.innerHTML = pages < 2 ? '' : Array.from({ length: pages }, function (_, i) {
        return '<button type="button" class="btn ' + (i === page ? 'btn-primary' : 'btn-outline') + '" data-p="' + i + '"' + (i === page ? ' aria-current="page"' : '') + '>' + num(i + 1) + '</button>';
      }).join('');
      pg.querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () { page = +b.dataset.p; draw(); document.getElementById('nlist').focus(); }; });
      S.refresh(el); sizes(list);
    }
    document.getElementById('nlist').tabIndex = -1;
    document.getElementById('nq').addEventListener('input', function () { f.q = this.value.trim(); page = 0; draw(); });
    document.getElementById('ncat').addEventListener('change', function () { f.cat = this.value; page = 0; draw(); });
    draw();
  }

  /* ---------- one notice ---------- */
  function noticePage(el) {
    var id = new URLSearchParams(location.search).get('id'), list = published();
    var n = list.filter(function (x) { return String(x.id) === id; })[0];
    if (!n) {
      S.setTitle('নোটিশ পাওয়া যায়নি', 'Notice not found');
      el.innerHTML = '<div class="callout warn">' + bi('এই নোটিশটি পাওয়া যায়নি। এটি সরিয়ে নেওয়া হতে পারে।', 'This notice was not found. It may have been withdrawn.', 'p', ' style="margin:0"') + '</div><p><a class="btn btn-primary" href="notices.html" data-en="All notices">সকল নোটিশ</a></p>';
      S.refresh(el); return;
    }
    var t = title(n), i = list.indexOf(n), newer = list[i - 1], older = list[i + 1];
    S.setTitle(t.bn, t.en);
    var bn = n.bodyBn || n.body || [], en = n.body || n.bodyBn || [];
    if (typeof bn === 'string') bn = [bn]; if (typeof en === 'string') en = [en];
    el.innerHTML = '<article class="box notice-doc">' +
      '<dl class="kv n-head"><dt data-en="Date">তারিখ</dt><dd>' + longDate(n.date) + '</dd><dt data-en="Category">ধরন</dt><dd>' + cat(n.cat) + '</dd>' +
      (n.memo ? '<dt data-en="Memo no.">স্মারক নং</dt><dd>' + esc(n.memo) + '</dd>' : '') + '</dl>' +
      '<div class="prose">' + (bn.length ? bn.map(function (p, k) { return '<p data-en="' + esc(en[k] || p) + '">' + esc(p) + '</p>'; }).join('') : bi('বিস্তারিত সংযুক্ত পিডিএফে দেখুন।', 'See the attached PDF for details.', 'p')) + '</div>' +
      (n.cat === 'Result' ? '<p><a href="results.html" data-en="Look up a result →">ফলাফল দেখুন →</a></p>' : '') +
      '<div class="sign-off"><b data-en="Prof. Md. Abdul Karim">প্রফেসর মোঃ আব্দুল করিম</b>' + bi('অধ্যক্ষ, শিক্ষা মডেল কলেজ', 'Principal, Shikkha Model College') + '</div>' +
      (n.pdf ? '<p class="n-actions"><a class="btn btn-primary" href="' + esc(n.pdf) + '" download data-pdf="' + esc(n.pdf) + '">' + bi('পিডিএফ ডাউনলোড', 'Download PDF') + '<span class="sz"></span></a> <a class="btn btn-outline" href="' + esc(n.pdf) + '" target="_blank" rel="noopener">' + bi('পিডিএফ খুলুন', 'Open PDF') + '<span class="sr-only" data-en=" (opens in a new tab)"> (নতুন ট্যাবে খুলবে)</span></a></p>' : '') +
      '</article><nav class="n-nav" aria-label="অন্যান্য নোটিশ" data-en-label="Other notices">' +
      (newer ? '<a href="' + noticeHref(newer) + '">' + bi('← নতুনতর', '← Newer') + ': <span data-en="' + title(newer).en + '">' + title(newer).bn + '</span></a>' : '<span></span>') +
      (older ? '<a href="' + noticeHref(older) + '">' + bi('পুরনো', 'Older') + ': <span data-en="' + title(older).en + '">' + title(older).bn + '</span> →</a>' : '') +
      '</nav><p><a href="notices.html" data-en="← All notices">← সকল নোটিশ</a></p>';
    S.refresh(el); sizes(el);
  }

  /* ---------- results lookup ---------- */
  var SUB_BN = { BAN: 'বাংলা', ENG: 'ইংরেজি', ICT: 'তথ্য ও যোগাযোগ প্রযুক্তি', PHY: 'পদার্থবিজ্ঞান', CHE: 'রসায়ন', HMA: 'উচ্চতর গণিত', BIO: 'জীববিজ্ঞান',
    ECO: 'অর্থনীতি', CIV: 'পৌরনীতি ও সুশাসন', HIS: 'ইতিহাস', LOG: 'যুক্তিবিদ্যা', ACC: 'হিসাববিজ্ঞান', BOM: 'ব্যবসায় সংগঠন ও ব্যবস্থাপনা', FIN: 'ফিন্যান্স, ব্যাংকিং ও বিমা' };
  var SUB_EN = { BOM: 'Business Organisation & Management', FIN: 'Finance, Banking & Insurance', ICT: 'Information & Communication Technology', HMA: 'Higher Mathematics', CIV: 'Civics & Good Governance' };
  var GRP = { Science: 'বিজ্ঞান', Humanities: 'মানবিক', Business: 'ব্যবসায় শিক্ষা' };
  var CLS = { XI: 'একাদশ', XII: 'দ্বাদশ' };
  function resultsPage(el) {
    el.innerHTML = '<form class="box form" id="rform" novalidate>' +
      '<div class="err-summary" id="rerr" tabindex="-1" hidden></div>' +
      '<div class="row"><div class="field"><label for="rexam" data-en="Examination">পরীক্ষা</label><select id="rexam"><option value="hy2026" data-en="Half-yearly exam 2026">অর্ধবার্ষিক পরীক্ষা ২০২৬</option></select></div>' +
      '<div class="field"><label for="rcls"><span data-en="Class">শ্রেণি</span> <span class="req" aria-hidden="true">*</span></label><select id="rcls" required aria-describedby="rcls-e"><option value="" data-en="Choose class">শ্রেণি বাছাই করুন</option>' +
      Object.keys(CLS).map(function (c) { return '<option value="' + c + '" data-en="Class ' + c + '">' + CLS[c] + ' শ্রেণি</option>'; }).join('') + '</select><span class="error" id="rcls-e"></span></div></div>' +
      '<div class="row"><div class="field"><label for="rgrp"><span data-en="Group">বিভাগ</span> <span class="req" aria-hidden="true">*</span></label><select id="rgrp" required aria-describedby="rgrp-e"><option value="" data-en="Choose group">বিভাগ বাছাই করুন</option>' +
      Object.keys(GRP).map(function (g) { return '<option value="' + g + '" data-en="' + g + '">' + GRP[g] + '</option>'; }).join('') + '</select><span class="error" id="rgrp-e"></span></div>' +
      '<div class="field"><label for="rroll"><span data-en="Roll number">রোল নম্বর</span> <span class="req" aria-hidden="true">*</span></label><input id="rroll" inputmode="numeric" autocomplete="off" maxlength="4" required aria-describedby="rroll-h rroll-e">' +
      '<span class="hint" id="rroll-h" data-en="Class roll, for example 12">শ্রেণি রোল, যেমন ১২</span><span class="error" id="rroll-e"></span></div></div>' +
      '<div><button class="btn btn-primary" type="submit" data-en="Show result">ফলাফল দেখুন</button></div></form><div id="rout" tabindex="-1"></div>';
    S.refresh(el);
    var form = document.getElementById('rform'), out = document.getElementById('rout'), sum = document.getElementById('rerr');
    function setErr(id, bn, en) {
      var f = document.getElementById(id), e = document.getElementById(id + '-e');
      f.setAttribute('aria-invalid', bn ? 'true' : 'false');
      e.removeAttribute('data-bn'); e.setAttribute('data-en', en || ''); e.innerHTML = bn || '';
      return bn ? { id: id, bn: bn, en: en } : null;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var cls = form.rcls.value, grp = form.rgrp.value, rollTxt = form.rroll.value.trim().replace(/[০-৯]/g, function (d) { return '০১২৩৪৫৬৭৮৯'.indexOf(d); });
      var errs = [
        setErr('rcls', cls ? '' : 'শ্রেণি বাছাই করুন।', 'Choose a class.'),
        setErr('rgrp', grp ? '' : 'বিভাগ বাছাই করুন।', 'Choose a group.'),
        setErr('rroll', !rollTxt ? 'রোল নম্বর লিখুন।' : /^\d{1,4}$/.test(rollTxt) && +rollTxt > 0 ? '' : 'শুধু অঙ্কে রোল নম্বর লিখুন, যেমন ১২।',
          !rollTxt ? 'Enter the roll number.' : 'Enter the roll number in digits only, for example 12.')
      ].filter(Boolean);
      if (errs.length) {
        sum.hidden = false; out.innerHTML = '';
        sum.innerHTML = bi('ফরমে ' + bnNum(errs.length) + 'টি সমস্যা আছে', 'There ' + (errs.length === 1 ? 'is 1 problem' : 'are ' + errs.length + ' problems') + ' with the form', 'h2') +
          '<ul>' + errs.map(function (x) { return '<li><a href="#' + x.id + '" data-en="' + esc(x.en) + '">' + x.bn + '</a></li>'; }).join('') + '</ul>';
        S.refresh(form); sum.focus(); return;
      }
      sum.hidden = true; sum.innerHTML = '';
      S.refresh(form);
      var s = DB.students.filter(function (x) { return x.cls === cls && x.group === grp && x.roll === +rollTxt; })[0];
      if (!s) {
        out.innerHTML = '<div class="callout warn" role="alert">' + bi('এই শ্রেণি, বিভাগ ও রোলে কোনো ফলাফল পাওয়া যায়নি। তথ্য যাচাই করে আবার চেষ্টা করুন। (নমুনা তথ্যে রোল ১ থেকে ' + bnNum(grp === 'Science' ? 50 : 35) + ' পর্যন্ত আছে।)',
          'No result was found for this class, group and roll. Check the details and try again. (The sample data has rolls 1 to ' + (grp === 'Science' ? 50 : 35) + '.)', 'p', ' style="margin:0"') + '</div>';
        S.refresh(out); out.focus(); return;
      }
      out.innerHTML = marksheet(s); S.refresh(out); out.focus();
      document.getElementById('rprint').onclick = function () { window.print(); };
    });
  }
  function marksheet(s) {
    var r = SH.result(DB, s), mk = DB.marks[s.id] || {};
    var rows = DB.subjects[s.group].map(function (sub) {
      var v = mk[sub.code], g = SH.grade(v), ab = v === SH.ABSENT;
      return '<tr><td>' + bi(SUB_BN[sub.code] || sub.name, SUB_EN[sub.code] || sub.name) + (sub.fourth ? ' ' + bi('(৪র্থ বিষয়)', '(4th subject)', 'span', ' class="muted-s"') : '') + '</td>' +
        '<td class="num">' + num(100) + '</td><td class="num">' + (ab ? bi('অনুপস্থিত', 'Absent') : num(v === '' || v == null ? '—' : v)) + '</td>' +
        '<td>' + g[0] + '</td><td class="num">' + num(g[1].toFixed(2)) + '</td></tr>';
    }).join('');
    return '<section class="box marksheet" aria-labelledby="ms-h">' +
      '<div class="ms-head"><div class="logo" aria-hidden="true">শ</div><div><h2 id="ms-h" data-en="Academic transcript">একাডেমিক ট্রান্সক্রিপ্ট</h2>' + bi('অর্ধবার্ষিক পরীক্ষা ২০২৬ · শিক্ষা মডেল কলেজ, পল্লবী, মিরপুর, ঢাকা-১২১৬', 'Half-yearly exam 2026 · Shikkha Model College, Pallabi, Mirpur, Dhaka-1216', 'p') + '</div></div>' +
      '<dl class="kv ms-info"><dt data-en="Name">নাম</dt><dd>' + esc(s.name) + '</dd><dt data-en="Student ID">শিক্ষার্থী আইডি</dt><dd>' + num(s.id) + '</dd>' +
      '<dt data-en="Class">শ্রেণি</dt><dd>' + bi(CLS[s.cls], s.cls) + '</dd><dt data-en="Group">বিভাগ</dt><dd>' + bi(GRP[s.group], s.group) + '</dd>' +
      '<dt data-en="Roll">রোল</dt><dd>' + num(s.roll) + '</dd><dt data-en="Session">সেশন</dt><dd>' + num(s.session) + '</dd></dl>' +
      '<div class="tbl-wrap"><table class="tbl"><caption class="sr-only" data-en="Subject-wise marks and grades">বিষয়ভিত্তিক নম্বর ও গ্রেড</caption><thead><tr><th scope="col" data-en="Subject">বিষয়</th><th scope="col" class="num" data-en="Full marks">পূর্ণমান</th><th scope="col" class="num" data-en="Marks">প্রাপ্ত নম্বর</th><th scope="col" data-en="Grade">গ্রেড</th><th scope="col" class="num" data-en="Point">পয়েন্ট</th></tr></thead>' +
      '<tbody>' + rows + '</tbody><tfoot><tr><td data-en="Total">মোট</td><td class="num">' + num(DB.subjects[s.group].length * 100) + '</td><td class="num">' + num(r.total) + '</td><td>' + r.letter + '</td><td class="num">GPA ' + num(r.gpa.toFixed(2)) + '</td></tr></tfoot></table></div>' +
      '<p class="ms-result">' + bi('ফলাফল:', 'Result:') + ' <b class="' + (r.fail ? 'fail' : 'pass') + '">' + (r.fail ? bi('অকৃতকার্য', 'Failed') : bi('উত্তীর্ণ', 'Passed')) + '</b> · GPA <b>' + num(r.gpa.toFixed(2)) + '</b> (' + r.letter + ')</p>' +
      bi('৪র্থ বিষয়ে ২.০০-এর বেশি পয়েন্ট জিপিএ-তে যোগ হয়। কোনো আবশ্যিক বিষয়ে অকৃতকার্য বা অনুপস্থিত থাকলে ফলাফল F।', 'Points above 2.00 in the 4th subject are added to the GPA. A fail or absence in any main subject makes the result F.', 'p', ' class="hint"') +
      '<p class="no-print"><button type="button" class="btn btn-outline" id="rprint" data-en="Print marksheet">মার্কশিট প্রিন্ট করুন</button></p></section>';
  }

  window.PCCollege = { db: DB, published: published, title: title, home: home, notices: noticesPage, notice: noticePage, results: resultsPage };
  var page = document.body.getAttribute('data-page');
  if (page === 'home') home();
  var mount = document.getElementById('app');
  if (mount && page === 'notices') noticesPage(mount);
  if (mount && page === 'notice') noticePage(mount);
  if (mount && page === 'results') resultsPage(mount);
})();
