/* Number, money and date formatting used across the portal. */
export function tk(n: number): string { return '৳ ' + Math.round(n).toLocaleString('en-IN'); }
export function tkShort(n: number): string {
  return n >= 1e5 ? '৳' + (n / 1e5).toFixed(n >= 1e6 ? 0 : 1) + 'L' : n >= 1e3 ? '৳' + Math.round(n / 1e3) + 'k' : '৳' + n;
}
export const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** fiscal-year month names, July first */
export const FY_MONTHS = ['July', 'August', 'September', 'October', 'November', 'December', 'January', 'February', 'March', 'April', 'May', 'June'];
export const FY_MON_SHORT = FY_MONTHS.map((m) => m.slice(0, 3));
/** 2026-12-09 to 9 Dec 2026 */
export function dt(iso: string): string { const p = iso.split('-'); return +p[2] + ' ' + MON[+p[1] - 1] + ' ' + p[0]; }
/** fiscal month index of a date: July = 0 */
export function fyMonth(iso: string): number { const p = iso.split('-'); return (+p[1] + 5) % 12; }
export function sum<T>(a: T[], f?: (x: T) => number): number { return a.reduce((t, x) => t + (f ? f(x) : (x as unknown as number)), 0); }
export function pad(n: number | string, w: number): string { return String(n).padStart(w, '0'); }
/** current time as hh:mm:ss */
export function stamp(): string { const d = new Date(); return pad(d.getHours(), 2) + ':' + pad(d.getMinutes(), 2) + ':' + pad(d.getSeconds(), 2); }
export function escapeRe(s: string): string { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
