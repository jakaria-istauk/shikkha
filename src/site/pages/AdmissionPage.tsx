import { Link } from 'react-router';
import { T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { asset } from '../../shared/base';

export default function AdmissionPage() {
  const { t } = useLang();
  return (
    <Page
      id="admission"
      description="শিক্ষা মডেল কলেজে একাদশ শ্রেণি ও ডিগ্রি/অনার্স ভর্তির নিয়ম, আসন, ফি ও প্রয়োজনীয় কাগজপত্র (প্রোটোটাইপ)"
      lead={
        <p className="lead">
          {t(
            'শিক্ষাবর্ষ ২০২৬-২৭-এ একাদশ শ্রেণিতে ভর্তি সরকারের কেন্দ্রীয় অনলাইন ব্যবস্থার মাধ্যমে হবে। আসন, ফি, কাগজপত্র ও তারিখ নিচে দেওয়া হলো।',
            "Class XI admission for session 2026-27 is through the government's central online system. Seats, fees, documents and dates are below.",
          )}
        </p>
      }
    >
      <div className="callout warn" role="note">
        <strong>{t('ভর্তি চলছে:', 'Admission is open:')}</strong>{' '}
        <span>
          {t(
            '২য় মেধাতালিকার ফল ১৮ ডিসেম্বর ২০২৬ প্রকাশিত হবে। নির্বাচিত শিক্ষার্থীদের ২৪ ডিসেম্বর ২০২৬-এর মধ্যে কলেজে ভর্তি নিশ্চিত করতে হবে।',
            '2nd merit list result published on 18 December 2026. Selected students must confirm admission at the college by 24 December 2026.',
          )}
        </span>
      </div>
      <div className="prose" style={{ maxWidth: 'none' }}>
        <section id="online" aria-labelledby="h-online">
          <h2 id="h-online">{t('একাদশ শ্রেণিতে অনলাইন আবেদন', 'Online application: Class XI')}</h2>
          <p>
            <T
              en={
                <>
                  {'Applications are taken only at '}
                  <a href="https://xiclassadmission.gov.bd">xiclassadmission.gov.bd</a>
                  {
                    ", the central admission website of the Dhaka Education Board. The college does not sell paper application forms for Class XI. Shikkha Model College's EIIN is "
                  }
                  <b>108742</b>; use it to choose the college.
                </>
              }
            >
              {'আবেদন শুধু ঢাকা শিক্ষা বোর্ডের কেন্দ্রীয় ভর্তি ওয়েবসাইট '}
              <a href="https://xiclassadmission.gov.bd">xiclassadmission.gov.bd</a>
              {
                '-এ গ্রহণ করা হয়। একাদশ শ্রেণির জন্য কলেজ কাগজের আবেদন ফরম বিক্রি করে না। কলেজ পছন্দের সময় শিক্ষা মডেল কলেজের ইআইআইএন '
              }
              <b>১০৮৭৪২</b>
              {' ব্যবহার করুন।'}
            </T>
          </p>
          <p>
            <a className="btn btn-primary" href="https://xiclassadmission.gov.bd">
              {t('xiclassadmission.gov.bd-এ আবেদন করুন', 'Apply at xiclassadmission.gov.bd')}
            </a>
          </p>
          <h3>{t('ধাপসমূহ', 'Steps')}</h3>
          <ol className="steps">
            <li>
              <h3>{t('আবেদন ফি পরিশোধ', 'Pay the application fee')}</h3>
              <p>
                {t(
                  'ভর্তির ওয়েবসাইটে দেখানো নিয়মে টেলিটক, বিকাশ, নগদ, রকেট বা শিওরক্যাশের মাধ্যমে ২২০ টাকা পরিশোধ করুন।',
                  'Pay Tk 220 through Teletalk, bKash, Nagad, Rocket or SureCash as shown on the admission website.',
                )}
              </p>
            </li>
            <li>
              <h3>{t('অনলাইনে আবেদন ও কলেজ পছন্দ', 'Apply online and choose colleges')}</h3>
              <p>
                {t(
                  'পছন্দক্রম অনুযায়ী ৫ থেকে ১০টি কলেজ বাছাই করুন। শিক্ষা মডেল কলেজ (ইআইআইএন ১০৮৭৪২) ও আপনার বিভাগ নির্বাচন করুন।',
                  'Choose 5 to 10 colleges in order of preference. Select Shikkha Model College (EIIN 108742) and your group.',
                )}
              </p>
            </li>
            <li>
              <h3>{t('মেধাতালিকা দেখুন', 'Check the merit list')}</h3>
              <p>
                {t(
                  'ফলাফল ওয়েবসাইটে এবং আবেদনে ব্যবহৃত মোবাইল নম্বরে এসএমএসে প্রকাশ করা হয়।',
                  'Results are published on the website and by SMS to the mobile number used in the application.',
                )}
              </p>
            </li>
            <li>
              <h3>{t('অনলাইনে নির্বাচন নিশ্চিত করুন', 'Confirm selection online')}</h3>
              <p>
                {t(
                  'নির্ধারিত সময়ের মধ্যে ১৮৫ টাকা নিশ্চায়ন ফি দিন, অন্যথায় নির্বাচন বাতিল হবে।',
                  'Pay the Tk 185 confirmation fee within the deadline, or your selection is cancelled.',
                )}
              </p>
            </li>
            <li>
              <h3>{t('কলেজে ভর্তি', 'Admit at the college')}</h3>
              <p>
                {t(
                  'নিচের কাগজপত্র নিয়ে কলেজ অফিসে আসুন, ভর্তি ফরম পূরণ করুন এবং ভর্তি ফি পরিশোধ করুন।',
                  'Come to the college office with the documents below, fill in the admission form and pay the admission fee.',
                )}
              </p>
            </li>
          </ol>
        </section>
        <section aria-labelledby="h-elig">
          <h2 id="h-elig">{t('যোগ্যতা (এসএসসি-তে ন্যূনতম জিপিএ)', 'Eligibility (minimum SSC GPA)')}</h2>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>{t('বিভাগ', 'Group')}</th>
                  <th>{t('এসএসসি বিভাগ', 'SSC group')}</th>
                  <th className="num">{t('ন্যূনতম জিপিএ', 'Minimum GPA')}</th>
                  <th className="num">{t('কোটা আসন', 'Quota seats')}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{t('বিজ্ঞান', 'Science')}</td>
                  <td>{t('শুধু বিজ্ঞান', 'Science only')}</td>
                  <td className="num">{t('৪.৫০', '4.50')}</td>
                  <td className="num">{t('২১', '21')}</td>
                </tr>
                <tr>
                  <td>{t('মানবিক', 'Humanities')}</td>
                  <td>{t('যেকোনো বিভাগ', 'Any group')}</td>
                  <td className="num">{t('৩.৫০', '3.50')}</td>
                  <td className="num">{t('১৪', '14')}</td>
                </tr>
                <tr>
                  <td>{t('ব্যবসায় শিক্ষা', 'Business Studies')}</td>
                  <td>{t('বিজ্ঞান বা ব্যবসায় শিক্ষা', 'Science or Business')}</td>
                  <td className="num">{t('৪.০০', '4.00')}</td>
                  <td className="num">{t('১৭', '17')}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            {t(
              'কোটা আসন বোর্ডের নীতিমালা অনুযায়ী: মুক্তিযোদ্ধার সন্তান ৫%, কলেজের নিজস্ব এলাকা ২% এবং ভর্তি নীতিমালা ২০২৬-২৭ অনুযায়ী মন্ত্রণালয় ও অধিদপ্তরের কর্মচারীদের সন্তান।',
              "Quota seats follow the Board's policy: freedom fighters' children 5%, the college's own area 2%, and children of the Ministry and Directorate's staff, as set in the admission policy 2026-27.",
            )}
          </p>
        </section>
        <section aria-labelledby="h-seats">
          <h2 id="h-seats">{t('আসন সংখ্যা, শিক্ষাবর্ষ ২০২৬-২৭', 'Seats, session 2026-27')}</h2>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>{t('বিভাগ', 'Group')}</th>
                  <th className="num">{t('আসন', 'Seats')}</th>
                  <th className="num">{t('শাখা', 'Sections')}</th>
                  <th>{t('৪র্থ বিষয়ের বিকল্প', '4th subject choices')}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{t('বিজ্ঞান', 'Science')}</td>
                  <td className="num">{t('৩০০', '300')}</td>
                  <td className="num">{t('৬', '6')}</td>
                  <td>{t('জীববিজ্ঞান বা উচ্চতর গণিত', 'Biology or Higher Math')}</td>
                </tr>
                <tr>
                  <td>{t('মানবিক', 'Humanities')}</td>
                  <td className="num">{t('২০০', '200')}</td>
                  <td className="num">{t('৪', '4')}</td>
                  <td>{t('যুক্তিবিদ্যা, মনোবিজ্ঞান বা সমাজকর্ম', 'Logic, Psychology or Social Work')}</td>
                </tr>
                <tr>
                  <td>{t('ব্যবসায় শিক্ষা', 'Business Studies')}</td>
                  <td className="num">{t('২৫০', '250')}</td>
                  <td className="num">{t('৫', '5')}</td>
                  <td>{t('অর্থনীতি বা কৃষিশিক্ষা', 'Economics or Agriculture')}</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td>{t('মোট', 'Total')}</td>
                  <td className="num">{t('৭৫০', '750')}</td>
                  <td className="num">{t('১৫', '15')}</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>
        <section aria-labelledby="h-fees">
          <h2 id="h-fees">{t('ভর্তির সময় ফি', 'Fees at admission')}</h2>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>{t('খাত', 'Item')}</th>
                  <th className="num">{t('বিজ্ঞান', 'Science')}</th>
                  <th className="num">{t('মানবিক', 'Humanities')}</th>
                  <th className="num">{t('ব্যবসায়', 'Business')}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{t('ভর্তি ফি', 'Admission fee')}</td>
                  <td className="num">{t('৳ ৫,৫০০', 'Tk 5,500')}</td>
                  <td className="num">{t('৳ ৫,৫০০', 'Tk 5,500')}</td>
                  <td className="num">{t('৳ ৫,৫০০', 'Tk 5,500')}</td>
                </tr>
                <tr>
                  <td>{t('সেশন চার্জ (বার্ষিক)', 'Session charge (yearly)')}</td>
                  <td className="num">{t('৳ ১,৫০০', 'Tk 1,500')}</td>
                  <td className="num">{t('৳ ১,৫০০', 'Tk 1,500')}</td>
                  <td className="num">{t('৳ ১,৫০০', 'Tk 1,500')}</td>
                </tr>
                <tr>
                  <td>{t('প্রথম মাসের বেতন (জুলাই)', 'Tuition, first month (July)')}</td>
                  <td className="num">{t('৳ ১,২০০', 'Tk 1,200')}</td>
                  <td className="num">{t('৳ ১,০০০', 'Tk 1,000')}</td>
                  <td className="num">{t('৳ ১,০০০', 'Tk 1,000')}</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td>{t('ভর্তির সময় মোট', 'Total at admission')}</td>
                  <td className="num">{t('৳ ৮,২০০', 'Tk 8,200')}</td>
                  <td className="num">{t('৳ ৮,০০০', 'Tk 8,000')}</td>
                  <td className="num">{t('৳ ৮,০০০', 'Tk 8,000')}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <p>
            <T
              en={
                <>
                  {'Fees can be paid at the college office, by bKash/Nagad or at Sonali Bank. See '}
                  <Link to="/fees">Fee payment</Link>. Students from low-income families may apply for a full or half
                  tuition waiver.
                </>
              }
            >
              {'ফি কলেজ অফিসে, বিকাশ/নগদে বা সোনালী ব্যাংকে পরিশোধ করা যায়। দেখুন '}
              <Link to="/fees">ফি পরিশোধ</Link>। স্বল্প আয়ের পরিবারের শিক্ষার্থীরা পূর্ণ বা অর্ধ বেতন মওকুফের আবেদন করতে পারে।
            </T>
          </p>
        </section>
        <section aria-labelledby="h-docs">
          <h2 id="h-docs">{t('যেসব কাগজপত্র আনতে হবে', 'Documents to bring')}</h2>
          <ul>
            <li>
              {t(
                'অনলাইন নির্বাচন নিশ্চায়নের কপি (xiclassadmission.gov.bd থেকে প্রিন্ট)',
                'Online selection confirmation copy (printed from xiclassadmission.gov.bd)',
              )}
            </li>
            <li>
              {t(
                'এসএসসি নম্বরপত্র (অনলাইন কপি) ও প্রবেশপত্র, প্রথম শ্রেণির কর্মকর্তা কর্তৃক সত্যায়িত ফটোকপি',
                'SSC marksheet (online copy) and admit card, photocopies attested by a gazetted officer',
              )}
            </li>
            <li>{t('এসএসসি রেজিস্ট্রেশন কার্ডের ফটোকপি', 'SSC registration card, photocopy')}</li>
            <li>{t('পূর্ববর্তী বিদ্যালয়ের প্রশংসাপত্র (মূল কপি)', 'Testimonial from the previous school (original)')}</li>
            <li>{t('জন্ম নিবন্ধন সনদের ফটোকপি', 'Birth registration certificate, photocopy')}</li>
            <li>{t('৪ কপি পাসপোর্ট আকারের রঙিন ছবি', '4 passport-size colour photos')}</li>
            <li>{t('পিতা-মাতার জাতীয় পরিচয়পত্রের ফটোকপি', "Parents' national ID cards, photocopies")}</li>
            <li>{t('কোটায় ভর্তি হলে কোটার সনদ', 'Quota certificate, if admitted under a quota')}</li>
          </ul>
          <p>
            <T
              en={
                <>
                  {'The admission form is given at the office; you can also '}
                  <a href={asset("/files/forms/admission-form-xi.pdf")}>download the Class XI admission form (PDF)</a>
                  {' and bring it filled in. Other forms are on '}
                  <Link to="/downloads">Download forms</Link>.
                </>
              }
            >
              {'ভর্তি ফরম অফিসে দেওয়া হয়; চাইলে '}
              <a href={asset("/files/forms/admission-form-xi.pdf")}>একাদশ শ্রেণির ভর্তি ফরম (পিডিএফ) ডাউনলোড</a>
              {' করে পূরণ করে আনতে পারেন। অন্যান্য ফরম '}
              <Link to="/downloads">ফরম ডাউনলোড</Link>
              {' পাতায়।'}
            </T>
          </p>
        </section>
        <section aria-labelledby="h-time">
          <h2 id="h-time">{t('ভর্তির সময়সূচি ২০২৬-২৭', 'Admission timeline 2026-27')}</h2>
          <ol className="timeline">
            <li>
              <b>{t('১০ – ২৪ নভেম্বর ২০২৬', '10 – 24 November 2026')}</b>
              <span>{t('অনলাইনে আবেদন (১ম পর্যায়)', 'Online application (1st phase)')}</span>
            </li>
            <li>
              <b>{t('২ ডিসেম্বর ২০২৬', '2 December 2026')}</b>
              <span>{t('১ম মেধাতালিকা প্রকাশ', '1st merit list published')}</span>
            </li>
            <li>
              <b>{t('৩ – ৮ ডিসেম্বর ২০২৬', '3 – 8 December 2026')}</b>
              <span>{t('অনলাইনে নিশ্চায়ন ও কলেজে ভর্তি', 'Online confirmation and admission at the college')}</span>
            </li>
            <li>
              <b>{t('১৮ ডিসেম্বর ২০২৬', '18 December 2026')}</b>
              <span>{t('২য় মেধাতালিকা প্রকাশ', '2nd merit list published')}</span>
            </li>
            <li>
              <b>{t('১৯ – ২৪ ডিসেম্বর ২০২৬', '19 – 24 December 2026')}</b>
              <span>{t('২য় তালিকা থেকে ভর্তি', 'Admission from the 2nd list')}</span>
            </li>
            <li>
              <b>{t('৩ জানুয়ারি ২০২৭', '3 January 2027')}</b>
              <span>
                {t(
                  'ক্লাস শুরু; নবীন শিক্ষার্থীদের পরিচিতি সভা সকাল ১০টায়',
                  'Classes begin; orientation for new students at 10:00 am',
                )}
              </span>
            </li>
          </ol>
          <p className="hint">
            {t(
              'তারিখগুলো ঢাকা শিক্ষা বোর্ডের বিজ্ঞপ্তি অনুযায়ী এবং পরিবর্তন হতে পারে; বোর্ডের বিজ্ঞপ্তিই চূড়ান্ত।',
              "Dates follow the Dhaka Education Board's circular and may change; the Board's notice prevails.",
            )}
          </p>
        </section>
        <section aria-labelledby="h-nu">
          <h2 id="h-nu">{t('ডিগ্রি (পাস) ও অনার্স ভর্তি', 'Degree (pass) and honours admission')}</h2>
          <p>
            <T
              en={
                <>
                  {
                    'Admission to the Degree (pass) programmes (BA, BSS, BBS, BSc) and to Honours (Bangla, Accounting, Management, Political Science) is through the National University. Apply at '
                  }
                  <a href="https://app11.nu.edu.bd">app11.nu.edu.bd</a>
                  {' and read the circular at '}
                  <a href="https://www.nu.ac.bd">nu.ac.bd</a>
                  {". The college's NU code is "}
                  <b>1186</b>.
                </>
              }
            >
              {
                'ডিগ্রি (পাস) প্রোগ্রাম (বিএ, বিএসএস, বিবিএস, বিএসসি) ও অনার্সে (বাংলা, হিসাববিজ্ঞান, ব্যবস্থাপনা, রাষ্ট্রবিজ্ঞান) ভর্তি জাতীয় বিশ্ববিদ্যালয়ের মাধ্যমে হয়। আবেদন করুন '
              }
              <a href="https://app11.nu.edu.bd">app11.nu.edu.bd</a>
              {'-এ এবং বিজ্ঞপ্তি দেখুন '}
              <a href="https://www.nu.ac.bd">nu.ac.bd</a>
              {'-এ। কলেজের জাতীয় বিশ্ববিদ্যালয় কোড '}
              <b>১১৮৬</b>।
            </T>
          </p>
        </section>
        <section aria-labelledby="h-help">
          <h2 id="h-help">{t('ভর্তি সহায়তা ডেস্ক', 'Admission help desk')}</h2>
          <div className="box">
            <dl className="kv">
              <dt>{t('কোথায়', 'Where')}</dt>
              <dd>{t('কক্ষ ১০৪, প্রশাসনিক ভবন, নিচতলা', 'Room 104, Administrative Building, ground floor')}</dd>
              <dt>{t('কখন', 'When')}</dt>
              <dd>{t('শনিবার থেকে বৃহস্পতিবার, সকাল ৯টা – বিকাল ৪টা', 'Saturday to Thursday, 9:00 am – 4:00 pm')}</dd>
              <dt>{t('ফোন', 'Phone')}</dt>
              <dd>
                <a href="tel:+8801700000111">{t('০১৭০০-০০০১১১', '01700-000111')}</a>
              </dd>
              <dt>{t('ইমেইল', 'Email')}</dt>
              <dd>
                <a href="mailto:info@shikkhacollege.edu.bd">info@shikkhacollege.edu.bd</a>
              </dd>
              <dt>{t('ভর্তি কমিটি', 'Admission committee')}</dt>
              <dd>
                {t(
                  'আহ্বায়ক: মোঃ শফিকুল ইসলাম, সহযোগী অধ্যাপক (পদার্থবিজ্ঞান)',
                  'Convener: Md. Shafiqul Islam, Associate Professor (Physics)',
                )}
              </dd>
            </dl>
          </div>
        </section>
      </div>
    </Page>
  );
}
