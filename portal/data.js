/* Sample data for the Pallabi College portal prototype.
   Everything here is invented. A seeded random generator keeps it the same on every load. */
(function () {
  'use strict';

  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var r = rng(20261209);
  function pick(a) { return a[Math.floor(r() * a.length)]; }
  function int(a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function gauss() { return (r() + r() + r() + r() - 2) / 0.58; }
  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }
  function iso(y, m, d) { return y + '-' + pad(m, 2) + '-' + pad(d, 2); }

  var SUBJECTS = {
    Science: [
      { code: 'BAN', name: 'Bangla' }, { code: 'ENG', name: 'English' }, { code: 'ICT', name: 'ICT' },
      { code: 'PHY', name: 'Physics' }, { code: 'CHE', name: 'Chemistry' }, { code: 'HMA', name: 'Higher Math' },
      { code: 'BIO', name: 'Biology', fourth: true }
    ],
    Humanities: [
      { code: 'BAN', name: 'Bangla' }, { code: 'ENG', name: 'English' }, { code: 'ICT', name: 'ICT' },
      { code: 'ECO', name: 'Economics' }, { code: 'CIV', name: 'Civics' }, { code: 'HIS', name: 'History' },
      { code: 'LOG', name: 'Logic', fourth: true }
    ],
    Business: [
      { code: 'BAN', name: 'Bangla' }, { code: 'ENG', name: 'English' }, { code: 'ICT', name: 'ICT' },
      { code: 'ACC', name: 'Accounting' }, { code: 'BOM', name: 'Business Org.' }, { code: 'FIN', name: 'Finance' },
      { code: 'ECO', name: 'Economics', fourth: true }
    ]
  };

  var MALE = ['Mahin', 'Tanvir', 'Rakib', 'Sabbir', 'Arif', 'Fahim', 'Nayeem', 'Shakil', 'Imran', 'Rifat', 'Siam', 'Tahmid', 'Ashik', 'Rasel', 'Sakib', 'Junaid', 'Mehedi', 'Hasib', 'Ayan', 'Zarif'];
  var FEMALE = ['Nusrat', 'Sadia', 'Tasnim', 'Farzana', 'Mim', 'Jannatul', 'Sumaiya', 'Anika', 'Raisa', 'Tahsin', 'Nabila', 'Lamia', 'Afroza', 'Sharmin', 'Ishrat', 'Maliha'];
  var LAST = ['Rahman', 'Hossain', 'Islam', 'Ahmed', 'Khan', 'Chowdhury', 'Uddin', 'Sarker', 'Haque', 'Karim', 'Alam', 'Talukder', 'Mollah', 'Bhuiyan'];
  var HINDU = [['Sourav', 'Saha'], ['Arpita', 'Das'], ['Priya', 'Roy'], ['Joy', 'Paul'], ['Ananya', 'Ghosh'], ['Rahul', 'Dey']];
  var GUARD = ['Md. Abul Kalam', 'Md. Nurul Islam', 'Md. Shahidul Haque', 'Abdur Rahim', 'Md. Mizanur Rahman', 'Md. Jahangir Alam', 'Md. Faruk Hossain', 'Md. Delwar Hossain', 'Md. Rafiqul Islam', 'Md. Kamrul Hasan'];

  var GROUPS = [['Science', 1, 1200], ['Humanities', 2, 1000], ['Business', 3, 1000]];
  var students = [];
  ['XI', 'XII'].forEach(function (cls, ci) {
    GROUPS.forEach(function (g) {
      var n = g[0] === 'Science' ? 50 : 35;
      for (var i = 1; i <= n; i++) {
        var name, h = r();
        if (h < 0.08) { var hp = pick(HINDU); name = hp[0] + ' ' + hp[1]; }
        else if (h < 0.55) name = pick(MALE) + ' ' + pick(LAST);
        else name = pick(FEMALE) + ' ' + (r() < 0.5 ? 'Akter' : pick(LAST));
        var behind = r() < 0.62 ? 0 : r() < 0.6 ? 1 : int(2, 4);
        students.push({
          id: (ci === 0 ? '26' : '25') + g[1] + pad(i, 3),
          roll: i,
          name: name,
          cls: cls,
          group: g[0],
          session: ci === 0 ? '2026-27' : '2025-26',
          guardian: pick(GUARD),
          phone: '01700-' + pad(int(100, 999), 3) + pad(int(100, 999), 3),
          fee: g[2],
          paidThrough: 5 - behind,          /* fiscal month index: 0 = July ... 5 = December */
          ability: Math.max(30, Math.min(94, 64 + gauss() * 13))
        });
      }
    });
  });

  var marks = {};
  students.forEach(function (s) {
    var m = {};
    SUBJECTS[s.group].forEach(function (sub) {
      m[sub.code] = Math.round(Math.max(12, Math.min(98, s.ability + gauss() * 10 + (sub.code === 'ICT' ? 6 : 0))));
    });
    marks[s.id] = m;
    delete s.ability;
  });

  /* Transactions, fiscal year 2026-27 (1 July 2026 to 9 December 2026) */
  var txns = [];
  var mr = 0, dv = 0;
  function inc(date, head, desc, amount, account) {
    txns.push({ id: 'MR-' + pad(++mr, 4), date: date, type: 'income', head: head, desc: desc, amount: amount, account: account, status: 'Approved' });
  }
  function exp(date, head, desc, amount, account, status) {
    txns.push({ id: 'DV-' + pad(++dv, 4), date: date, type: 'expense', head: head, desc: desc, amount: amount, account: account, status: status || 'Approved' });
  }
  var months = [[2026, 7, 31], [2026, 8, 31], [2026, 9, 30], [2026, 10, 31], [2026, 11, 30], [2026, 12, 9]];
  var monthNames = ['July', 'August', 'September', 'October', 'November', 'December'];
  months.forEach(function (mm, mi) {
    var y = mm[0], m = mm[1], last = mm[2];
    /* tuition in weekly batches */
    [3, 10, 17, 24].forEach(function (d, bi) {
      if (d > last) return;
      var receipts = int(40, 62) - (mi === 5 ? 18 : 0);
      inc(iso(y, m, d), 'Tuition fee', 'Tuition fee collection, ' + monthNames[mi] + ' (' + receipts + ' receipts)', receipts * 1080 + int(0, 9) * 100, bi % 2 ? 'Mobile' : 'Cash');
    });
    if (mi === 0) {
      inc(iso(y, m, 8), 'Admission fee', 'Class XI admission, 1st merit list (96 students)', 96 * 5500, 'Bank');
      inc(iso(y, m, 22), 'Admission fee', 'Class XI admission, 2nd merit list (24 students)', 24 * 5500, 'Bank');
      inc(iso(y, m, 15), 'Session charge', 'Session charge 2026-27, Class XII', 120 * 1500, 'Bank');
    }
    if (mi === 1) inc(iso(y, m, 5), 'Session charge', 'Session charge 2026-27, Class XI', 120 * 1500, 'Bank');
    if (mi === 2) inc(iso(y, m, 2), 'Exam fee', 'Half-yearly exam fee, Classes XI & XII', 240 * 700, 'Cash');
    if (mi === 3) inc(iso(y, m, 14), 'Govt. grant', 'Development grant, DSHE (ICT lab upgrade)', 250000, 'Bank');
    if (mi === 4) {
      inc(iso(y, m, 4), 'Exam fee', 'HSC test exam fee, Class XII', 120 * 900, 'Cash');
      inc(iso(y, m, 12), 'Form fill-up', 'HSC 2027 form fill-up (Board fee collected)', 118 * 2780, 'Bank');
    }
    if (mi % 2 === 0) inc(iso(y, m, Math.min(27, last)), 'Other income', 'Auditorium rent / form sale', int(8, 25) * 1000, 'Cash');
    inc(iso(y, m, Math.min(28, last)), 'Other income', 'Bank interest', int(1800, 3200), 'Bank');

    /* expenses */
    if (5 <= last) {
      exp(iso(y, m, 5), 'Salary', 'Non-MPO teachers salary, ' + ['June'].concat(monthNames)[mi] + ' (12 teachers)', 156000, 'Bank');
      exp(iso(y, m, 5), 'Salary', 'Office & support staff salary (8 staff)', 72000, 'Bank');
    }
    var util = mi === 5 ? 'Pending' : 'Approved';
    if (mi < 5) {
      exp(iso(y, m, 12), 'Utilities', 'DESCO electricity bill', int(28, 41) * 1000 + int(0, 9) * 100, 'Bank');
      exp(iso(y, m, 14), 'Utilities', 'Dhaka WASA water bill', int(55, 70) * 100, 'Bank');
      exp(iso(y, m, 15), 'Utilities', 'Internet (40 Mbps) bill', 3500, 'Mobile');
    } else {
      exp(iso(y, m, 8), 'Utilities', 'DESCO electricity bill', 33600, 'Bank', util);
    }
    exp(iso(y, m, Math.min(18, last)), 'Stationery & printing', 'Office stationery, register books, printer toner', int(6, 14) * 1000, 'Cash', mi === 5 ? 'Pending' : 'Approved');
    if (mi === 1) exp(iso(y, m, 20), 'Maintenance', 'Classroom fan & light repair, Building B', 38500, 'Cash');
    if (mi === 3) exp(iso(y, m, 21), 'Maintenance', 'ICT lab: 10 desktop computers', 412000, 'Bank');
    if (mi === 4) exp(iso(y, m, 9), 'Maintenance', 'Roof waterproofing, Building A', 86000, 'Bank');
    if (mi === 2) exp(iso(y, m, 10), 'Exam expenses', 'Half-yearly exam: question printing & invigilation', 64000, 'Cash');
    if (mi === 4) {
      exp(iso(y, m, 6), 'Exam expenses', 'HSC test exam: question printing & invigilation', 58000, 'Cash');
      exp(iso(y, m, 20), 'Board fees', 'HSC 2027 form fill-up fee remitted to Dhaka Board', 118 * 2780, 'Bank');
    }
    if (mi === 1) exp(iso(y, m, 15), 'Events', 'National Mourning Day programme', 12000, 'Cash');
    if (mi === 3) exp(iso(y, m, 22), 'Events', 'Science fair 2026', 46000, 'Cash');
    if (mi === 0) exp(iso(y, m, 28), 'Events', 'Freshers\' reception, Class XI', 54000, 'Cash');
    if (mi === 5) exp(iso(y, m, 9), 'Events', 'Victory Day programme & lighting (advance)', 35000, 'Cash', 'Pending');
  });
  txns.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });

  /* Contra vouchers: money moved between the college's own accounts (not income or expense).
     On the 25th the bKash/Nagad merchant balance is settled to the bank, and cash above
     ৳ 80,000 is deposited, so the cash box never holds much. */
  var opening = { Cash: 85000, Bank: 1840000, Mobile: 0 }, cv = 0;
  function balanceOn(date) {
    var b = { Cash: opening.Cash, Bank: opening.Bank, Mobile: opening.Mobile };
    txns.forEach(function (t) {
      if (t.date > date || t.status !== 'Approved') return;
      if (t.type === 'contra') { b[t.from] -= t.amount; b[t.to] += t.amount; }
      else b[t.account] += t.type === 'income' ? t.amount : -t.amount;
    });
    return b;
  }
  function contra(date, from, to, desc, amount) {
    txns.push({ id: 'CV-' + pad(++cv, 4), date: date, type: 'contra', head: 'Contra', desc: desc, amount: amount, from: from, to: to, status: 'Approved' });
  }
  months.slice(0, 5).forEach(function (mm, mi) {
    var d = iso(mm[0], mm[1], 25), b = balanceOn(d);
    var mob = Math.floor(b.Mobile / 1000) * 1000;
    if (mob > 0) contra(d, 'Mobile', 'Bank', 'bKash / Nagad merchant settlement, ' + monthNames[mi], mob);
    var cash = Math.floor((b.Cash - 80000) / 1000) * 1000;
    if (cash > 0) contra(d, 'Cash', 'Bank', 'Cash deposited to Sonali Bank, ' + monthNames[mi], cash);
  });
  contra('2026-12-07', 'Bank', 'Cash', 'Cash withdrawn for Victory Day programme', 40000);
  txns.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });

  var notices = [
    { id: 1, date: '2026-12-08', title: 'College closed on 16 December for Victory Day', cat: 'Holiday', published: true },
    { id: 2, date: '2026-12-05', title: 'HSC test exam 2027 schedule', cat: 'Exam', published: true },
    { id: 3, date: '2026-11-28', title: 'Annual sports competition 2026: registration', cat: 'Event', published: true },
    { id: 4, date: '2026-11-20', title: 'Degree (pass) 2nd year form fill-up notice', cat: 'Exam', published: true },
    { id: 5, date: '2026-11-12', title: 'Half-yearly exam results, Class XI', cat: 'Result', published: true },
    { id: 6, date: '2026-12-10', title: 'Winter vacation schedule (draft)', cat: 'Holiday', published: false }
  ];

  window.PC_SEED = {
    version: 4,
    today: '2026-12-09',
    fy: '2026-27',
    fyStart: '2026-07-01',
    monthNames: monthNames,
    opening: opening,
    subjects: SUBJECTS,
    students: students,
    marks: marks,
    txns: txns,
    notices: notices,
    counters: { mr: mr, dv: dv, cv: cv }
  };
})();
