import { T, useLang } from '../../i18n/lang';
import { FOOT } from '../pages';
import { PageLink } from './PageLink';
import { asset } from '../../shared/base';

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <div>
          <h2><T en="Shikkha Model College">শিক্ষা মডেল কলেজ</T></h2>
          <p style={{ margin: 0 }}><T en="Pallabi, Mirpur, Dhaka-1216">পল্লবী, মিরপুর, ঢাকা-১২১৬</T></p>
          <p style={{ margin: '6px 0 0' }}>
            <T en="EIIN:">ইআইআইএন:</T> <span className="ph"><T en="108742">১০৮৭৪২</T></span> · <T en="College code:">কলেজ কোড:</T>{' '}
            <span className="ph"><T en="1186">১১৮৬</T></span>
          </p>
        </div>
        {FOOT.map(([bn, en, ids]) => (
          <div key={en}>
            <h2>{t(bn, en)}</h2>
            <ul>{ids.map((id) => <li key={id}><PageLink id={id} /></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="foot-bottom">
        <div className="wrap">
          <span><T en="© 2026 Shikkha Model College. All rights reserved.">© ২০২৬ শিক্ষা মডেল কলেজ। সর্বস্বত্ব সংরক্ষিত।</T></span>
          <a href={asset("/images/CREDITS.md")}><T en="Photo credits: Wikimedia Commons">ছবি কৃতজ্ঞতা: উইকিমিডিয়া কমন্স</T></a>
          <span><T en="Last updated:">সর্বশেষ হালনাগাদ:</T> <time dateTime="2026-12-09"><T en="9 Dec 2026">৯ ডিসেম্বর ২০২৬</T></time></span>
          <span>
            <T en="Designed &amp; developed by">ডিজাইন ও ডেভেলপমেন্ট:</T>{' '}
            <a href="https://jakaria.com.bd" target="_blank" rel="noopener" lang="en">Jakaria Istauk</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
