import { Link } from 'react-router';
import { Num, T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { SYLLABUS } from '../data/syllabus';

const PAPER = { '1': ['১ম পত্র', '1st paper'], '2': ['২য় পত্র', '2nd paper'], S: ['একক পত্র', 'Single paper'] } as const;

export default function SyllabusPage() {
  const { t } = useLang();
  return (
    <Page
      id="syllabus"
      description="HSC syllabus, subject codes and mark distribution by group (prototype)"
      lead={
        <p className="lead">
          {t(
            'উচ্চ মাধ্যমিক (একাদশ–দ্বাদশ) পাঠ্যসূচি জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (এনসিটিবি) নির্ধারিত। নিচে বিভাগভিত্তিক বিষয়, বিষয় কোড ও নম্বর বণ্টন দেওয়া হলো।',
            'The higher secondary (XI–XII) syllabus is set by the National Curriculum and Textbook Board (NCTB). Subjects, subject codes and mark distribution by group are below.',
          )}
        </p>
      }
    >
      <div className="callout">
        <p style={{ margin: '0' }}>
          <T
            en={
              <>
                {'Full syllabus and textbooks: '}
                <a href="https://nctb.gov.bd">nctb.gov.bd</a>
                {' · Exam rules and mark distribution: '}
                <a href="https://dhakaeducationboard.gov.bd">dhakaeducationboard.gov.bd</a>
              </>
            }
          >
            {'পূর্ণাঙ্গ পাঠ্যসূচি ও পাঠ্যবই: '}
            <a href="https://nctb.gov.bd">nctb.gov.bd</a>
            {' · পরীক্ষার নিয়ম ও মানবণ্টন: '}
            <a href="https://dhakaeducationboard.gov.bd">dhakaeducationboard.gov.bd</a>
          </T>
        </p>
      </div>
      {SYLLABUS.map((g) => (
        <section aria-labelledby={'sy-' + g.id} id={g.id} key={g.id}>
          <div className="prose">
            <h2 id={'sy-' + g.id}>{t(g.title[0], g.title[1])}</h2>
          </div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th scope="col">{t('বিষয়', 'Subject')}</th>
                  <th scope="col">{t('পত্র', 'Paper')}</th>
                  <th scope="col">{t('কোড', 'Code')}</th>
                  <th scope="col" className="num">
                    {t('সৃজনশীল (CQ)', 'Written (CQ)')}
                  </th>
                  <th scope="col" className="num">
                    {t('বহুনির্বাচনি (MCQ)', 'MCQ')}
                  </th>
                  <th scope="col" className="num">
                    {t('ব্যবহারিক', 'Practical')}
                  </th>
                  <th scope="col" className="num">
                    {t('মোট', 'Total')}
                  </th>
                </tr>
              </thead>
              <tbody>
                {g.subjects.flatMap((sub) =>
                  sub.papers.map(([paper, code, ...marks], k) => (
                    <tr key={code}>
                      {k === 0 && (
                        <th scope="row" rowSpan={sub.papers.length > 1 ? sub.papers.length : undefined}>
                          {t(sub.name[0], sub.name[1])}
                          {sub.fourth && (
                            <>
                              {' '}
                              <span className="badge">{t('৪র্থ বিষয়', '4th subject')}</span>
                            </>
                          )}
                        </th>
                      )}
                      <td>{t(PAPER[paper][0], PAPER[paper][1])}</td>
                      <td>
                        <Num>{code}</Num>
                      </td>
                      {marks.map((m, c) => (
                        <td className="num" key={c}>
                          {m === null ? (
                            <>
                              <span aria-hidden="true">—</span>
                              <span className="sr-only">{t('প্রযোজ্য নয়', 'not applicable')}</span>
                            </>
                          ) : (
                            <span>
                              <Num>{m}</Num>
                            </span>
                          )}
                        </td>
                      ))}
                      <td className="num">
                        <Num>{marks.reduce<number>((a, m) => a + (m ?? 0), 0)}</Num>
                      </td>
                    </tr>
                  )),
                )}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      <div className="box prose">
        <h2>{t('পাস নম্বর ও গ্রেড', 'Pass marks and grades')}</h2>
        <ul>
          <li>
            {t(
              'সৃজনশীল, বহুনির্বাচনি ও ব্যবহারিক অংশে আলাদাভাবে ৩৩% নম্বর পেতে হবে।',
              'Students must score 33% separately in the written, MCQ and practical parts.',
            )}
          </li>
          <li>
            {t(
              'গ্রেড: ৮০–১০০ এ+ (৫.০০), ৭০–৭৯ এ (৪.০০), ৬০–৬৯ এ- (৩.৫০), ৫০–৫৯ বি (৩.০০), ৪০–৪৯ সি (২.০০), ৩৩–৩৯ ডি (১.০০), ০–৩২ এফ।',
              'Grades: 80–100 A+ (5.00), 70–79 A (4.00), 60–69 A- (3.50), 50–59 B (3.00), 40–49 C (2.00), 33–39 D (1.00), 0–32 F.',
            )}
          </li>
          <li>
            {t(
              '৪র্থ বিষয়ে ২.০০-এর বেশি প্রাপ্ত পয়েন্ট জিপিএ-তে যোগ হয়; কোনো আবশ্যিক বিষয়ে অকৃতকার্য হলে ফল এফ।',
              'Points above 2.00 in the 4th subject are added to the GPA; failing any main subject gives F.',
            )}
          </li>
        </ul>
      </div>
      <div className="box prose">
        <h2>
          {t(
            'একাদশ শ্রেণি: অর্ধবার্ষিক পরীক্ষা ২০২৬-এর সিলেবাস (সারসংক্ষেপ)',
            'Class XI: half-yearly exam 2026 syllabus (summary)',
          )}
        </h2>
        <dl className="kv">
          <dt>{t('বাংলা', 'Bangla')}</dt>
          <dd>
            {t(
              'অপরিচিতা, বিলাসী, আমার পথ, মাসি-পিসি; কবিতা: ঐকতান, সোনার তরী; ব্যাকরণ: বানান ও উচ্চারণের নিয়ম',
              'Selected prose and poems from the 1st paper textbook; grammar: spelling and pronunciation rules',
            )}
          </dd>
          <dt>{t('ইংরেজি', 'English')}</dt>
          <dd>
            {t(
              'Units 1–4 (Education and life, Art and craft, Myths and literature, History); grammar: articles, prepositions, right form of verbs',
              'Units 1–4 (Education and life, Art and craft, Myths and literature, History); grammar: articles, prepositions, right form of verbs',
            )}
          </dd>
          <dt>{t('তথ্য ও যোগাযোগ প্রযুক্তি', 'Information & Communication Technology')}</dt>
          <dd>
            {t(
              'অধ্যায় ১–৩: বিশ্ব ও বাংলাদেশ প্রেক্ষিত, কমিউনিকেশন সিস্টেম ও নেটওয়ার্কিং, সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস',
              'Chapters 1–3: world and Bangladesh perspective, communication systems and networking, number systems and digital devices',
            )}
          </dd>
          <dt>{t('পদার্থবিজ্ঞান', 'Physics')}</dt>
          <dd>
            {t(
              '১ম পত্র: ভৌত জগৎ ও পরিমাপ, ভেক্টর, গতিবিদ্যা, নিউটনিয়ান বলবিদ্যা',
              '1st paper: physical world and measurement, vectors, dynamics, Newtonian mechanics',
            )}
          </dd>
          <dt>{t('হিসাববিজ্ঞান', 'Accounting')}</dt>
          <dd>
            {t(
              '১ম পত্র: হিসাববিজ্ঞান পরিচিতি, হিসাবের বই, ব্যাংক সমন্বয় বিবরণী',
              '1st paper: introduction to accounting, books of accounts, bank reconciliation statement',
            )}
          </dd>
          <dt>{t('অর্থনীতি', 'Economics')}</dt>
          <dd>
            {t(
              '১ম পত্র: মৌলিক অর্থনৈতিক সমস্যা, ভোক্তা ও উৎপাদকের আচরণ, উৎপাদন ও সংগঠন',
              '1st paper: basic economic problems, consumer and producer behaviour, production and organisation',
            )}
          </dd>
        </dl>
        <p style={{ marginTop: '12px' }}>
          <T
            en={
              <>
                {
                  'Test and year-final exams cover the full syllabus. Get the detailed subject syllabus from the department or the '
                }
                <Link to="/downloads">Downloads</Link>
                {' page.'}
              </>
            }
          >
            {
              'টেস্ট ও বার্ষিক পরীক্ষায় পূর্ণ পাঠ্যসূচি থেকে প্রশ্ন হবে। বিষয়ভিত্তিক বিস্তারিত সিলেবাস সংশ্লিষ্ট বিভাগ থেকে সংগ্রহ করুন অথবা '
            }
            <Link to="/downloads">ফরম ও ডাউনলোড</Link>
            {' পাতা দেখুন।'}
          </T>
        </p>
      </div>
    </Page>
  );
}
