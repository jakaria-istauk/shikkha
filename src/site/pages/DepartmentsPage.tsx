import { Link } from 'react-router';
import { T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';

export default function DepartmentsPage() {
  const { t } = useLang();
  return (
    <Page
      id="departments"
      description="Departments and academic programs of Shikkha Model College (prototype)"
      lead={
        <p className="lead">
          {t(
            'শিক্ষা মডেল কলেজে ১২টি বিভাগে উচ্চ মাধ্যমিক, ডিগ্রি (পাস) ও অনার্স পর্যায়ে পাঠদান করা হয়। প্রতিটি বিভাগের পাঠ্য বিষয়, প্রোগ্রাম ও বিভাগীয় প্রধানের তথ্য নিচে দেওয়া হলো।',
            'Shikkha Model College teaches higher secondary, degree (pass) and honours courses in 12 departments. Each department’s subjects, programs and head are listed below.',
          )}
        </p>
      }
    >
      <section aria-labelledby="h-prog">
        <div className="prose">
          <h2 id="h-prog">{t('প্রোগ্রাম এক নজরে', 'Programs at a glance')}</h2>
        </div>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">{t('প্রোগ্রাম', 'Program')}</th>
                <th scope="col">{t('অধিভুক্তি', 'Affiliation')}</th>
                <th scope="col">{t('মেয়াদ', 'Duration')}</th>
                <th scope="col">{t('আসন', 'Seats')}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">{t('উচ্চ মাধ্যমিক (এইচএসসি)', 'Higher Secondary (HSC)')}</th>
                <td>
                  {t('মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ড, ঢাকা', 'Board of Intermediate and Secondary Education, Dhaka')}
                </td>
                <td>{t('২ বছর', '2 years')}</td>
                <td>
                  {t('বিজ্ঞান ৩০০, মানবিক ২০০, ব্যবসায় শিক্ষা ২৫০', 'Science 300, Humanities 200, Business Studies 250')}
                </td>
              </tr>
              <tr>
                <th scope="row">{t('ডিগ্রি (পাস): বিএ, বিএসএস, বিবিএস, বিএসসি', 'Degree (Pass): BA, BSS, BBS, BSc')}</th>
                <td>{t('জাতীয় বিশ্ববিদ্যালয়, গাজীপুর', 'National University, Gazipur')}</td>
                <td>{t('৩ বছর', '3 years')}</td>
                <td>{t('মোট ৪০০', '400 in total')}</td>
              </tr>
              <tr>
                <th scope="row">
                  {t(
                    'অনার্স: বাংলা, হিসাববিজ্ঞান, ব্যবস্থাপনা, রাষ্ট্রবিজ্ঞান',
                    'Honours: Bangla, Accounting, Management, Political Science',
                  )}
                </th>
                <td>{t('জাতীয় বিশ্ববিদ্যালয়, গাজীপুর', 'National University, Gazipur')}</td>
                <td>{t('৪ বছর', '4 years')}</td>
                <td>{t('প্রতি বিষয়ে ১০০', '100 per subject')}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="callout">
          <p style={{ margin: '0' }}>
            <T
              en={
                <>
                  {'For Class XI admission rules, seats and fees see '}
                  <Link to="/admission">Admission</Link>
                  {'. Subject-wise syllabi are on the '}
                  <Link to="/syllabus">Syllabus</Link>
                  {' page.'}
                </>
              }
            >
              {'একাদশ শ্রেণিতে ভর্তির নিয়ম, আসন ও ফি জানতে '}
              <Link to="/admission">ভর্তি</Link>
              {' পাতা দেখুন। বিষয়ভিত্তিক পাঠ্যসূচি '}
              <Link to="/syllabus">সিলেবাস</Link>
              {' পাতায় আছে।'}
            </T>
          </p>
        </div>
      </section>
      <section aria-labelledby="h-depts">
        <div className="prose">
          <h2 id="h-depts">{t('বিভাগসমূহ', 'Departments')}</h2>
        </div>
        <nav aria-label={t('বিভাগের তালিকা', 'List of departments')} className="box">
          <ul className="dept-jump">
            <li>
              <a href="#dept-bangla">{t('বাংলা', 'Bangla')}</a>
            </li>
            <li>
              <a href="#dept-english">{t('ইংরেজি', 'English')}</a>
            </li>
            <li>
              <a href="#dept-ict">{t('তথ্য ও যোগাযোগ প্রযুক্তি', 'ICT')}</a>
            </li>
            <li>
              <a href="#dept-physics">{t('পদার্থবিজ্ঞান', 'Physics')}</a>
            </li>
            <li>
              <a href="#dept-chemistry">{t('রসায়ন', 'Chemistry')}</a>
            </li>
            <li>
              <a href="#dept-mathematics">{t('গণিত', 'Mathematics')}</a>
            </li>
            <li>
              <a href="#dept-biology">{t('জীববিজ্ঞান', 'Biology')}</a>
            </li>
            <li>
              <a href="#dept-economics">{t('অর্থনীতি', 'Economics')}</a>
            </li>
            <li>
              <a href="#dept-political-science">{t('রাষ্ট্রবিজ্ঞান', 'Political Science')}</a>
            </li>
            <li>
              <a href="#dept-history">{t('ইতিহাস ও দর্শন', 'History & Philosophy')}</a>
            </li>
            <li>
              <a href="#dept-accounting">{t('হিসাববিজ্ঞান', 'Accounting')}</a>
            </li>
            <li>
              <a href="#dept-management">{t('ব্যবস্থাপনা', 'Management')}</a>
            </li>
          </ul>
        </nav>
        <div className="grid-2">
          <article className="box dept" id="dept-bangla" aria-labelledby="h-bangla">
            <h3 id="h-bangla">{t('বাংলা বিভাগ', 'Department of Bangla')}</h3>
            <dl className="kv">
              <dt>{t('বিভাগীয় প্রধান', 'Head')}</dt>
              <dd>{t('দিলরুবা ইয়াসমিন, সহযোগী অধ্যাপক', 'Dilruba Yasmin, Associate Professor')}</dd>
              <dt>{t('উচ্চ মাধ্যমিক', 'HSC')}</dt>
              <dd>{t('বাংলা ১ম ও ২য় পত্র (সকল বিভাগ)', 'Bangla 1st & 2nd paper (all groups)')}</dd>
              <dt>{t('স্নাতক', 'Degree')}</dt>
              <dd>{t('বিএ (পাস); বাংলা অনার্স (৪ বছর)', 'BA (Pass); Bangla Honours (4 years)')}</dd>
              <dt>{t('শিক্ষক', 'Teachers')}</dt>
              <dd>{t('৯ জন', '9')}</dd>
              <dt>{t('চালু', 'Since')}</dt>
              <dd>{t('১৯৯৫', '1995')}</dd>
            </dl>
            <p style={{ margin: '10px 0 0' }}>
              <Link to="/teachers#t-bangla">{t('এই বিভাগের শিক্ষক →', 'Teachers of this department →')}</Link>
            </p>
          </article>
          <article className="box dept" id="dept-english" aria-labelledby="h-english">
            <h3 id="h-english">{t('ইংরেজি বিভাগ', 'Department of English')}</h3>
            <dl className="kv">
              <dt>{t('বিভাগীয় প্রধান', 'Head')}</dt>
              <dd>{t('মোঃ কামাল হোসেন, সহযোগী অধ্যাপক', 'Md. Kamal Hossain, Associate Professor')}</dd>
              <dt>{t('উচ্চ মাধ্যমিক', 'HSC')}</dt>
              <dd>{t('ইংরেজি ১ম ও ২য় পত্র (সকল বিভাগ)', 'English 1st & 2nd paper (all groups)')}</dd>
              <dt>{t('স্নাতক', 'Degree')}</dt>
              <dd>{t('ডিগ্রি পাস কোর্সে আবশ্যিক ইংরেজি', 'Compulsory English in degree pass courses')}</dd>
              <dt>{t('শিক্ষক', 'Teachers')}</dt>
              <dd>{t('৯ জন', '9')}</dd>
              <dt>{t('চালু', 'Since')}</dt>
              <dd>{t('১৯৯৫', '1995')}</dd>
            </dl>
            <p style={{ margin: '10px 0 0' }}>
              <Link to="/teachers#t-english">{t('এই বিভাগের শিক্ষক →', 'Teachers of this department →')}</Link>
            </p>
          </article>
          <article className="box dept" id="dept-ict" aria-labelledby="h-ict">
            <h3 id="h-ict">{t('তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ', 'Department of ICT')}</h3>
            <dl className="kv">
              <dt>{t('বিভাগীয় প্রধান', 'Head')}</dt>
              <dd>{t('তানভীর আহমেদ চৌধুরী, সহকারী অধ্যাপক', 'Tanvir Ahmed Chowdhury, Assistant Professor')}</dd>
              <dt>{t('উচ্চ মাধ্যমিক', 'HSC')}</dt>
              <dd>{t('তথ্য ও যোগাযোগ প্রযুক্তি (সকল বিভাগ)', 'Information & Communication Technology (all groups)')}</dd>
              <dt>{t('স্নাতক', 'Degree')}</dt>
              <dd>{t('ডিগ্রি পাস কোর্সে কম্পিউটার অ্যাপ্লিকেশন', 'Computer applications in degree pass courses')}</dd>
              <dt>{t('শিক্ষক', 'Teachers')}</dt>
              <dd>{t('৫ জন', '5')}</dd>
              <dt>{t('চালু', 'Since')}</dt>
              <dd>{t('২০১৩', '2013')}</dd>
            </dl>
            <p style={{ margin: '10px 0 0' }}>
              <Link to="/teachers#t-ict">{t('এই বিভাগের শিক্ষক →', 'Teachers of this department →')}</Link>
            </p>
          </article>
          <article className="box dept" id="dept-physics" aria-labelledby="h-physics">
            <h3 id="h-physics">{t('পদার্থবিজ্ঞান বিভাগ', 'Department of Physics')}</h3>
            <dl className="kv">
              <dt>{t('বিভাগীয় প্রধান', 'Head')}</dt>
              <dd>{t('মোঃ শফিকুল আলম, সহযোগী অধ্যাপক', 'Md. Shafiqul Alam, Associate Professor')}</dd>
              <dt>{t('উচ্চ মাধ্যমিক', 'HSC')}</dt>
              <dd>{t('পদার্থবিজ্ঞান ১ম ও ২য় পত্র (বিজ্ঞান)', 'Physics 1st & 2nd paper (Science)')}</dd>
              <dt>{t('স্নাতক', 'Degree')}</dt>
              <dd>{t('বিএসসি (পাস)', 'BSc (Pass)')}</dd>
              <dt>{t('শিক্ষক', 'Teachers')}</dt>
              <dd>{t('৬ জন', '6')}</dd>
              <dt>{t('চালু', 'Since')}</dt>
              <dd>{t('১৯৯৭', '1997')}</dd>
            </dl>
            <p style={{ margin: '10px 0 0' }}>
              <Link to="/teachers#t-physics">{t('এই বিভাগের শিক্ষক →', 'Teachers of this department →')}</Link>
            </p>
          </article>
          <article className="box dept" id="dept-chemistry" aria-labelledby="h-chemistry">
            <h3 id="h-chemistry">{t('রসায়ন বিভাগ', 'Department of Chemistry')}</h3>
            <dl className="kv">
              <dt>{t('বিভাগীয় প্রধান', 'Head')}</dt>
              <dd>{t('রোকেয়া সুলতানা, সহযোগী অধ্যাপক', 'Rokeya Sultana, Associate Professor')}</dd>
              <dt>{t('উচ্চ মাধ্যমিক', 'HSC')}</dt>
              <dd>{t('রসায়ন ১ম ও ২য় পত্র (বিজ্ঞান)', 'Chemistry 1st & 2nd paper (Science)')}</dd>
              <dt>{t('স্নাতক', 'Degree')}</dt>
              <dd>{t('বিএসসি (পাস)', 'BSc (Pass)')}</dd>
              <dt>{t('শিক্ষক', 'Teachers')}</dt>
              <dd>{t('৬ জন', '6')}</dd>
              <dt>{t('চালু', 'Since')}</dt>
              <dd>{t('১৯৯৭', '1997')}</dd>
            </dl>
            <p style={{ margin: '10px 0 0' }}>
              <Link to="/teachers#t-chemistry">{t('এই বিভাগের শিক্ষক →', 'Teachers of this department →')}</Link>
            </p>
          </article>
          <article className="box dept" id="dept-mathematics" aria-labelledby="h-mathematics">
            <h3 id="h-mathematics">{t('গণিত বিভাগ', 'Department of Mathematics')}</h3>
            <dl className="kv">
              <dt>{t('বিভাগীয় প্রধান', 'Head')}</dt>
              <dd>{t('আবু সাঈদ মোল্লা, সহযোগী অধ্যাপক', 'Abu Sayeed Mollah, Associate Professor')}</dd>
              <dt>{t('উচ্চ মাধ্যমিক', 'HSC')}</dt>
              <dd>{t('উচ্চতর গণিত ১ম ও ২য় পত্র (বিজ্ঞান)', 'Higher Mathematics 1st & 2nd paper (Science)')}</dd>
              <dt>{t('স্নাতক', 'Degree')}</dt>
              <dd>{t('বিএসসি (পাস)', 'BSc (Pass)')}</dd>
              <dt>{t('শিক্ষক', 'Teachers')}</dt>
              <dd>{t('৭ জন', '7')}</dd>
              <dt>{t('চালু', 'Since')}</dt>
              <dd>{t('১৯৯৭', '1997')}</dd>
            </dl>
            <p style={{ margin: '10px 0 0' }}>
              <Link to="/teachers#t-mathematics">{t('এই বিভাগের শিক্ষক →', 'Teachers of this department →')}</Link>
            </p>
          </article>
          <article className="box dept" id="dept-biology" aria-labelledby="h-biology">
            <h3 id="h-biology">{t('জীববিজ্ঞান বিভাগ', 'Department of Biology')}</h3>
            <dl className="kv">
              <dt>{t('বিভাগীয় প্রধান', 'Head')}</dt>
              <dd>{t('ফারহানা হক, সহকারী অধ্যাপক', 'Farhana Haque, Assistant Professor')}</dd>
              <dt>{t('উচ্চ মাধ্যমিক', 'HSC')}</dt>
              <dd>{t('জীববিজ্ঞান ১ম ও ২য় পত্র, ৪র্থ বিষয় (বিজ্ঞান)', 'Biology 1st & 2nd paper, 4th subject (Science)')}</dd>
              <dt>{t('স্নাতক', 'Degree')}</dt>
              <dd>{t('বিএসসি (পাস)', 'BSc (Pass)')}</dd>
              <dt>{t('শিক্ষক', 'Teachers')}</dt>
              <dd>{t('৬ জন', '6')}</dd>
              <dt>{t('চালু', 'Since')}</dt>
              <dd>{t('১৯৯৭', '1997')}</dd>
            </dl>
            <p style={{ margin: '10px 0 0' }}>
              <Link to="/teachers#t-biology">{t('এই বিভাগের শিক্ষক →', 'Teachers of this department →')}</Link>
            </p>
          </article>
          <article className="box dept" id="dept-economics" aria-labelledby="h-economics">
            <h3 id="h-economics">{t('অর্থনীতি বিভাগ', 'Department of Economics')}</h3>
            <dl className="kv">
              <dt>{t('বিভাগীয় প্রধান', 'Head')}</dt>
              <dd>{t('মোঃ মোজাম্মেল হক, সহযোগী অধ্যাপক', 'Md. Mozammel Haque, Associate Professor')}</dd>
              <dt>{t('উচ্চ মাধ্যমিক', 'HSC')}</dt>
              <dd>
                {t(
                  'অর্থনীতি (মানবিক); অর্থনীতি ৪র্থ বিষয় (ব্যবসায় শিক্ষা)',
                  'Economics (Humanities); Economics 4th subject (Business Studies)',
                )}
              </dd>
              <dt>{t('স্নাতক', 'Degree')}</dt>
              <dd>{t('বিএসএস (পাস)', 'BSS (Pass)')}</dd>
              <dt>{t('শিক্ষক', 'Teachers')}</dt>
              <dd>{t('৬ জন', '6')}</dd>
              <dt>{t('চালু', 'Since')}</dt>
              <dd>{t('১৯৯৫', '1995')}</dd>
            </dl>
            <p style={{ margin: '10px 0 0' }}>
              <Link to="/teachers#t-economics">{t('এই বিভাগের শিক্ষক →', 'Teachers of this department →')}</Link>
            </p>
          </article>
          <article className="box dept" id="dept-political-science" aria-labelledby="h-political-science">
            <h3 id="h-political-science">{t('রাষ্ট্রবিজ্ঞান বিভাগ', 'Department of Political Science')}</h3>
            <dl className="kv">
              <dt>{t('বিভাগীয় প্রধান', 'Head')}</dt>
              <dd>{t('মোঃ রফিকুল ইসলাম, সহযোগী অধ্যাপক', 'Md. Rafiqul Islam, Associate Professor')}</dd>
              <dt>{t('উচ্চ মাধ্যমিক', 'HSC')}</dt>
              <dd>{t('পৌরনীতি ও সুশাসন (মানবিক)', 'Civics & Good Governance (Humanities)')}</dd>
              <dt>{t('স্নাতক', 'Degree')}</dt>
              <dd>{t('বিএসএস (পাস); রাষ্ট্রবিজ্ঞান অনার্স (৪ বছর)', 'BSS (Pass); Political Science Honours (4 years)')}</dd>
              <dt>{t('শিক্ষক', 'Teachers')}</dt>
              <dd>{t('৮ জন', '8')}</dd>
              <dt>{t('চালু', 'Since')}</dt>
              <dd>{t('১৯৯৫', '1995')}</dd>
            </dl>
            <p style={{ margin: '10px 0 0' }}>
              <Link to="/teachers#t-political-science">{t('এই বিভাগের শিক্ষক →', 'Teachers of this department →')}</Link>
            </p>
          </article>
          <article className="box dept" id="dept-history" aria-labelledby="h-history">
            <h3 id="h-history">{t('ইতিহাস ও দর্শন বিভাগ', 'Department of History & Philosophy')}</h3>
            <dl className="kv">
              <dt>{t('বিভাগীয় প্রধান', 'Head')}</dt>
              <dd>{t('নাসিমা বেগম, সহকারী অধ্যাপক', 'Nasima Begum, Assistant Professor')}</dd>
              <dt>{t('উচ্চ মাধ্যমিক', 'HSC')}</dt>
              <dd>{t('ইতিহাস; যুক্তিবিদ্যা ৪র্থ বিষয় (মানবিক)', 'History; Logic 4th subject (Humanities)')}</dd>
              <dt>{t('স্নাতক', 'Degree')}</dt>
              <dd>{t('বিএ (পাস)', 'BA (Pass)')}</dd>
              <dt>{t('শিক্ষক', 'Teachers')}</dt>
              <dd>{t('৬ জন', '6')}</dd>
              <dt>{t('চালু', 'Since')}</dt>
              <dd>{t('১৯৯৫', '1995')}</dd>
            </dl>
            <p style={{ margin: '10px 0 0' }}>
              <Link to="/teachers#t-history">{t('এই বিভাগের শিক্ষক →', 'Teachers of this department →')}</Link>
            </p>
          </article>
          <article className="box dept" id="dept-accounting" aria-labelledby="h-accounting">
            <h3 id="h-accounting">{t('হিসাববিজ্ঞান বিভাগ', 'Department of Accounting')}</h3>
            <dl className="kv">
              <dt>{t('বিভাগীয় প্রধান', 'Head')}</dt>
              <dd>{t('মোঃ নজরুল ইসলাম ভূঁইয়া, সহযোগী অধ্যাপক', 'Md. Nazrul Islam Bhuiyan, Associate Professor')}</dd>
              <dt>{t('উচ্চ মাধ্যমিক', 'HSC')}</dt>
              <dd>
                {t(
                  'হিসাববিজ্ঞান; ফিন্যান্স, ব্যাংকিং ও বিমা (ব্যবসায় শিক্ষা)',
                  'Accounting; Finance, Banking & Insurance (Business Studies)',
                )}
              </dd>
              <dt>{t('স্নাতক', 'Degree')}</dt>
              <dd>{t('বিবিএস (পাস); হিসাববিজ্ঞান অনার্স (৪ বছর)', 'BBS (Pass); Accounting Honours (4 years)')}</dd>
              <dt>{t('শিক্ষক', 'Teachers')}</dt>
              <dd>{t('৯ জন', '9')}</dd>
              <dt>{t('চালু', 'Since')}</dt>
              <dd>{t('১৯৯৬', '1996')}</dd>
            </dl>
            <p style={{ margin: '10px 0 0' }}>
              <Link to="/teachers#t-accounting">{t('এই বিভাগের শিক্ষক →', 'Teachers of this department →')}</Link>
            </p>
          </article>
          <article className="box dept" id="dept-management" aria-labelledby="h-management">
            <h3 id="h-management">{t('ব্যবস্থাপনা বিভাগ', 'Department of Management')}</h3>
            <dl className="kv">
              <dt>{t('বিভাগীয় প্রধান', 'Head')}</dt>
              <dd>{t('মাহবুবুর রহমান তালুকদার, সহকারী অধ্যাপক', 'Mahbubur Rahman Talukder, Assistant Professor')}</dd>
              <dt>{t('উচ্চ মাধ্যমিক', 'HSC')}</dt>
              <dd>
                {t('ব্যবসায় সংগঠন ও ব্যবস্থাপনা (ব্যবসায় শিক্ষা)', 'Business Organisation & Management (Business Studies)')}
              </dd>
              <dt>{t('স্নাতক', 'Degree')}</dt>
              <dd>{t('বিবিএস (পাস); ব্যবস্থাপনা অনার্স (৪ বছর)', 'BBS (Pass); Management Honours (4 years)')}</dd>
              <dt>{t('শিক্ষক', 'Teachers')}</dt>
              <dd>{t('৭ জন', '7')}</dd>
              <dt>{t('চালু', 'Since')}</dt>
              <dd>{t('১৯৯৬', '1996')}</dd>
            </dl>
            <p style={{ margin: '10px 0 0' }}>
              <Link to="/teachers#t-management">{t('এই বিভাগের শিক্ষক →', 'Teachers of this department →')}</Link>
            </p>
          </article>
        </div>
      </section>
    </Page>
  );
}
