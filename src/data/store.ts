/* Shared by the portal and the public website: loads the college data (the seed plus any
   changes saved in this browser) and grades results with the HSC rules. */
import { SEED } from './seed';
import type { Mark, Seed, Student } from './types';

export const KEY = 'pc-portal-db';
/** stored in place of a mark; counts as 0 marks and grade F */
export const ABSENT = 'AB';

export type DB = Seed;

export function clone<T>(o: T): T { return JSON.parse(JSON.stringify(o)); }

export function load(): DB {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    if (s && s.version === SEED.version) return s;
  } catch { /* storage blocked */ }
  return clone(SEED);
}

export function save(db: DB): void {
  try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* not persisted */ }
}

/** HSC grading, Bangladesh */
export function grade(m: Mark | null | undefined): [string, number] {
  if (m === ABSENT || m == null || m === '') return ['F', 0];
  if (m >= 80) return ['A+', 5]; if (m >= 70) return ['A', 4]; if (m >= 60) return ['A-', 3.5];
  if (m >= 50) return ['B', 3]; if (m >= 40) return ['C', 2]; if (m >= 33) return ['D', 1]; return ['F', 0];
}

export function letter(g: number): string {
  return g >= 5 ? 'A+' : g >= 4 ? 'A' : g >= 3.5 ? 'A-' : g >= 3 ? 'B' : g >= 2 ? 'C' : g >= 1 ? 'D' : 'F';
}

export interface Result { total: number; gpa: number; letter: string; fail: boolean }

/* GPA = main-subject points plus 4th-subject points above 2, over the number of main subjects,
   capped at 5. A fail (or absence) in any main subject makes the result F. */
export function result(db: DB, s: Student): Result {
  const subs = db.subjects[s.group], mk = db.marks[s.id] || {};
  let main = 0, n = 0, bonus = 0, total = 0, fail = false;
  subs.forEach((sub) => {
    const v = mk[sub.code], m = v === ABSENT ? 0 : +(v ?? 0) || 0, g = grade(v === ABSENT ? ABSENT : m)[1];
    total += m;
    if (sub.fourth) bonus = Math.max(0, g - 2); else { main += g; n++; if (g === 0) fail = true; }
  });
  const gpa = fail ? 0 : Math.min(5, (main + bonus) / n);
  return { total, gpa, letter: fail ? 'F' : letter(gpa), fail };
}
