import { ABSENT } from '../../data/store';
import type { Mark } from '../../data/types';

/** "" = empty, "AB" = absent, 0–100 = mark, null = not a valid entry */
export function parseMark(v: unknown): Mark | null {
  const s = String(v == null ? '' : v).trim();
  if (!s) return '';
  if (/^a(b(sent)?)?$/i.test(s)) return ABSENT;
  if (!/^\d{1,3}$/.test(s)) return null;
  const n = +s;
  return n <= 100 ? n : null;
}
export function showMark(m: Mark | null | undefined): string { return m === ABSENT ? 'AB' : m == null ? '' : String(m); }
/** still typing "absent" */
export const PARTIAL_AB = /^a(b(s(e(n(t)?)?)?)?)?$/i;
