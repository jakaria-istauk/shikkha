import { Fragment, useState } from 'react';
import { useLocation } from 'react-router';
import { bnNum, T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { DEPARTMENTS } from '../data/teachers';

export default function TeachersPage() {
  const { t } = useLang();
  const { hash } = useLocation();
  const [q, setQ] = useState('');
  const [dep, setDep] = useState(() =>
    hash.startsWith('#t-') && DEPARTMENTS.some((d) => d.id === hash.slice(3)) ? hash.slice(3) : '',
  );
  const term = q.trim().toLowerCase();
  const shown = DEPARTMENTS.map((d) => ({
    d,
    people: d.people.filter(
      (p) => (!dep || d.id === dep) && (!term || (p.name[0] + ' ' + p.name[1].toLowerCase()).includes(term)),
    ),
  }));
  const n = shown.reduce((a, x) => a + x.people.length, 0);
  return (
    <Page
      id="teachers"
      description="Teachers of Shikkha Model College by department (prototype, invented names)"
      lead={
        <p className="lead">
          {t(
            'কলেজের ৮৪ জন শিক্ষকের মধ্যে উচ্চ মাধ্যমিক শাখায় নিয়মিত পাঠদানকারী ৩০ জনের তালিকা। বিভাগ বা নাম দিয়ে খুঁজুন।',
            'Of the college’s 84 teachers, these 30 teach regular higher secondary classes. Filter by department or name.',
          )}
        </p>
      }
    >
      <form
        className="box tfilter"
        role="search"
        aria-label={t('শিক্ষক খুঁজুন', 'Find a teacher')}
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="row">
          <div className="field">
            <label htmlFor="tq">{t('নাম', 'Name')}</label>
            <input
              id="tq"
              type="search"
              autoComplete="off"
              placeholder={t('যেমন: নাসরিন', 'e.g. Nasrin')}
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="td">{t('বিভাগ', 'Department')}</label>
            <select id="td" value={dep} onChange={(e) => setDep(e.target.value)}>
              <option value="">{t('সকল বিভাগ', 'All departments')}</option>
              {DEPARTMENTS.map((d) => (
                <option key={d.id} value={d.id}>
                  {t(d.short[0], d.short[1])}
                </option>
              ))}
            </select>
          </div>
        </div>
        <p className="tcount" role="status" id="tcount">
          <T en={n + ' teacher' + (n === 1 ? '' : 's') + ' shown'}>{bnNum(n) + ' জন শিক্ষক দেখানো হচ্ছে'}</T>
        </p>
      </form>
      {shown.map(({ d, people }) => (
        <section className="tsec" id={'t-' + d.id} aria-labelledby={'th-' + d.id} hidden={!people.length} key={d.id}>
          <h2 id={'th-' + d.id} className="tsec-h">
            {t(d.title[0], d.title[1])}
          </h2>
          <ul className="people">
            {people.map((p) => (
              <li className="card person" key={p.name[1]}>
                <span className="ini" aria-hidden="true">
                  {t(p.ini[0], p.ini[1])}
                </span>
                <div>
                  <h3>{t(p.name[0], p.name[1])}</h3>
                  <p>{t(p.title[0], p.title[1])}</p>
                  <p>{t(p.degree[0], p.degree[1])}</p>
                  <p>
                    {p.badges.map((b, i) => (
                      <Fragment key={i}>
                        {i > 0 && ' '}
                        <span className={b.red ? 'badge red' : 'badge'}>{t(b.text[0], b.text[1])}</span>
                      </Fragment>
                    ))}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="callout" id="tnone" hidden={n > 0}>
        {t('নাম না পেলে নাম অথবা বিভাগ পরিবর্তন করে আবার খুঁজুন।', 'No teacher matches. Try another name or department.')}
      </p>
    </Page>
  );
}
