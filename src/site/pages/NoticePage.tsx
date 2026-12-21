import { Link, useParams } from 'react-router';
import { T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { Cat, LongDate, noticePath, PdfSize, published, title } from '../notices';
import { asset } from '../../shared/base';

const DESC = 'শিক্ষা মডেল কলেজের নোটিশ (প্রোটোটাইপ)';

function paras(v: string[] | string | undefined): string[] {
  return v === undefined ? [] : typeof v === 'string' ? [v] : v;
}

export default function NoticePage() {
  const { t } = useLang();
  const { id } = useParams();
  const list = published();
  const i = list.findIndex((x) => String(x.id) === id);
  const n = list[i];

  if (!n) {
    return (
      <Page id="notice" description={DESC} title={{ bn: 'নোটিশ পাওয়া যায়নি', en: 'Notice not found' }}>
        <div className="callout warn">
          <p style={{ margin: 0 }}>
            <T en="This notice was not found. It may have been withdrawn.">
              এই নোটিশটি পাওয়া যায়নি। এটি সরিয়ে নেওয়া হতে পারে।
            </T>
          </p>
        </div>
        <p>
          <Link className="btn btn-primary" to="/notices">
            <T en="All notices">সকল নোটিশ</T>
          </Link>
        </p>
      </Page>
    );
  }

  const ti = title(n),
    newer = list[i - 1],
    older = list[i + 1];
  const bn = paras(n.bodyBn ?? n.body),
    en = paras(n.body ?? n.bodyBn);
  return (
    <Page id="notice" description={DESC} title={ti}>
      <article className="box notice-doc">
        <dl className="kv n-head">
          <dt>
            <T en="Date">তারিখ</T>
          </dt>
          <dd>
            <LongDate iso={n.date} />
          </dd>
          <dt>
            <T en="Category">ধরন</T>
          </dt>
          <dd>
            <Cat c={n.cat} />
          </dd>
          {n.memo && (
            <>
              <dt>
                <T en="Memo no.">স্মারক নং</T>
              </dt>
              <dd>{n.memo}</dd>
            </>
          )}
        </dl>
        <div className="prose">
          {bn.length ? (
            bn.map((p, k) => <p key={k}>{t(p, en[k] || p)}</p>)
          ) : (
            <p>
              <T en="See the attached PDF for details.">বিস্তারিত সংযুক্ত পিডিএফে দেখুন।</T>
            </p>
          )}
        </div>
        {n.cat === 'Result' && (
          <p>
            <Link to="/results">
              <T en="Look up a result →">ফলাফল দেখুন →</T>
            </Link>
          </p>
        )}
        <div className="sign-off">
          <b>
            <T en="Prof. Md. Abdul Karim">প্রফেসর মোঃ আব্দুল করিম</T>
          </b>
          <T en="Principal, Shikkha Model College">অধ্যক্ষ, শিক্ষা মডেল কলেজ</T>
        </div>
        {n.pdf && (
          <p className="n-actions">
            <a className="btn btn-primary" href={asset(n.pdf)} download>
              <T en="Download PDF">পিডিএফ ডাউনলোড</T>
              <PdfSize url={asset(n.pdf)} />
            </a>{' '}
            <a className="btn btn-outline" href={asset(n.pdf)} target="_blank" rel="noopener">
              <T en="Open PDF">পিডিএফ খুলুন</T>
              <span className="sr-only">
                <T en=" (opens in a new tab)"> (নতুন ট্যাবে খুলবে)</T>
              </span>
            </a>
          </p>
        )}
      </article>
      <nav className="n-nav" aria-label={t('অন্যান্য নোটিশ', 'Other notices')}>
        {newer ? (
          <Link to={noticePath(newer)}>
            <T en="← Newer">← নতুনতর</T>: {t(title(newer).bn, title(newer).en)}
          </Link>
        ) : (
          <span />
        )}
        {older && (
          <Link to={noticePath(older)}>
            <T en="Older">পুরনো</T>: {t(title(older).bn, title(older).en)} →
          </Link>
        )}
      </nav>
      <p>
        <Link to="/notices">
          <T en="← All notices">← সকল নোটিশ</T>
        </Link>
      </p>
    </Page>
  );
}
