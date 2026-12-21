import { useRef, useState, type FormEvent } from 'react';
import { bnNum, latinNum, Num, T, useLang } from '../../i18n/lang';
import { ABSENT, grade, result } from '../../data/store';
import type { ClassName, Group, Student } from '../../data/types';
import { Page } from '../components/Page';
import { db } from '../notices';

/* Results lookup: class, group and roll give the half-yearly marksheet from the portal's data. */
const SUB_BN: Record<string, string> = {
  BAN: 'বাংলা',
  ENG: 'ইংরেজি',
  ICT: 'তথ্য ও যোগাযোগ প্রযুক্তি',
  PHY: 'পদার্থবিজ্ঞান',
  CHE: 'রসায়ন',
  HMA: 'উচ্চতর গণিত',
  BIO: 'জীববিজ্ঞান',
  ECO: 'অর্থনীতি',
  CIV: 'পৌরনীতি ও সুশাসন',
  HIS: 'ইতিহাস',
  LOG: 'যুক্তিবিদ্যা',
  ACC: 'হিসাববিজ্ঞান',
  BOM: 'ব্যবসায় সংগঠন ও ব্যবস্থাপনা',
  FIN: 'ফিন্যান্স, ব্যাংকিং ও বিমা',
};
const SUB_EN: Record<string, string> = {
  BOM: 'Business Organisation & Management',
  FIN: 'Finance, Banking & Insurance',
  ICT: 'Information & Communication Technology',
  HMA: 'Higher Mathematics',
  CIV: 'Civics & Good Governance',
};
const GRP: Record<Group, string> = { Science: 'বিজ্ঞান', Humanities: 'মানবিক', Business: 'ব্যবসায় শিক্ষা' };
const CLS: Record<ClassName, string> = { XI: 'একাদশ', XII: 'দ্বাদশ' };

type Err = [string, string];
type Outcome = { student: Student } | { missing: Group } | null;

