/* Who is signed in. "Keep me signed in" keeps the session in localStorage (survives closing the
   browser); otherwise it lives in sessionStorage until the tab or browser is closed. */
export type Role = 'admin' | 'accountant' | 'teacher' | 'student';
export interface Session { role: Role; sid: string }

export const ROLES: Record<Role, { label: string; name: string }> = {
  admin: { label: 'Principal (Admin)', name: 'Prof. Md. Abdul Karim' },
  accountant: { label: 'Accountant', name: 'Md. Habibur Rahman' },
  teacher: { label: 'Teacher', name: 'Mst. Nasrin Akter' },
  student: { label: 'Student', name: '' },
};
const KEY = 'pc-session';

function parse(s: string | null): Session | null {
  try { const o = JSON.parse(s ?? 'null'); return o && o.role in ROLES ? { role: o.role, sid: String(o.sid ?? '') } : null; } catch { return null; }
}

export function readSession(): Session | null {
  try { return parse(sessionStorage.getItem(KEY)) ?? parse(localStorage.getItem(KEY)); } catch { return null; }
}
/** the kept (localStorage) session only */
export function keptSession(): Session | null {
  try { return parse(localStorage.getItem(KEY)); } catch { return null; }
}
export function writeSession(s: Session, keep: boolean): void {
  try {
    localStorage.removeItem(KEY); sessionStorage.removeItem(KEY);
    (keep ? localStorage : sessionStorage).setItem(KEY, JSON.stringify(s));
  } catch { /* ignore */ }
}
export function clearSession(): void {
  try { sessionStorage.removeItem(KEY); localStorage.removeItem(KEY); } catch { /* ignore */ }
}
export function homeOf(role: Role): string { return role === 'student' ? 'me' : 'dashboard'; }
