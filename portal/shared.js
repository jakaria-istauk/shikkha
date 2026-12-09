/* Shared by the portal and the public website: loads the college data (seed from data.js plus
   any changes saved in this browser) and grades results with the HSC rules. Load after data.js. */
(function () {
  'use strict';
  var KEY = 'pc-portal-db';
  var ABSENT = 'AB';   /* stored in place of a mark; counts as 0 marks and grade F */

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function load() {
    var seed = window.PC_SEED;
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.version === seed.version) return s; } catch (e) { /* storage blocked */ }
    return clone(seed);
  }

  /* HSC grading, Bangladesh */
  function grade(m) {
    if (m === ABSENT || m == null || m === '') return ['F', 0];
    if (m >= 80) return ['A+', 5]; if (m >= 70) return ['A', 4]; if (m >= 60) return ['A-', 3.5];
    if (m >= 50) return ['B', 3]; if (m >= 40) return ['C', 2]; if (m >= 33) return ['D', 1]; return ['F', 0];
  }
  function letter(g) { return g >= 5 ? 'A+' : g >= 4 ? 'A' : g >= 3.5 ? 'A-' : g >= 3 ? 'B' : g >= 2 ? 'C' : g >= 1 ? 'D' : 'F'; }
  /* GPA = main-subject points plus 4th-subject points above 2, over the number of main subjects,
     capped at 5. A fail (or absence) in any main subject makes the result F. */
  function result(db, s) {
    var subs = db.subjects[s.group], mk = db.marks[s.id] || {}, main = 0, n = 0, bonus = 0, total = 0, fail = false;
    subs.forEach(function (sub) {
      var v = mk[sub.code], m = v === ABSENT ? 0 : +v || 0, g = grade(v === ABSENT ? ABSENT : m)[1]; total += m;
      if (sub.fourth) bonus = Math.max(0, g - 2); else { main += g; n++; if (g === 0) fail = true; }
    });
    var gpa = fail ? 0 : Math.min(5, (main + bonus) / n);
    return { total: total, gpa: gpa, letter: fail ? 'F' : letter(gpa), fail: fail };
  }

  window.PCShared = { KEY: KEY, ABSENT: ABSENT, clone: clone, load: load, grade: grade, letter: letter, result: result };
})();
