import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import { bnNum, Num, T, useLang } from '../../i18n/lang';
import { NoticeItem } from '../components/NoticeItem';
import { Page } from '../components/Page';
import { CAT, published } from '../notices';

const PER = 10;

export default function NoticesPage() {
  const { t } = useLang();
  const [params] = useSearchParams();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState(() => (CAT[params.get('cat') ?? ''] ? params.get('cat')! : ''));
  const [page, setPage] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  const term = q.trim().toLowerCase();
  const rows = published().filter(
    (n) =>
      (!cat || n.cat === cat) &&
      (!term || ((n.titleBn || '') + ' ' + n.title + ' ' + (n.memo || '')).toLowerCase().includes(term)),
  );
  const pages = Math.max(1, Math.ceil(rows.length / PER));
  const cur = Math.min(page, pages - 1);

  return (
    <Page
      id="notices"
      description="শিক্ষা মডেল কলেজের সকল নোটিশ (প্রোটোটাইপ)"
      lead={
        <p className="lead">
          {t(
            'কলেজ অফিসের নোটিশ, সর্বশেষটি আগে। বিস্তারিত দেখতে নোটিশ খুলুন অথবা পিডিএফ ডাউনলোড করুন।',
            'Notices from the college office, newest first. Open a notice for details or download its PDF.',
          )}
        </p>
      }
    >
      <div className="box n-filter">
        <div className="form-inline">
          <div className="field">
            <label htmlFor="nq">{t('নোটিশ খুঁজুন', 'Search notices')}</label>
            <input
              id="nq"
              type="search"
              placeholder={t('শিরোনাম লিখুন…', 'Type a title…')}
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(0);
              }}
            />
          </div>
          <div className="field">
            <label htmlFor="ncat">{t('ধরন', 'Category')}</label>
            <select
              id="ncat"
              value={cat}
              onChange={(e) => {
                setCat(e.target.value);
                setPage(0);
              }}
            >
              <option value="">{t('সকল ধরন', 'All categories')}</option>
              {Object.keys(CAT).map((c) => (
                <option key={c} value={c}>
                  {t(CAT[c], c)}
                </option>
              ))}
            </select>
          </div>
        </div>
        <p className="n-count" role="status" id="ncount">
          {t('মোট ' + bnNum(rows.length) + 'টি নোটিশ', rows.length + ' notice' + (rows.length === 1 ? '' : 's'))}
        </p>
      </div>
      <ul className="notices card" id="nlist" tabIndex={-1} ref={listRef}>
        {rows.length ? (
          rows.slice(cur * PER, cur * PER + PER).map((n) => <NoticeItem key={n.id} n={n} />)
        ) : (
          <li className="empty">
            <T en="No notices match.">কোনো নোটিশ পাওয়া যায়নি।</T>
          </li>
        )}
      </ul>
      <nav className="pager" id="npager" aria-label={t('পাতা', 'Pages')}>
        {pages > 1 &&
          Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              className={'btn ' + (i === cur ? 'btn-primary' : 'btn-outline')}
              aria-current={i === cur ? 'page' : undefined}
              onClick={() => {
                setPage(i);
                listRef.current?.focus();
              }}
            >
              <Num>{i + 1}</Num>
            </button>
          ))}
      </nav>
    </Page>
  );
}