function Marksheet({ s }: { s: Student }) {
  const DB = db();
  const r = result(DB, s),
    mk = DB.marks[s.id] || {},
    subs = DB.subjects[s.group];
  return (
    <section className="box marksheet" aria-labelledby="ms-h">
      <div className="ms-head">
        <div className="logo" aria-hidden="true">
          শ
        </div>
        <div>
          <h2 id="ms-h">
            <T en="Academic transcript">একাডেমিক ট্রান্সক্রিপ্ট</T>
          </h2>
          <p>
            <T en="Half-yearly exam 2026 · Shikkha Model College, Pallabi, Mirpur, Dhaka-1216">
              অর্ধবার্ষিক পরীক্ষা ২০২৬ · শিক্ষা মডেল কলেজ, পল্লবী, মিরপুর, ঢাকা-১২১৬
            </T>
          </p>
        </div>
      </div>
      <dl className="kv ms-info">
        <dt>
          <T en="Name">নাম</T>
        </dt>
        <dd>{s.name}</dd>
        <dt>
          <T en="Student ID">শিক্ষার্থী আইডি</T>
        </dt>
        <dd>
          <Num>{s.id}</Num>
        </dd>
        <dt>
          <T en="Class">শ্রেণি</T>
        </dt>
        <dd>
          <T en={s.cls}>{CLS[s.cls]}</T>
        </dd>
        <dt>
          <T en="Group">বিভাগ</T>
        </dt>
        <dd>
          <T en={s.group}>{GRP[s.group]}</T>
        </dd>
        <dt>
          <T en="Roll">রোল</T>
        </dt>
        <dd>
          <Num>{s.roll}</Num>
        </dd>
        <dt>
          <T en="Session">সেশন</T>
        </dt>
        <dd>
          <Num>{s.session}</Num>
        </dd>
      </dl>
      <div className="tbl-wrap">
        <table className="tbl">
          <caption className="sr-only">
            <T en="Subject-wise marks and grades">বিষয়ভিত্তিক নম্বর ও গ্রেড</T>
          </caption>
          <thead>
            <tr>
              <th scope="col">
                <T en="Subject">বিষয়</T>
              </th>
              <th scope="col" className="num">
                <T en="Full marks">পূর্ণমান</T>
              </th>
              <th scope="col" className="num">
                <T en="Marks">প্রাপ্ত নম্বর</T>
              </th>
              <th scope="col">
                <T en="Grade">গ্রেড</T>
              </th>
              <th scope="col" className="num">
                <T en="Point">পয়েন্ট</T>
              </th>
            </tr>
          </thead>
          <tbody>
            {subs.map((sub) => {
              const v = mk[sub.code],
                g = grade(v);
              return (
                <tr key={sub.code}>
                  <td>
                    <T en={SUB_EN[sub.code] || sub.name}>{SUB_BN[sub.code] || sub.name}</T>
                    {sub.fourth && (
                      <>
                        {' '}
                        <span className="muted-s">
                          <T en="(4th subject)">(৪র্থ বিষয়)</T>
                        </span>
                      </>
                    )}
                  </td>
                  <td className="num">
                    <Num>{100}</Num>
                  </td>
                  <td className="num">
                    {v === ABSENT ? <T en="Absent">অনুপস্থিত</T> : <Num>{v === '' || v == null ? '—' : v}</Num>}
                  </td>
                  <td>{g[0]}</td>
                  <td className="num">
                    <Num>{g[1].toFixed(2)}</Num>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr>
              <td>
                <T en="Total">মোট</T>
              </td>
              <td className="num">
                <Num>{subs.length * 100}</Num>
              </td>
              <td className="num">
                <Num>{r.total}</Num>
              </td>
              <td>{r.letter}</td>
              <td className="num">
                GPA <Num>{r.gpa.toFixed(2)}</Num>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p className="ms-result">
        <T en="Result:">ফলাফল:</T>{' '}
        <b className={r.fail ? 'fail' : 'pass'}>{r.fail ? <T en="Failed">অকৃতকার্য</T> : <T en="Passed">উত্তীর্ণ</T>}</b> ·
        GPA{' '}
        <b>
          <Num>{r.gpa.toFixed(2)}</Num>
        </b>{' '}
        ({r.letter})
      </p>
      <p className="hint">
        <T en="Points above 2.00 in the 4th subject are added to the GPA. A fail or absence in any main subject makes the result F.">
          ৪র্থ বিষয়ে ২.০০-এর বেশি পয়েন্ট জিপিএ-তে যোগ হয়। কোনো আবশ্যিক বিষয়ে অকৃতকার্য বা অনুপস্থিত থাকলে ফলাফল F।
        </T>
      </p>
      <p className="no-print">
        <button type="button" className="btn btn-outline" id="rprint" onClick={() => window.print()}>
          <T en="Print marksheet">মার্কশিট প্রিন্ট করুন</T>
        </button>
      </p>
    </section>
  );
}

function ResultForm() {
  const { t } = useLang();
  const [cls, setCls] = useState('');
  const [grp, setGrp] = useState('');
  const [roll, setRoll] = useState('');
  const [errs, setErrs] = useState<Record<string, Err>>({});
  const [out, setOut] = useState<Outcome>(null);
  const sumRef = useRef<HTMLDivElement>(null);
  const outRef = useRef<HTMLDivElement>(null);

  function submit(e: FormEvent) {
    e.preventDefault();
    const rollTxt = latinNum(roll.trim());
    const next: Record<string, Err> = {};
    if (!cls) next.rcls = ['শ্রেণি বাছাই করুন।', 'Choose a class.'];
    if (!grp) next.rgrp = ['বিভাগ বাছাই করুন।', 'Choose a group.'];
    if (!rollTxt) next.rroll = ['রোল নম্বর লিখুন।', 'Enter the roll number.'];
    else if (!(/^\d{1,4}$/.test(rollTxt) && +rollTxt > 0))
      next.rroll = ['শুধু অঙ্কে রোল নম্বর লিখুন, যেমন ১২।', 'Enter the roll number in digits only, for example 12.'];
    setErrs(next);
    if (Object.keys(next).length) {
      setOut(null);
      setTimeout(() => sumRef.current?.focus());
      return;
    }
    const s = db().students.find((x) => x.cls === cls && x.group === grp && x.roll === +rollTxt);
    setOut(s ? { student: s } : { missing: grp as Group });
    setTimeout(() => outRef.current?.focus());
  }

  const ids = Object.keys(errs);
  const fieldErr = (id: string) => (
    <span className="error" id={id + '-e'}>
      {errs[id] && <T en={errs[id][1]}>{errs[id][0]}</T>}
    </span>
  );
  const n = ids.length;
  return (
    <>
      <form className="box form" id="rform" noValidate onSubmit={submit}>
        <div className="err-summary" id="rerr" tabIndex={-1} hidden={!n} ref={sumRef}>
          <h2>
            <T en={'There ' + (n === 1 ? 'is 1 problem' : 'are ' + n + ' problems') + ' with the form'}>
              {'ফরমে ' + bnNum(n) + 'টি সমস্যা আছে'}
            </T>
          </h2>
          <ul>
            {ids.map((id) => (
              <li key={id}>
                <a href={'#' + id}>
                  <T en={errs[id][1]}>{errs[id][0]}</T>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="row">
          <div className="field">
            <label htmlFor="rexam">
              <T en="Examination">পরীক্ষা</T>
            </label>
            <select id="rexam">
              <option value="hy2026">{t('অর্ধবার্ষিক পরীক্ষা ২০২৬', 'Half-yearly exam 2026')}</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="rcls">
              <T en="Class">শ্রেণি</T>{' '}
              <span className="req" aria-hidden="true">
                *
              </span>
            </label>
            <select
              id="rcls"
              required
              aria-describedby="rcls-e"
              aria-invalid={!!errs.rcls}
              value={cls}
              onChange={(e) => setCls(e.target.value)}
            >
              <option value="">{t('শ্রেণি বাছাই করুন', 'Choose class')}</option>
              {(Object.keys(CLS) as ClassName[]).map((c) => (
                <option key={c} value={c}>
                  {t(CLS[c] + ' শ্রেণি', 'Class ' + c)}
                </option>
              ))}
            </select>
            {fieldErr('rcls')}
          </div>
        </div>
        <div className="row">
          <div className="field">
            <label htmlFor="rgrp">
              <T en="Group">বিভাগ</T>{' '}
              <span className="req" aria-hidden="true">
                *
              </span>
            </label>
            <select
              id="rgrp"
              required
              aria-describedby="rgrp-e"
              aria-invalid={!!errs.rgrp}
              value={grp}
              onChange={(e) => setGrp(e.target.value)}
            >
              <option value="">{t('বিভাগ বাছাই করুন', 'Choose group')}</option>
              {(Object.keys(GRP) as Group[]).map((g) => (
                <option key={g} value={g}>
                  {t(GRP[g], g)}
                </option>
              ))}
            </select>
            {fieldErr('rgrp')}
          </div>
          <div className="field">
            <label htmlFor="rroll">
              <T en="Roll number">রোল নম্বর</T>{' '}
              <span className="req" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="rroll"
              inputMode="numeric"
              autoComplete="off"
              maxLength={4}
              required
              aria-describedby="rroll-h rroll-e"
              aria-invalid={!!errs.rroll}
              value={roll}
              onChange={(e) => setRoll(e.target.value)}
            />
            <span className="hint" id="rroll-h">
              <T en="Class roll, for example 12">শ্রেণি রোল, যেমন ১২</T>
            </span>
            {fieldErr('rroll')}
          </div>
        </div>
        <div>
          <button className="btn btn-primary" type="submit">
            <T en="Show result">ফলাফল দেখুন</T>
          </button>
        </div>
      </form>
      <div id="rout" tabIndex={-1} ref={outRef}>
        {out && 'student' in out && <Marksheet s={out.student} />}
        {out && 'missing' in out && (
          <div className="callout warn" role="alert">
            <p style={{ margin: 0 }}>
              <T
                en={
                  'No result was found for this class, group and roll. Check the details and try again. (The sample data has rolls 1 to ' +
                  (out.missing === 'Science' ? 50 : 35) +
                  '.)'
                }
              >
                {'এই শ্রেণি, বিভাগ ও রোলে কোনো ফলাফল পাওয়া যায়নি। তথ্য যাচাই করে আবার চেষ্টা করুন। (নমুনা তথ্যে রোল ১ থেকে ' +
                  bnNum(out.missing === 'Science' ? 50 : 35) +
                  ' পর্যন্ত আছে।)'}
              </T>
            </p>
          </div>
        )}
      </div>
    </>
  );
}

export default function ResultsPage() {
  const { t } = useLang();
  return (
    <Page
      id="results"
      description="শিক্ষা মডেল কলেজের পরীক্ষার ফলাফল (প্রোটোটাইপ)"
      lead={
        <p className="lead">
          {t(
            'মার্কশিট দেখতে শ্রেণি ও বিভাগ বাছাই করে রোল নম্বর লিখুন। কলেজ পোর্টালে যে তথ্য ব্যবহৃত হয়, ফলাফল সেখান থেকেই দেখানো হয়।',
            'Choose the class and group and enter the roll number to see the marksheet. Results come from the same records the college uses in its portal.',
          )}
        </p>
      }
    >
      <ResultForm />
      <div className="callout no-print">
        <p style={{ margin: '0' }}>
          <T
            en={
              <>
                {'Board results (HSC) are published by the Dhaka Education Board at '}
                <a href="https://educationboardresults.gov.bd">educationboardresults.gov.bd</a>
                {'. National University results are at '}
                <a href="https://www.nu.ac.bd/results">nu.ac.bd</a>.
              </>
            }
          >
            {'এইচএসসি বোর্ড পরীক্ষার ফলাফল ঢাকা শিক্ষা বোর্ড '}
            <a href="https://educationboardresults.gov.bd">educationboardresults.gov.bd</a>
            {'-এ প্রকাশ করে। জাতীয় বিশ্ববিদ্যালয়ের ফলাফল '}
            <a href="https://www.nu.ac.bd/results">nu.ac.bd</a>-এ পাওয়া যায়।
          </T>
        </p>
      </div>
    </Page>
  );
}
