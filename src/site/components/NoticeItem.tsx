import { Link } from 'react-router';
import { bnNum, T, useLang } from '../../i18n/lang';
import type { Notice } from '../../data/types';
import { Cat, isNew, noticePath, PdfSize, ShortMonth, title } from '../notices';
import { asset } from '../../shared/base';

/** A notice's PDF download link with its size. */
export function PdfLink({ n }: { n: Notice }) {
  const { t } = useLang();
  if (!n.pdf) return null;
  const ti = title(n);
  return (
    <a className="dl" href={asset(n.pdf)} download aria-label={t(ti.bn + ' — পিডিএফ ডাউনলোড', ti.en + ' — download PDF')}>
      <T en="PDF">পিডিএফ</T>
      <PdfSize url={asset(n.pdf)} />
    </a>
  );
}

/** One row of a notice list: date, title, category and PDF link. */
export function NoticeItem({ n }: { n: Notice }) {
  const { t } = useLang();
  const d = String(+n.date.split('-')[2]).padStart(2, '0');
  const ti = title(n);
  return (
    <li>
      <div className="date">
        <b>
          <T en={d}>{bnNum(d)}</T>
        </b>
        <ShortMonth iso={n.date} />
      </div>
      <div>
        <Link className="t" to={noticePath(n)}>
          {t(ti.bn, ti.en)}
        </Link>
        {isNew(n) && (
          <span className="tag">
            <T en="New">নতুন</T>
          </span>
        )}
        <div className="n-meta">
          <Cat c={n.cat} />
        </div>
      </div>
      <PdfLink n={n} />
    </li>
  );
}
