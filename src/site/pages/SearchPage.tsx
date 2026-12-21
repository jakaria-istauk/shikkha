/* Site search: renders every page in both languages and matches every word typed. Published
   notices come from the portal data. Nothing leaves the browser. */
import { useEffect, useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router';
import { bnNum, T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { noticePath, published, title } from '../notices';
import type { Indexed } from '../searchIndex';

let index: Promise<Indexed[]> | null = null;
function getIndex() {
  return (index ??= import('../searchIndex').then((m) => m.buildIndex()));
}

function words(q: string) {
  return q.toLowerCase().split(/\s+/).filter(Boolean);
}
function hit(text: string, ws: string[]) {
  const low = text.toLowerCase();
  return ws.every((w) => low.includes(w));
}

/** A stretch of text around the first matching word, words marked. */
function snippet(text: string, ws: string[]): ReactNode[] | null {
  const low = text.toLowerCase();
  let i = -1;
  ws.some((w) => {
    i = low.indexOf(w);
    return i > -1;
  });
  if (i < 0) return null;
  let a = Math.max(0, i - 70),
    e = Math.min(text.length, i + 110);
  if (a) {
    const sp = text.indexOf(' ', a);
    a = sp > -1 && sp < i ? sp + 1 : a;
  }
  const sp2 = text.lastIndexOf(' ', e);
  if (e < text.length && sp2 > i) e = sp2;
  const s = (a ? '…' : '') + text.slice(a, e).trim() + (e < text.length ? '…' : '');
  const marks = ws.filter((w) => w.length > 1).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!marks.length) return [s];
  return s
    .split(new RegExp('(' + marks.join('|') + ')', 'ig'))
    .map((part, k) => (k % 2 ? <mark key={k}>{part}</mark> : part));
}

interface Found {
  item: Indexed;
  score: number;
}

export default function SearchPage() {
  const { t } = useLang();
  const q = (useSearchParams()[0].get('q') ?? '').trim();
  const [found, setFound] = useState<Found[] | null>(null);
  const ws = words(q);

  useEffect(() => {
    if (!q) return;
    let live = true;
    setFound(null);
    getIndex().then((all) => {
      if (!live) return;
      const w = words(q);
      setFound(
        all
          .map((item) => ({
            item,
            score:
              (hit(item.page.bn + ' ' + item.page.en, w) ? 10 : 0) +
              (hit(item.bn, w) ? 2 : 0) +
              (hit(item.en, w) ? 2 : 0),
          }))
          .filter((r) => r.score > 0)
          .sort((a, b) => b.score - a.score),
      );
    });
    return () => {
      live = false;
    };
  }, [q]);

  const join = (v?: string[] | string) => (Array.isArray(v) ? v.join(' ') : (v ?? ''));
  const notes = q
    ? published().filter((n) => hit((n.titleBn || '') + ' ' + n.title + ' ' + join(n.bodyBn) + ' ' + join(n.body), ws))
    : [];

  let body: ReactNode;
  if (!q) {
    body = (
      <p>
        <T en="Type in the search box above, for example “admission”, “fee” or “routine”.">
          উপরের খোঁজার ঘরে কিছু লিখে খুঁজুন, যেমন “ভর্তি”, “ফি” বা “রুটিন”।
        </T>
      </p>
    );
  } else if (!found) {
    body = (
      <p role="status" id="sstat">
        <T en="Searching…">খোঁজা হচ্ছে…</T>
      </p>
    );
  } else {
    const total = found.length + notes.length;
    body = (
      <>
        <p role="status" className="n-count">
          <T en={total + ' result' + (total === 1 ? '' : 's') + ' for “' + q + '”'}>
            {'“' + q + '” খুঁজে ' + bnNum(total) + 'টি ফল পাওয়া গেছে'}
          </T>
        </p>
        {total ? (
          <ol className="results-list">
            {found.map(({ item }) => (
              <li className="box" key={item.page.id}>
                <h2>
                  <Link to={item.page.path}>{t(item.page.bn, item.page.en)}</Link>
                </h2>
                <p className="snip">
                  {t(snippet(item.bn, ws) || snippet(item.en, ws), snippet(item.en, ws) || snippet(item.bn, ws))}
                </p>
              </li>
            ))}
            {notes.map((n) => (
              <li className="box" key={'n' + n.id}>
                <h2>
                  <Link to={noticePath(n)}>{t(title(n).bn, title(n).en)}</Link>
                </h2>
                <p className="snip">
                  <T en="Notice">নোটিশ</T>
                </p>
              </li>
            ))}
          </ol>
        ) : (
          <div className="callout">
            <p style={{ margin: 0 }}>
              <T
                en={
                  <>
                    Nothing found. Try other words or see the <Link to="/sitemap">sitemap</Link>.
                  </>
                }
              >
                কিছু পাওয়া যায়নি। অন্য শব্দ দিয়ে চেষ্টা করুন অথবা <Link to="/sitemap">সাইটম্যাপ</Link> দেখুন।
              </T>
            </p>
          </div>
        )}
      </>
    );
  }

  return (
    <Page id="search" description="শিক্ষা মডেল কলেজ ওয়েবসাইটে অনুসন্ধান (প্রোটোটাইপ)">
      <div id="app">{body}</div>
    </Page>
  );
}
