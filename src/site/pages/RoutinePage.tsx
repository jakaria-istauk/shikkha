import { useState } from 'react';
import { Link } from 'react-router';
import { bnNum, Num, T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { DAYS, LABS, ROUTINES, SLOTS, SUBJECTS, TEACHERS, type Routine } from '../data/routine';

const CLS = { XI: 'একাদশ', XII: 'দ্বাদশ' };
const GRP = {
  Science: ['বিজ্ঞান', 'Science'],
  Humanities: ['মানবিক', 'Humanities'],
  Business: ['ব্যবসায় শিক্ষা', 'Business Studies'],
};

/** One timetable cell: 'SUB CODE@lab*span', '|' (break) or '-*span' (free). */
function Cell({ cell, room }: { cell: string; room: string }) {
  const { t } = useLang();
  if (cell === '|') return <td className="brk" aria-hidden="true"></td>;
  const [body, span] = cell.split('*');
  const colSpan = span ? +span : undefined;
  if (body === '-') {
    return (
      <td colSpan={colSpan} className="muted">
        <span>{t('ছুটি (বৃহস্পতিবার অর্ধদিবস)', 'Free (Thursday half day)')}</span>
      </td>
    );
  }
  const [sub, rest] = body.split(' ');
  const [code, lab] = rest.split('@');
  const place = lab ? LABS[lab] : (['কক্ষ ' + bnNum(room), 'Room ' + room] as const);
  return (
    <td colSpan={colSpan}>
      <span>
        <T
          en={
            <>
              <b>{SUBJECTS[sub][1]}</b>
              <small>
                {code} · {place[1]}
              </small>
            </>
          }
        >
          <b>{SUBJECTS[sub][0]}</b>
          <small>
            {code} · {place[0]}
          </small>
        </T>
      </span>
    </td>
  );
}

function RoutineTable({ r, shown }: { r: Routine; shown: boolean }) {
  const { t } = useLang();
  const codes = [
    ...new Set(
      r.days.flatMap((d) =>
        d
          .split(', ')
          .filter((c) => c.includes(' '))
          .map((c) => c.split(' ')[1].split(/[@*]/)[0]),
      ),
    ),
  ].sort();
  const g = GRP[r.grp];
  return (
    <section className="routine" id={'r-' + r.cls.toLowerCase() + '-' + r.grp.toLowerCase()} hidden={!shown}>
      <div className="tbl-wrap">
        <table className="tbl rt">
          <caption>
            {t(
              'ক্লাস রুটিন: ' + CLS[r.cls] + ' শ্রেণি, ' + g[0] + ' বিভাগ · শ্রেণিকক্ষ ' + bnNum(r.room),
              'Class routine: Class ' + r.cls + ', ' + g[1] + ' · Classroom ' + r.room,
            )}
          </caption>
          <thead>
            <tr>
              <th scope="col">{t('বার', 'Day')}</th>
              {SLOTS.map((s) => (
                <th scope="col" className={s.brk ? 'brk' : undefined} key={s.from}>
                  <span>{t(s.name[0], s.name[1])}</span>
                  <small>
                    <span>
                      <Num>{s.from}</Num>
                    </span>
                    –
                    <span>
                      <Num>{s.to}</Num>
                    </span>
                  </small>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {r.days.map((row, i) => (
              <tr key={i}>
                <th scope="row">{t(DAYS[i][0], DAYS[i][1])}</th>
                {row.split(', ').map((c, k) => (
                  <Cell key={k} cell={c} room={r.room} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="box legend">
        <h2>{t('শিক্ষক কোড', 'Teacher codes')}</h2>
        <ul>
          {codes.map((c) => (
            <li key={c}>
              <b>{c}</b> <span>{t(TEACHERS[c][0], TEACHERS[c][1])}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function RoutinePage() {
  const { t } = useLang();
  const [cls, setCls] = useState('XI');
  const [grp, setGrp] = useState('Science');
  return (
    <Page
      id="routine"
      description="Class routine for HSC classes XI and XII, all groups (prototype)"
      lead={
        <p className="lead">
          {t(
            'শিক্ষাবর্ষ ২০২৬-২৭ (দ্বিতীয় সেমিস্টার, ১ নভেম্বর ২০২৬ থেকে কার্যকর)। শ্রেণি ও বিভাগ বেছে নিন; সংক্ষিপ্ত নাম দিয়ে শিক্ষক বোঝানো হয়েছে।',
            'Session 2026-27 (second term, in effect from 1 November 2026). Choose a class and group; teachers are shown by their short code.',
          )}
        </p>
      }
    >
      <form
        className="box rsel no-print"
        aria-label={t('রুটিন বাছাই', 'Choose a routine')}
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="rrow">
          <div className="field">
            <label htmlFor="rc">{t('শ্রেণি', 'Class')}</label>
            <select id="rc" value={cls} onChange={(e) => setCls(e.target.value)}>
              <option value="XI">{t('একাদশ', 'XI')}</option>
              <option value="XII">{t('দ্বাদশ', 'XII')}</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="rg">{t('বিভাগ', 'Group')}</label>
            <select id="rg" value={grp} onChange={(e) => setGrp(e.target.value)}>
              <option value="Science">{t('বিজ্ঞান', 'Science')}</option>
              <option value="Humanities">{t('মানবিক', 'Humanities')}</option>
              <option value="Business">{t('ব্যবসায় শিক্ষা', 'Business Studies')}</option>
            </select>
          </div>
          <button type="button" className="btn btn-outline" id="rprint" onClick={() => window.print()}>
            {t('রুটিন প্রিন্ট করুন', 'Print routine')}
          </button>
        </div>
      </form>
      {ROUTINES.map((r) => (
        <RoutineTable key={r.cls + r.grp} r={r} shown={r.cls === cls && r.grp === grp} />
      ))}
      <div className="callout no-print">
        <p style={{ margin: '0' }}>
          <T
            en={
              <>
                {
                  'Routine changes are announced on the notice board. Bring a lab coat and practical notebook to practical classes. Holidays and exam dates are in the '
                }
                <Link to="/calendar">academic calendar</Link>.
              </>
            }
          >
            {
              'রুটিন পরিবর্তন হলে নোটিশ বোর্ডে জানানো হয়। ব্যবহারিক ক্লাসে ল্যাব কোট ও ব্যবহারিক খাতা আনতে হবে। একাডেমিক ছুটি ও পরীক্ষার তারিখ '
            }
            <Link to="/calendar">একাডেমিক ক্যালেন্ডারে</Link>
            {' দেখুন।'}
          </T>
        </p>
      </div>
    </Page>
  );
}
