import { Link } from 'react-router';
import { useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { PAGES } from '../pages';
import { asset } from '../../shared/base';

/* built from the page list in pages.ts, so it always matches the menu */
const SECTIONS: [string, string, string][] = [
  ['', 'মূল পাতা', 'Main pages'],
  ['about', 'কলেজ সম্পর্কে', 'About'],
  ['academic', 'একাডেমিক', 'Academic'],
  ['gov', 'সুশাসন', 'Governance'],
  ['x', 'সেবা ও সাইট', 'Services & site'],
];

export default function SitemapPage() {
  const { t } = useLang();
  return (
    <Page
      id="sitemap"
      description="শিক্ষা মডেল কলেজ ওয়েবসাইটের সকল পাতা (প্রোটোটাইপ)"
      lead={<p className="lead">{t('এই ওয়েবসাইটের সকল পাতা।', 'Every page of this website.')}</p>}
    >
      <div id="app" className="sitemap">
        {SECTIONS.map(([g, bn, en]) => {
          const id = 'sm-' + (g || 'main');
          const ps = PAGES.filter((p) => p.extra !== 2 && (g === 'x' ? p.extra === 1 : !p.extra && p.grp === g));
          return (
            <section aria-labelledby={id} key={id}>
              <h2 id={id}>{t(bn, en)}</h2>
              <ul>
                {ps.map((p) => (
                  <li key={p.id}>
                    <Link to={p.path}>{t(p.bn, p.en)}</Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <section aria-labelledby="sm-portal">
          <h2 id="sm-portal">{t('পোর্টাল', 'Portal')}</h2>
          <ul>
            <li>
              <a href={asset("/portal/login")}>{t('শিক্ষক-কর্মচারী ও শিক্ষার্থী পোর্টাল লগইন', 'Staff & student portal login')}</a>
            </li>
          </ul>
        </section>
      </div>
    </Page>
  );
}
