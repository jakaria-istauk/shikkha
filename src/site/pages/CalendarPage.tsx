import { Link } from 'react-router';
import { Num, T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { CALENDAR, KINDS, type Kind } from '../data/calendar';

function Badge({ kind }: { kind: Kind }) {
  const { t } = useLang();
  return <span className={kind === 'Holiday' ? 'badge red' : 'badge '}>{t(KINDS[kind], kind)}</span>;
}

export default function CalendarPage() {
  const { t } = useLang();
  return (
    <Page
      id="calendar"
      description="Academic calendar 2026-27: classes, exams and holidays (prototype)"
      lead={
        <p className="lead">
          {t(
            'শিক্ষাবর্ষ ২০২৬-২৭ (জুলাই ২০২৬ – জুন ২০২৭)। ধর্মীয় ছুটির তারিখ চাঁদ দেখা সাপেক্ষে পরিবর্তন হতে পারে; চূড়ান্ত তারিখ নোটিশে জানানো হবে।',
            'Academic year 2026-27 (July 2026 – June 2027). Religious holiday dates may change with the moon sighting; final dates are announced by notice.',
          )}
        </p>
      }
    >
      <div className="box">
        <ul className="ckey">
          {(Object.keys(KINDS) as Kind[]).map((k) => (
            <li key={k}>
              <Badge kind={k} />
            </li>
          ))}
        </ul>
        <nav aria-label={t('মাস', 'Months')}>
          <ul className="cjump">
            {CALENDAR.map((m, i) => (
              <li key={i}>
                <a href={'#m-' + i}>{t(m.title[0].split(' ')[0], m.title[1].slice(0, 3))}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="grid-2 cal">
        {CALENDAR.map((m, i) => (
          <section className="box cmon" id={'m-' + i} aria-labelledby={'mh-' + i} key={i}>
            <h2 id={'mh-' + i}>{t(m.title[0], m.title[1])}</h2>
            <table className="tbl">
              <thead>
                <tr>
                  <th scope="col">{t('তারিখ', 'Date')}</th>
                  <th scope="col">{t('বিষয়', 'Event')}</th>
                </tr>
              </thead>
              <tbody>
                {m.events.map(([day, text, kind], k) => (
                  <tr key={k}>
                    <td className="cd">
                      <span>{typeof day === 'string' ? <Num>{day}</Num> : t(day[0], day[1])}</span>
                    </td>
                    <td>
                      <span>{t(text[0], text[1])}</span> <Badge kind={kind} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}
      </div>
      <div className="callout">
        <p style={{ margin: '0' }}>
          <T
            en={
              <>
                {
                  'The weekly holiday is Friday. Public holidays and holidays declared by executive order also apply. Detailed exam schedules are published on the '
                }
                <Link to="/notices">Notices</Link>
                {' page.'}
              </>
            }
          >
            {'সাপ্তাহিক ছুটি শুক্রবার। সরকারি সাধারণ ছুটি ও নির্বাহী আদেশে ঘোষিত ছুটি কলেজেও প্রযোজ্য। পরীক্ষার বিস্তারিত সময়সূচি '}
            <Link to="/notices">নোটিশ</Link>
            {' পাতায় প্রকাশ করা হয়।'}
          </T>
        </p>
      </div>
    </Page>
  );
}
