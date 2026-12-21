import { T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { asset } from '../../shared/base';

export default function RtiPage() {
  const { t } = useLang();
  return (
    <Page
      id="rti"
      description="তথ্য অধিকার আইন ২০০৯ অনুযায়ী শিক্ষা মডেল কলেজের তথ্য প্রাপ্তির পদ্ধতি — প্রোটোটাইপ"
      lead={
        <p className="lead">
          {t(
            'তথ্য অধিকার আইন, ২০০৯ অনুযায়ী কলেজের তথ্য পাওয়ার নিয়ম, কর্মকর্তা, সময়সীমা ও ফরম।',
            'How to get information from the college under the RTI Act 2009: officers, time limits and forms.',
          )}
        </p>
      }
    >
      <div className="callout">
        <p>
          {t(
            'তথ্য অধিকার আইন, ২০০৯ অনুযায়ী যেকোনো নাগরিক কলেজের কাছে তথ্য চাইতে পারেন। নিচের কর্মকর্তার কাছে নির্ধারিত ফরমে আবেদন করুন।',
            'Under the Right to Information Act 2009, any citizen may ask the college for information. Apply on the prescribed form to the officer below.',
          )}
        </p>
      </div>
      <section aria-labelledby="h-off">
        <h2 id="h-off">{t('দায়িত্বপ্রাপ্ত কর্মকর্তা', 'Officers')}</h2>
        <div className="grid-3">
          <div className="box">
            <h3>{t('দায়িত্বপ্রাপ্ত তথ্য কর্মকর্তা', 'Designated information officer')}</h3>
            <dl className="kv">
              <dt>{t('নাম', 'Name')}</dt>
              <dd>{t('মোছাঃ নাসরিন আক্তার', 'Mst. Nasrin Akter')}</dd>
              <dt>{t('পদবি', 'Title')}</dt>
              <dd>{t('সহকারী অধ্যাপক, বাংলা', 'Assistant Professor, Bangla')}</dd>
              <dt>{t('ফোন', 'Phone')}</dt>
              <dd>
                <a href="tel:+8801700000222">{t('০১৭০০-০০০২২২', '01700-000222')}</a>
              </dd>
              <dt>{t('ইমেইল', 'Email')}</dt>
              <dd>
                <a href="mailto:rti@shikkhacollege.edu.bd">rti@shikkhacollege.edu.bd</a>
              </dd>
            </dl>
          </div>
          <div className="box">
            <h3>{t('বিকল্প তথ্য কর্মকর্তা', 'Alternate information officer')}</h3>
            <dl className="kv">
              <dt>{t('নাম', 'Name')}</dt>
              <dd>{t('মোঃ তৌহিদুল আলম', 'Md. Touhidul Alam')}</dd>
              <dt>{t('পদবি', 'Title')}</dt>
              <dd>{t('প্রভাষক, রাষ্ট্রবিজ্ঞান', 'Lecturer, Political Science')}</dd>
              <dt>{t('ফোন', 'Phone')}</dt>
              <dd>
                <a href="tel:+8801700000999">{t('০১৭০০-০০০৯৯৯', '01700-000999')}</a>
              </dd>
              <dt>{t('ইমেইল', 'Email')}</dt>
              <dd>
                <a href="mailto:rti.alt@shikkhacollege.edu.bd">rti.alt@shikkhacollege.edu.bd</a>
              </dd>
            </dl>
          </div>
          <div className="box">
            <h3>{t('আপিল কর্তৃপক্ষ', 'Appeal authority')}</h3>
            <dl className="kv">
              <dt>{t('নাম', 'Name')}</dt>
              <dd>{t('প্রফেসর ড. মোঃ মাহবুবুর রহমান', 'Prof. Dr. Md. Mahbubur Rahman')}</dd>
              <dt>{t('পদবি', 'Title')}</dt>
              <dd>
                {t(
                  'আঞ্চলিক পরিচালক, মাধ্যমিক ও উচ্চ শিক্ষা, ঢাকা অঞ্চল',
                  'Regional Director, Secondary and Higher Education, Dhaka region',
                )}
              </dd>
              <dt>{t('ফোন', 'Phone')}</dt>
              <dd>
                <a href="tel:+88029550000">{t('০২-৯৫৫০০০০', '02-9550000')}</a>
              </dd>
              <dt>{t('ইমেইল', 'Email')}</dt>
              <dd>
                <a href="mailto:rd.dhaka@dshe.gov.bd">rd.dhaka@dshe.gov.bd</a>
              </dd>
            </dl>
          </div>
        </div>
        <p className="hint">
          {t(
            'নমুনা তথ্য: আপিল কর্তৃপক্ষের নাম ও যোগাযোগ কাল্পনিক।',
            "Sample data: the appeal authority's name and contact details are invented.",
          )}
        </p>
      </section>
      <section aria-labelledby="h-how">
        <h2 id="h-how">{t('তথ্য পাওয়ার ধাপ', 'How to request information')}</h2>
        <ol className="steps">
          <li>
            <h3>{t('ফরম "ক" পূরণ করুন', 'Fill in Form "Ka"')}</h3>
            <p>
              {t(
                'কী তথ্য চান, কোন পদ্ধতিতে (ছাপা কপি, ইমেইল, পরিদর্শন) চান তা লিখুন। সাদা কাগজেও আবেদন করা যায়।',
                'Say what information you want and how (printed copy, email, inspection). A plain-paper application is also accepted.',
              )}
            </p>
          </li>
          <li>
            <h3>{t('জমা দিন', 'Submit it')}</h3>
            <p>
              {t(
                'সরাসরি, ডাকযোগে বা ইমেইলে দায়িত্বপ্রাপ্ত তথ্য কর্মকর্তার কাছে পাঠান। জমার প্রাপ্তিস্বীকারপত্র নিন।',
                'In person, by post or by email to the designated officer. Ask for an acknowledgement.',
              )}
            </p>
          </li>
          <li>
            <h3>{t('মূল্য পরিশোধ', 'Pay the fee')}</h3>
            <p>
              {t(
                'তথ্য প্রস্তুত হলে কর্মকর্তা মূল্য জানাবেন; ৫ কর্মদিবসের মধ্যে ট্রেজারি চালানে পরিশোধ করুন।',
                'When the information is ready the officer tells you the cost; pay it by treasury challan within 5 working days.',
              )}
            </p>
          </li>
          <li>
            <h3>{t('তথ্য গ্রহণ', 'Receive the information')}</h3>
            <p>
              {t(
                'আবেদনের ২০ কর্মদিবসের মধ্যে, তৃতীয় পক্ষ জড়িত হলে ৩০ কর্মদিবসের মধ্যে তথ্য দেওয়া হবে। জীবন-মৃত্যু সংক্রান্ত তথ্য ২৪ ঘণ্টার মধ্যে।',
                'Within 20 working days, or 30 if a third party is involved. Information about life or death within 24 hours.',
              )}
            </p>
          </li>
          <li>
            <h3>{t('আপিল', 'Appeal')}</h3>
            <p>
              {t(
                'তথ্য না পেলে বা সিদ্ধান্তে সংক্ষুব্ধ হলে ৩০ দিনের মধ্যে ফরম "খ"-এ আপিল কর্তৃপক্ষের কাছে আপিল করুন; আপিল ১৫ দিনের মধ্যে নিষ্পত্তি হয়। এরপর তথ্য কমিশনে অভিযোগ করা যায়।',
                'If you get no answer or disagree, appeal on Form "Kha" to the appeal authority within 30 days; it is decided within 15 days. After that you may complain to the Information Commission.',
              )}
            </p>
          </li>
        </ol>
      </section>
      <section aria-labelledby="h-fee">
        <h2 id="h-fee">{t('তথ্যের মূল্য', 'Fees')}</h2>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">{t('তথ্যের ধরন', 'Type of information')}</th>
                <th scope="col">{t('মূল্য', 'Fee')}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{t('A৪ বা লেটার সাইজের প্রতি পৃষ্ঠা লিখিত তথ্য', 'Written information, per A4 or letter page')}</td>
                <td>{t('৳ ২', '৳ 2')}</td>
              </tr>
              <tr>
                <td>{t('বড় আকারের কাগজ', 'Larger paper sizes')}</td>
                <td>{t('প্রকৃত খরচ', 'Actual cost')}</td>
              </tr>
              <tr>
                <td>{t('সিডি, ডিভিডি বা পেনড্রাইভে তথ্য', 'Information on CD, DVD or pen drive')}</td>
                <td>
                  {t(
                    'ডিস্ক আবেদনকারী দিলে বিনামূল্যে; অন্যথায় প্রকৃত মূল্য',
                    'Free if you supply the media; otherwise actual cost',
                  )}
                </td>
              </tr>
              <tr>
                <td>{t('ইমেইলে তথ্য', 'Information by email')}</td>
                <td>{t('বিনামূল্যে', 'Free')}</td>
              </tr>
              <tr>
                <td>{t('পরিদর্শন', 'Inspection')}</td>
                <td>{t('প্রথম ১ ঘণ্টা বিনামূল্যে, পরবর্তী প্রতি ঘণ্টা ৳ ৫', 'First hour free, then ৳ 5 per hour')}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section aria-labelledby="h-pro">
        <h2 id="h-pro">{t('স্বপ্রণোদিতভাবে প্রকাশিত তথ্য', 'Information we publish proactively')}</h2>
        <ul>
          <li>
            {t(
              'কলেজের পরিচিতি, সাংগঠনিক কাঠামো ও গভর্নিং বডি',
              'College profile, organisation chart and governing body',
            )}
          </li>
          <li>{t('শিক্ষক ও কর্মচারীদের তালিকা, পদবি ও যোগাযোগ', 'Teachers and staff with titles and contacts')}</li>
          <li>{t('ভর্তি নীতিমালা, আসন সংখ্যা ও ফি', 'Admission rules, seats and fees')}</li>
          <li>{t('একাডেমিক ক্যালেন্ডার, ক্লাস রুটিন ও সিলেবাস', 'Academic calendar, class routine and syllabus')}</li>
          <li>{t('নোটিশ, পরীক্ষার সময়সূচি ও ফলাফল', 'Notices, exam schedules and results')}</li>
          <li>
            {t('বার্ষিক কর্মসম্পাদন চুক্তি ও শুদ্ধাচার কর্মপরিকল্পনা', 'Annual performance agreement and integrity action plan')}
          </li>
          <li>{t('বার্ষিক বাজেট ও আয়-ব্যয়ের সারসংক্ষেপ', 'Annual budget and income and expense summary')}</li>
          <li>{t('সেবা প্রদান প্রতিশ্রুতি ও অভিযোগ প্রতিকার ব্যবস্থা', 'Citizen charter and grievance redress')}</li>
        </ul>
      </section>
      <section aria-labelledby="h-frm">
        <h2 id="h-frm">{t('ফরম ও সংযোগ', 'Forms and links')}</h2>
        <ul className="files card">
          <li>
            <div>
              <a href={asset("/files/forms/rti-application-form-ka.pdf")}>
                {t('তথ্য প্রাপ্তির আবেদন ফরম (ফরম "ক")', 'Information request form (Form "Ka")')}
              </a>
              <div className="meta">{t('পিডিএফ · নমুনা', 'PDF · sample')}</div>
            </div>
            <a download href={asset("/files/forms/rti-application-form-ka.pdf")} className="btn btn-outline">
              {t('ডাউনলোড', 'Download')}
            </a>
          </li>
          <li>
            <div>
              <a href={asset("/files/forms/rti-appeal-form-kha.pdf")}>
                {t('আপিল আবেদন ফরম (ফরম "খ")', 'Appeal form (Form "Kha")')}
              </a>
              <div className="meta">{t('পিডিএফ · নমুনা', 'PDF · sample')}</div>
            </div>
            <a download href={asset("/files/forms/rti-appeal-form-kha.pdf")} className="btn btn-outline">
              {t('ডাউনলোড', 'Download')}
            </a>
          </li>
        </ul>
        <ul>
          <li>
            <T
              en={
                <>
                  <a href="https://infocom.gov.bd">infocom.gov.bd</a>
                  {' — Information Commission'}
                </>
              }
            >
              <a href="https://infocom.gov.bd">infocom.gov.bd</a>
              {' — তথ্য কমিশন'}
            </T>
          </li>
          <li>
            <T
              en={
                <>
                  <a href="https://rti.gov.bd">rti.gov.bd</a>
                  {' — apply for information online'}
                </>
              }
            >
              <a href="https://rti.gov.bd">rti.gov.bd</a>
              {' — অনলাইনে তথ্য প্রাপ্তির আবেদন'}
            </T>
          </li>
        </ul>
      </section>
      <div className="page-meta">
        <span>{t('সর্বশেষ হালনাগাদ: ৯ ডিসেম্বর ২০২৬', 'Last updated: 9 December 2026')}</span>
        <span>
          {t(
            'তথ্য প্রদানকারী: অধ্যক্ষের কার্যালয়, শিক্ষা মডেল কলেজ',
            'Content owner: Office of the Principal, Shikkha Model College',
          )}
        </span>
      </div>
    </Page>
  );
}
