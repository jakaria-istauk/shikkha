import { useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { asset } from '../../shared/base';

export default function GrsPage() {
  const { t } = useLang();
  return (
    <Page
      id="grs"
      description="শিক্ষা মডেল কলেজের অভিযোগ প্রতিকার ব্যবস্থা (জিআরএস) — প্রোটোটাইপ"
      lead={
        <p className="lead">
          {t(
            'সেবা নিয়ে অভিযোগ কোথায়, কীভাবে করবেন এবং কত দিনে নিষ্পত্তি হবে।',
            'Where and how to complain about a service, and how long it takes to resolve.',
          )}
        </p>
      }
    >
      <div className="callout">
        <p>
          {t(
            'কলেজের কোনো সেবা, কর্মকর্তা বা কর্মচারী সম্পর্কে অভিযোগ থাকলে অনলাইনে grs.gov.bd-এ অথবা সরাসরি কলেজের অভিযোগ নিষ্পত্তি কর্মকর্তার (অনিক) কাছে জানাতে পারেন। আপনার পরিচয় গোপন রাখা হবে।',
            "If you have a complaint about a college service or staff member, submit it online at grs.gov.bd or directly to the college's grievance focal point. Your identity is kept confidential.",
          )}
        </p>
        <p>
          <a className="btn btn-primary" href="https://www.grs.gov.bd">
            {t('grs.gov.bd-এ অনলাইনে অভিযোগ করুন', 'Submit online at grs.gov.bd')}
          </a>
        </p>
      </div>
      <section aria-labelledby="h-off">
        <h2 id="h-off">{t('অভিযোগ গ্রহণকারী কর্মকর্তা', 'Grievance officers')}</h2>
        <div className="grid-2">
          <div className="box">
            <h3>{t('অভিযোগ নিষ্পত্তি কর্মকর্তা (অনিক)', 'Grievance focal point')}</h3>
            <dl className="kv">
              <dt>{t('নাম', 'Name')}</dt>
              <dd>{t('মোঃ রফিকুল ইসলাম', 'Md. Rafiqul Islam')}</dd>
              <dt>{t('পদবি', 'Title')}</dt>
              <dd>{t('সহকারী অধ্যাপক, হিসাববিজ্ঞান', 'Assistant Professor, Accounting')}</dd>
              <dt>{t('ফোন', 'Phone')}</dt>
              <dd>
                <a href="tel:+8801700000333">{t('০১৭০০-০০০৩৩৩', '01700-000333')}</a>
              </dd>
              <dt>{t('ইমেইল', 'Email')}</dt>
              <dd>
                <a href="mailto:grs@shikkhacollege.edu.bd">grs@shikkhacollege.edu.bd</a>
              </dd>
              <dt>{t('কক্ষ', 'Room')}</dt>
              <dd>{t('প্রশাসনিক ভবন, কক্ষ ১০৪', 'Administrative building, room 104')}</dd>
            </dl>
          </div>
          <div className="box">
            <h3>{t('আপিল কর্মকর্তা', 'Appeal officer')}</h3>
            <dl className="kv">
              <dt>{t('নাম', 'Name')}</dt>
              <dd>{t('প্রফেসর মোঃ আব্দুল করিম', 'Prof. Md. Abdul Karim')}</dd>
              <dt>{t('পদবি', 'Title')}</dt>
              <dd>{t('অধ্যক্ষ, শিক্ষা মডেল কলেজ', 'Principal, Shikkha Model College')}</dd>
              <dt>{t('ফোন', 'Phone')}</dt>
              <dd>
                <a href="tel:+8801700000111">{t('০১৭০০-০০০১১১', '01700-000111')}</a>
              </dd>
              <dt>{t('ইমেইল', 'Email')}</dt>
              <dd>
                <a href="mailto:principal@shikkhacollege.edu.bd">principal@shikkhacollege.edu.bd</a>
              </dd>
            </dl>
          </div>
        </div>
      </section>
      <section aria-labelledby="h-how">
        <h2 id="h-how">{t('অভিযোগ নিষ্পত্তির ধাপ', 'How a complaint is handled')}</h2>
        <ol className="steps">
          <li>
            <h3>{t('অভিযোগ দাখিল', 'Submit')}</h3>
            <p>
              {t(
                'grs.gov.bd-এ, ইমেইলে, ডাকযোগে, অভিযোগ বাক্সে বা অনিকের কাছে সরাসরি। অফলাইন ফরম নিচে দেওয়া আছে।',
                'At grs.gov.bd, by email, by post, in the complaint box or in person to the focal point. The offline form is below.',
              )}
            </p>
          </li>
          <li>
            <h3>{t('প্রাপ্তিস্বীকার', 'Acknowledgement')}</h3>
            <p>
              {t(
                '৩ কর্মদিবসের মধ্যে ট্র্যাকিং নম্বরসহ প্রাপ্তিস্বীকার পাবেন।',
                'You get an acknowledgement with a tracking number within 3 working days.',
              )}
            </p>
          </li>
          <li>
            <h3>{t('তদন্ত ও নিষ্পত্তি', 'Investigation and decision')}</h3>
            <p>
              {t(
                'অনিক প্রয়োজনে শুনানি নিয়ে ৩০ কর্মদিবসের মধ্যে নিষ্পত্তি করে আপনাকে জানাবেন।',
                'The focal point investigates, holds a hearing if needed, and tells you the outcome within 30 working days.',
              )}
            </p>
          </li>
          <li>
            <h3>{t('আপিল', 'Appeal')}</h3>
            <p>
              {t(
                'সমাধানে সন্তুষ্ট না হলে বা সময়মতো নিষ্পত্তি না হলে আপিল কর্মকর্তার কাছে আপিল করুন; ২০ কর্মদিবসের মধ্যে নিষ্পত্তি হবে।',
                'If you are not satisfied, or there is no decision in time, appeal to the appeal officer; it is decided within 20 working days.',
              )}
            </p>
          </li>
          <li>
            <h3>{t('ঊর্ধ্বতন দপ্তর', 'Higher office')}</h3>
            <p>
              {t(
                'তারপরও সমাধান না হলে মাধ্যমিক ও উচ্চ শিক্ষা অধিদপ্তরের অভিযোগ ব্যবস্থাপনা সেলে grs.gov.bd-এর মাধ্যমে অভিযোগ করুন।',
                'If still unresolved, complain to the grievance cell of the Directorate of Secondary and Higher Education through grs.gov.bd.',
              )}
            </p>
          </li>
        </ol>
      </section>
      <section aria-labelledby="h-what">
        <h2 id="h-what">{t('অভিযোগে যা লিখবেন', 'What to include')}</h2>
        <ul>
          <li>
            {t(
              'আপনার নাম, ঠিকানা ও মোবাইল নম্বর (গোপন রাখা হবে)',
              'Your name, address and mobile number (kept confidential)',
            )}
          </li>
          <li>{t('কোন সেবা বা কোন ঘটনা, কবে ও কোথায়', 'Which service or incident, when and where')}</li>
          <li>
            {t(
              'সংশ্লিষ্ট কর্মকর্তা বা কর্মচারীর নাম (জানা থাকলে)',
              'Name of the officer or staff member involved, if known',
            )}
          </li>
          <li>{t('প্রমাণ থাকলে তার কপি', 'Copies of any evidence')}</li>
          <li>{t('আপনি কী প্রতিকার চান', 'What remedy you are asking for')}</li>
        </ul>
      </section>
      <section aria-labelledby="h-frm">
        <h2 id="h-frm">{t('অফলাইন অভিযোগ ফরম', 'Offline complaint form')}</h2>
        <ul className="files card">
          <li>
            <div>
              <a href={asset("/files/forms/grs-complaint-form.pdf")}>{t('অভিযোগ দাখিল ফরম', 'Complaint form')}</a>
              <div className="meta">{t('পিডিএফ · নমুনা', 'PDF · sample')}</div>
            </div>
            <a download href={asset("/files/forms/grs-complaint-form.pdf")} className="btn btn-outline">
              {t('ডাউনলোড', 'Download')}
            </a>
          </li>
        </ul>
      </section>
      <section aria-labelledby="h-reg">
        <h2 id="h-reg">{t('অভিযোগ নিষ্পত্তির পরিসংখ্যান, ২০২৬', 'Complaints received and resolved, 2026')}</h2>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">{t('ত্রৈমাসিক', 'Quarter')}</th>
                <th className="num" scope="col">
                  {t('প্রাপ্ত', 'Received')}
                </th>
                <th className="num" scope="col">
                  {t('নিষ্পন্ন', 'Resolved')}
                </th>
                <th className="num" scope="col">
                  {t('আপিল', 'Appealed')}
                </th>
                <th className="num" scope="col">
                  {t('চলমান', 'Pending')}
                </th>
                <th className="num" scope="col">
                  {t('গড় সময় (কর্মদিবস)', 'Average time (working days)')}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{t('জানুয়ারি–মার্চ', 'Jan–Mar')}</td>
                <td className="num">{t('৬', '6')}</td>
                <td className="num">{t('৬', '6')}</td>
                <td className="num">{t('১', '1')}</td>
                <td className="num">{t('০', '0')}</td>
                <td className="num">{t('১৪', '14')}</td>
              </tr>
              <tr>
                <td>{t('এপ্রিল–জুন', 'Apr–Jun')}</td>
                <td className="num">{t('৪', '4')}</td>
                <td className="num">{t('৪', '4')}</td>
                <td className="num">{t('০', '0')}</td>
                <td className="num">{t('০', '0')}</td>
                <td className="num">{t('১১', '11')}</td>
              </tr>
              <tr>
                <td>{t('জুলাই–সেপ্টেম্বর', 'Jul–Sep')}</td>
                <td className="num">{t('৯', '9')}</td>
                <td className="num">{t('৮', '8')}</td>
                <td className="num">{t('১', '1')}</td>
                <td className="num">{t('১', '1')}</td>
                <td className="num">{t('১৭', '17')}</td>
              </tr>
              <tr>
                <td>{t('অক্টোবর–ডিসেম্বর (৯ ডিসেম্বর পর্যন্ত)', 'Oct–Dec (to 9 Dec)')}</td>
                <td className="num">{t('৫', '5')}</td>
                <td className="num">{t('৩', '3')}</td>
                <td className="num">{t('০', '0')}</td>
                <td className="num">{t('২', '2')}</td>
                <td className="num">{t('১২', '12')}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="hint">
          {t(
            'নমুনা পরিসংখ্যান। প্রধান বিষয়: ফি আদায়, সনদ প্রদানে বিলম্ব, ক্যাম্পাসের পরিচ্ছন্নতা।',
            'Sample figures. Main topics: fee collection, delays in certificates, campus cleanliness.',
          )}
        </p>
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
