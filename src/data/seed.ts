/* Sample data for the Shikkha Model College portal prototype.
   Everything here is invented. A seeded random generator keeps it the same on every load. */
import type { Account, Group, Marks, Notice, Seed, Student, Subject, Txn } from './types';

function buildSeed(): Seed {

  function rng(seed: number) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  var r = rng(20261209);
  function pick<T>(a: T[]): T { return a[Math.floor(r() * a.length)]; }
  function int(a: number, b: number) { return a + Math.floor(r() * (b - a + 1)); }
  function gauss() { return (r() + r() + r() + r() - 2) / 0.58; }
  function pad(n: number | string, w: number) { n = String(n); while (n.length < w) n = '0' + n; return n; }
  function iso(y: number, m: number, d: number) { return y + '-' + pad(m, 2) + '-' + pad(d, 2); }

  var SUBJECTS: Record<Group, Subject[]> = {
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
  var HINDU: [string, string][] = [['Sourav', 'Saha'], ['Arpita', 'Das'], ['Priya', 'Roy'], ['Joy', 'Paul'], ['Ananya', 'Ghosh'], ['Rahul', 'Dey']];
  var GUARD = ['Md. Abul Kalam', 'Md. Nurul Islam', 'Md. Shahidul Haque', 'Abdur Rahim', 'Md. Mizanur Rahman', 'Md. Jahangir Alam', 'Md. Faruk Hossain', 'Md. Delwar Hossain', 'Md. Rafiqul Islam', 'Md. Kamrul Hasan'];

  var GROUPS: [Group, number, number][] = [['Science', 1, 1200], ['Humanities', 2, 1000], ['Business', 3, 1000]];
  var students: (Student & { ability?: number })[] = [];
  (['XI', 'XII'] as const).forEach(function (cls, ci) {
    GROUPS.forEach(function (g) {
      var n = g[0] === 'Science' ? 50 : 35;
      for (var i = 1; i <= n; i++) {
        var name: string, h = r();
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

  var marks: Record<string, Marks> = {};
  students.forEach(function (s) {
    var m: Marks = {};
    SUBJECTS[s.group].forEach(function (sub) {
      m[sub.code] = Math.round(Math.max(12, Math.min(98, s.ability! + gauss() * 10 + (sub.code === 'ICT' ? 6 : 0))));
    });
    marks[s.id] = m;
    delete s.ability;
  });

  /* Transactions, fiscal year 2026-27 (1 July 2026 to 9 December 2026) */
  var txns: Txn[] = [];
  var mr = 0, dv = 0;
  function inc(date: string, head: string, desc: string, amount: number, account: Account) {
    txns.push({ id: 'MR-' + pad(++mr, 4), date: date, type: 'income', head: head, desc: desc, amount: amount, account: account, status: 'Approved' });
  }
  function exp(date: string, head: string, desc: string, amount: number, account: Account, status?: Txn['status']) {
    txns.push({ id: 'DV-' + pad(++dv, 4), date: date, type: 'expense', head: head, desc: desc, amount: amount, account: account, status: status || 'Approved' });
  }
  var months: [number, number, number][] = [[2026, 7, 31], [2026, 8, 31], [2026, 9, 30], [2026, 10, 31], [2026, 11, 30], [2026, 12, 9]];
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
    var util: Txn['status'] = mi === 5 ? 'Pending' : 'Approved';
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
  var opening: Record<Account, number> = { Cash: 85000, Bank: 1840000, Mobile: 0 }, cv = 0;
  function balanceOn(date: string) {
    var b: Record<Account, number> = { Cash: opening.Cash, Bank: opening.Bank, Mobile: opening.Mobile };
    txns.forEach(function (t) {
      if (t.date > date || t.status !== 'Approved') return;
      if (t.type === 'contra') { b[t.from!] -= t.amount; b[t.to!] += t.amount; }
      else b[t.account!] += t.type === 'income' ? t.amount : -t.amount;
    });
    return b;
  }
  function contra(date: string, from: Account, to: Account, desc: string, amount: number) {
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

  /* Notices shown on the public website. title/body are English, titleBn/bodyBn Bangla;
     notices added in the portal may have only a title. */
  var notices: Notice[] = [
    { id: 1, date: '2026-12-08', cat: 'Holiday', published: true, memo: 'SMC/Admin/2026/412', pdf: '/files/notices/notice-1.pdf',
      title: 'College closed on 16 December for Victory Day', titleBn: 'মহান বিজয় দিবস উপলক্ষে ১৬ ডিসেম্বর কলেজ বন্ধ থাকবে',
      body: ['The college will remain closed on Wednesday, 16 December 2026 for Great Victory Day. Classes and office work resume on Thursday, 17 December.',
        'Teachers, staff and students are requested to join the programme on campus: hoisting the national flag at 8:00 am, wreath-laying at the memorial, and a discussion and cultural programme at 10:00 am in the auditorium.',
        'The campus will be lit up on the evening of 15 and 16 December.'],
      bodyBn: ['মহান বিজয় দিবস উপলক্ষে আগামী ১৬ ডিসেম্বর ২০২৬, বুধবার কলেজ বন্ধ থাকবে। ১৭ ডিসেম্বর বৃহস্পতিবার থেকে যথারীতি ক্লাস ও অফিস চলবে।',
        'দিবসটি উপলক্ষে সকাল ৮টায় জাতীয় পতাকা উত্তোলন, স্মৃতিস্তম্ভে পুষ্পস্তবক অর্পণ এবং সকাল ১০টায় মিলনায়তনে আলোচনা সভা ও সাংস্কৃতিক অনুষ্ঠানে শিক্ষক, কর্মচারী ও শিক্ষার্থীদের উপস্থিত থাকার জন্য অনুরোধ করা হলো।',
        '১৫ ও ১৬ ডিসেম্বর সন্ধ্যায় কলেজ ক্যাম্পাস আলোকসজ্জিত থাকবে।'] },
    { id: 2, date: '2026-12-05', cat: 'Exam', published: true, memo: 'SMC/Exam/2026/398', pdf: '/files/notices/notice-2.pdf',
      title: 'HSC test exam 2027 schedule', titleBn: 'এইচএসসি টেস্ট পরীক্ষা ২০২৭-এর সময়সূচি',
      body: ['The HSC test examination 2027 for Class XII will start on Sunday, 20 December 2026 and end on Thursday, 7 January 2027. Exams begin at 10:00 am.',
        'Admit cards will be given out from the exam committee room on 17 and 19 December. Students must clear all tuition fees up to December and the test exam fee of ৳ 900 to collect the admit card.',
        'The full subject-wise schedule is in the attached PDF. Practical exams will be held by each department after the written exams.'],
      bodyBn: ['দ্বাদশ শ্রেণির এইচএসসি টেস্ট পরীক্ষা ২০২৭ আগামী ২০ ডিসেম্বর ২০২৬, রবিবার শুরু হয়ে ৭ জানুয়ারি ২০২৭, বৃহস্পতিবার শেষ হবে। প্রতিদিন পরীক্ষা সকাল ১০টায় শুরু হবে।',
        '১৭ ও ১৯ ডিসেম্বর পরীক্ষা কমিটির কক্ষ থেকে প্রবেশপত্র বিতরণ করা হবে। প্রবেশপত্র নিতে ডিসেম্বর পর্যন্ত সকল বেতন ও টেস্ট পরীক্ষার ফি ৯০০ টাকা পরিশোধ করতে হবে।',
        'বিষয়ভিত্তিক বিস্তারিত সময়সূচি সংযুক্ত পিডিএফে দেওয়া হলো। লিখিত পরীক্ষার পর সংশ্লিষ্ট বিভাগ ব্যবহারিক পরীক্ষা নেবে।'] },
    { id: 3, date: '2026-11-28', cat: 'Event', published: true, memo: 'SMC/Sports/2026/371', pdf: '/files/notices/notice-3.pdf',
      title: 'Annual sports competition 2026: registration', titleBn: 'বার্ষিক ক্রীড়া প্রতিযোগিতা ২০২৬: নাম নিবন্ধন',
      body: ['The annual sports competition 2026 will be held on the college playground on 12 and 13 January 2027.',
        'Students who wish to take part must register with their class teacher or the physical education instructor by 15 December 2026. Each student may enter up to three individual events.',
        'Events include 100 m and 200 m races, long jump, high jump, shot put, badminton, chess and a tug of war between groups.'],
      bodyBn: ['আগামী ১২ ও ১৩ জানুয়ারি ২০২৭ কলেজ মাঠে বার্ষিক ক্রীড়া প্রতিযোগিতা ২০২৬ অনুষ্ঠিত হবে।',
        'অংশগ্রহণে আগ্রহী শিক্ষার্থীদের ১৫ ডিসেম্বর ২০২৬-এর মধ্যে শ্রেণিশিক্ষক অথবা শারীরিক শিক্ষা প্রশিক্ষকের কাছে নাম নিবন্ধন করতে হবে। একজন শিক্ষার্থী সর্বোচ্চ তিনটি একক ইভেন্টে অংশ নিতে পারবে।',
        'ইভেন্টসমূহ: ১০০ ও ২০০ মিটার দৌড়, দীর্ঘ লাফ, উচ্চ লাফ, গোলক নিক্ষেপ, ব্যাডমিন্টন, দাবা এবং গ্রুপভিত্তিক রশি টানাটানি।'] },
    { id: 4, date: '2026-11-20', cat: 'Exam', published: true, memo: 'SMC/Degree/2026/355', pdf: '/files/notices/notice-4.pdf',
      title: 'Degree (pass) 2nd year form fill-up notice', titleBn: 'ডিগ্রি (পাস) ২য় বর্ষ ফরম পূরণ বিজ্ঞপ্তি',
      body: ['Under the National University schedule, form fill-up for the Degree (pass) 2nd year examination 2025 will run from 22 November to 6 December 2026.',
        'Students must fill in the form online at www.nu.ac.bd, print it, and submit it with the fee to the degree section of the college office. Fees are paid at Sonali Bank, Pallabi branch.',
        'Students with outstanding college dues must clear them before the form is accepted.'],
      bodyBn: ['জাতীয় বিশ্ববিদ্যালয়ের সময়সূচি অনুযায়ী ডিগ্রি (পাস) ২য় বর্ষ পরীক্ষা ২০২৫-এর ফরম পূরণ ২২ নভেম্বর থেকে ৬ ডিসেম্বর ২০২৬ পর্যন্ত চলবে।',
        'শিক্ষার্থীদের www.nu.ac.bd-এ অনলাইনে ফরম পূরণ করে প্রিন্ট কপি ফিসহ কলেজ অফিসের ডিগ্রি শাখায় জমা দিতে হবে। ফি সোনালী ব্যাংক, পল্লবী শাখায় জমা দিতে হবে।',
        'কলেজের কোনো বকেয়া থাকলে তা পরিশোধ না করলে ফরম গ্রহণ করা হবে না।'] },
    { id: 5, date: '2026-11-12', cat: 'Result', published: true, memo: 'SMC/Exam/2026/341', pdf: '/files/notices/notice-5.pdf',
      title: 'Half-yearly exam results, Class XI', titleBn: 'একাদশ শ্রেণির অর্ধবার্ষিক পরীক্ষার ফলাফল',
      body: ['The results of the half-yearly examination 2026 for Class XI have been published. Students can see their marksheet on the Results page of this website by entering class, group and roll number.',
        'Students who failed in one or more subjects must meet their class teacher by 30 November 2026 to arrange remedial classes. Guardians are invited to a meeting on 26 November at 11:00 am.'],
      bodyBn: ['একাদশ শ্রেণির অর্ধবার্ষিক পরীক্ষা ২০২৬-এর ফলাফল প্রকাশিত হয়েছে। এই ওয়েবসাইটের ফলাফল পাতায় শ্রেণি, বিভাগ ও রোল নম্বর দিয়ে শিক্ষার্থীরা নিজ নিজ মার্কশিট দেখতে পারবে।',
        'এক বা একাধিক বিষয়ে অকৃতকার্য শিক্ষার্থীদের ৩০ নভেম্বর ২০২৬-এর মধ্যে শ্রেণিশিক্ষকের সাথে যোগাযোগ করে সংশোধনী ক্লাসের ব্যবস্থা করতে হবে। ২৬ নভেম্বর সকাল ১১টায় অভিভাবক সভায় অভিভাবকদের উপস্থিত থাকার অনুরোধ করা হলো।'] },
    { id: 6, date: '2026-12-10', cat: 'Holiday', published: false, memo: 'SMC/Admin/2026/420',
      title: 'Winter vacation schedule (draft)', titleBn: 'শীতকালীন ছুটির সময়সূচি (খসড়া)',
      body: ['Draft: classes for Class XI will be off from 24 to 31 December 2026. Class XII test exams continue as scheduled.'],
      bodyBn: ['খসড়া: একাদশ শ্রেণির ক্লাস ২৪ থেকে ৩১ ডিসেম্বর ২০২৬ পর্যন্ত বন্ধ থাকবে। দ্বাদশ শ্রেণির টেস্ট পরীক্ষা নির্ধারিত সময়সূচি অনুযায়ী চলবে।'] },
    { id: 7, date: '2026-11-03', cat: 'General', published: true, memo: 'SMC/Accounts/2026/322', pdf: '/files/notices/notice-7.pdf',
      title: 'Tuition fee can now be paid through bKash and Nagad', titleBn: 'বিকাশ ও নগদের মাধ্যমে বেতন পরিশোধের সুবিধা',
      body: ['From November 2026, monthly tuition fees can be paid through the college\'s bKash and Nagad merchant accounts. Use the student ID as the reference so the payment is credited to the right student.',
        'Keep the transaction ID. The money receipt will be available from the accounts office within two working days. Payment at the office counter and at Sonali Bank, Pallabi branch continues as before.'],
      bodyBn: ['নভেম্বর ২০২৬ থেকে কলেজের বিকাশ ও নগদ মার্চেন্ট অ্যাকাউন্টে মাসিক বেতন পরিশোধ করা যাবে। সঠিক শিক্ষার্থীর নামে জমা হওয়ার জন্য রেফারেন্স হিসেবে শিক্ষার্থী আইডি লিখতে হবে।',
        'লেনদেন নম্বর (ট্রানজেকশন আইডি) সংরক্ষণ করুন। দুই কর্মদিবসের মধ্যে হিসাব শাখা থেকে মানি রিসিট নেওয়া যাবে। অফিস কাউন্টার ও সোনালী ব্যাংক, পল্লবী শাখায় আগের মতোই বেতন জমা দেওয়া যাবে।'] },
    { id: 8, date: '2026-10-15', cat: 'Event', published: true, memo: 'SMC/Science/2026/287', pdf: '/files/notices/notice-8.pdf',
      title: 'Science fair 2026 on 22 October', titleBn: '২২ অক্টোবর বিজ্ঞান মেলা ২০২৬',
      body: ['The college science fair 2026 will be held on Thursday, 22 October from 9:00 am to 4:00 pm in Building B.',
        'Teams of up to four students from any group can show a project. Submit the project title and a one-page summary to the Physics department by 18 October. The best three projects will receive prizes and certificates.'],
      bodyBn: ['আগামী ২২ অক্টোবর, বৃহস্পতিবার সকাল ৯টা থেকে বিকাল ৪টা পর্যন্ত বি ভবনে কলেজ বিজ্ঞান মেলা ২০২৬ অনুষ্ঠিত হবে।',
        'যেকোনো বিভাগের সর্বোচ্চ চারজনের দল প্রকল্প প্রদর্শন করতে পারবে। ১৮ অক্টোবরের মধ্যে পদার্থবিজ্ঞান বিভাগে প্রকল্পের নাম ও এক পৃষ্ঠার সারসংক্ষেপ জমা দিতে হবে। সেরা তিনটি প্রকল্পকে পুরস্কার ও সনদ দেওয়া হবে।'] },
    { id: 9, date: '2026-10-08', cat: 'Holiday', published: true, memo: 'SMC/Admin/2026/276', pdf: '/files/notices/notice-9.pdf',
      title: 'Durga Puja holidays', titleBn: 'শারদীয় দুর্গাপূজার ছুটি',
      body: ['On the occasion of Durga Puja, the college will remain closed from 18 to 21 October 2026. Classes resume on Thursday, 22 October, the day of the science fair.'],
      bodyBn: ['শারদীয় দুর্গাপূজা উপলক্ষে ১৮ থেকে ২১ অক্টোবর ২০২৬ পর্যন্ত কলেজ বন্ধ থাকবে। ২২ অক্টোবর বৃহস্পতিবার বিজ্ঞান মেলার দিন থেকে যথারীতি ক্লাস চলবে।'] },
    { id: 10, date: '2026-09-06', cat: 'Exam', published: true, memo: 'SMC/Exam/2026/231', pdf: '/files/notices/notice-10.pdf',
      title: 'Half-yearly exam 2026 routine, Classes XI and XII', titleBn: 'অর্ধবার্ষিক পরীক্ষা ২০২৬-এর রুটিন, একাদশ ও দ্বাদশ শ্রেণি',
      body: ['The half-yearly examination 2026 will be held from 20 September to 1 October 2026. Exams start at 10:00 am for Class XI and 2:00 pm for Class XII.',
        'The exam fee of ৳ 700 must be paid by 15 September. Bring the college ID card to every exam; mobile phones are not allowed in the exam hall.'],
      bodyBn: ['অর্ধবার্ষিক পরীক্ষা ২০২৬ আগামী ২০ সেপ্টেম্বর থেকে ১ অক্টোবর ২০২৬ পর্যন্ত অনুষ্ঠিত হবে। একাদশ শ্রেণির পরীক্ষা সকাল ১০টায় এবং দ্বাদশ শ্রেণির পরীক্ষা দুপুর ২টায় শুরু হবে।',
        '১৫ সেপ্টেম্বরের মধ্যে পরীক্ষার ফি ৭০০ টাকা পরিশোধ করতে হবে। প্রতিটি পরীক্ষায় কলেজের পরিচয়পত্র সাথে আনতে হবে; পরীক্ষার হলে মোবাইল ফোন নিষিদ্ধ।'] },
    { id: 11, date: '2026-08-20', cat: 'Admission', published: true, memo: 'SMC/Honours/2026/188', pdf: '/files/notices/notice-11.pdf',
      title: 'Honours 1st year admission 2026-27 (National University)', titleBn: 'অনার্স ১ম বর্ষ ভর্তি ২০২৬-২৭ (জাতীয় বিশ্ববিদ্যালয়)',
      body: ['Applicants selected in the National University merit list for Honours 1st year 2026-27 at Shikkha Model College must confirm admission by 10 September 2026.',
        'Bring the printed online application, the merit list copy, SSC and HSC marksheets and certificates (original and photocopy), four passport-size photos, and the admission fee. Subjects: Bangla, Accounting, Management and Political Science.'],
      bodyBn: ['জাতীয় বিশ্ববিদ্যালয়ের অনার্স ১ম বর্ষ ২০২৬-২৭ মেধাতালিকায় শিক্ষা মডেল কলেজে নির্বাচিত আবেদনকারীদের ১০ সেপ্টেম্বর ২০২৬-এর মধ্যে ভর্তি নিশ্চিত করতে হবে।',
        'অনলাইন আবেদনের প্রিন্ট কপি, মেধাতালিকার কপি, এসএসসি ও এইচএসসির নম্বরপত্র ও সনদ (মূল ও ফটোকপি), চার কপি পাসপোর্ট সাইজের ছবি এবং ভর্তি ফি সাথে আনতে হবে। বিষয়: বাংলা, হিসাববিজ্ঞান, ব্যবস্থাপনা ও রাষ্ট্রবিজ্ঞান।'] },
    { id: 12, date: '2026-07-29', cat: 'Event', published: true, memo: 'SMC/Admin/2026/151', pdf: '/files/notices/notice-12.pdf',
      title: 'Freshers\' reception for Class XI on 3 August', titleBn: '৩ আগস্ট একাদশ শ্রেণির নবীনবরণ',
      body: ['The college will welcome new Class XI students of session 2026-27 on Monday, 3 August 2026 at 10:00 am in the auditorium. Regular classes for Class XI begin on Tuesday, 4 August.',
        'New students will receive their ID cards, class routine and the college handbook at the programme.'],
      bodyBn: ['আগামী ৩ আগস্ট ২০২৬, সোমবার সকাল ১০টায় মিলনায়তনে ২০২৬-২৭ সেশনের একাদশ শ্রেণির নবীন শিক্ষার্থীদের বরণ করে নেওয়া হবে। ৪ আগস্ট মঙ্গলবার থেকে একাদশ শ্রেণির নিয়মিত ক্লাস শুরু হবে।',
        'অনুষ্ঠানে নবীন শিক্ষার্থীদের পরিচয়পত্র, ক্লাস রুটিন ও কলেজ নির্দেশিকা দেওয়া হবে।'] }
  ];

  return {
    version: 7,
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
}

export const SEED: Seed = buildSeed();
