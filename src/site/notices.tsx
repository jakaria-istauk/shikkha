/* Notices and results as the public site shows them: read from the same data as the portal
   (the seed plus changes saved in this browser). */
import { useEffect, useState } from 'react';
import { bnNum, T } from '../i18n/lang';
import { load, type DB } from '../data/store';
import type { Notice } from '../data/types';

let cache: DB | null = null;
/** The college data, loaded once per page load. */
export function db(): DB {
  return (cache ??= load());
}

export const MON_BN = [
  'জানুয়ারি',
  'ফেব্রুয়ারি',
  'মার্চ',
  'এপ্রিল',
  'মে',
  'জুন',
  'জুলাই',
  'আগস্ট',
  'সেপ্টেম্বর',
  'অক্টোবর',
  'নভেম্বর',
  'ডিসেম্বর',
];
export const MON_EN = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const MON_BN_S = ['জানু', 'ফেব্রু', 'মার্চ', 'এপ্রি', 'মে', 'জুন', 'জুলা', 'আগ', 'সেপ্টে', 'অক্টো', 'নভে', 'ডিসে'];
export const CAT: Record<string, string> = {
  General: 'সাধারণ',
  Exam: 'পরীক্ষা',
  Result: 'ফলাফল',
  Admission: 'ভর্তি',
  Holiday: 'ছুটি',
  Event: 'অনুষ্ঠান',
};

function parts(iso: string) {
  const p = iso.split('-');
  return { y: p[0], m: +p[1] - 1, d: +p[2] };
}

export function LongDate({ iso }: { iso: string }) {
  const p = parts(iso);
  return (
    <time dateTime={iso}>
      <T en={p.d + ' ' + MON_EN[p.m] + ' ' + p.y}>{bnNum(p.d) + ' ' + MON_BN[p.m] + ' ' + bnNum(p.y)}</T>
    </time>
  );
}
export function ShortMonth({ iso }: { iso: string }) {
  const p = parts(iso);
  return (
    <small>
      <T en={MON_EN[p.m].slice(0, 3) + ' ' + p.y}>{MON_BN_S[p.m] + ' ' + bnNum(p.y)}</T>
    </small>
  );
}
export function Cat({ c }: { c: string }) {
  return <T en={c}>{CAT[c] || c}</T>;
}

export function title(n: Notice) {
  return { bn: n.titleBn || n.title, en: n.title };
}

/** published notices, newest first */
export function published(): Notice[] {
  return db()
    .notices.filter((n) => n.published)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id));
}

export function noticePath(n: Notice) {
  return '/notices/' + encodeURIComponent(n.id);
}

export function isNew(n: Notice) {
  const d = Math.round((+new Date(db().today) - +new Date(n.date)) / 864e5);
  return d >= 0 && d <= 7;
}

const sizes = new Map<string, Promise<number>>();
/** A PDF's real size in KB, read from the server; undefined until known or when unknown. */
export function usePdfKb(url?: string): number | undefined {
  const [kb, setKb] = useState<number>();
  useEffect(() => {
    if (!url) return;
    let live = true;
    if (!sizes.has(url)) {
      sizes.set(
        url,
        fetch(url, { method: 'HEAD' })
          .then((r) => {
            const n = +(r.headers.get('content-length') ?? 0);
            return r.ok && n ? Math.max(1, Math.round(n / 1024)) : 0;
          })
          .catch(() => 0),
      );
    }
    sizes.get(url)!.then((v) => {
      if (live && v) setKb(v);
    });
    return () => {
      live = false;
    };
  }, [url]);
  return kb;
}

export function PdfSize({ url }: { url?: string }) {
  const kb = usePdfKb(url);
  return <span className="sz">{kb ? <T en={' (' + kb + ' KB)'}>{' (' + bnNum(kb) + ' কেবি)'}</T> : null}</span>;
}
