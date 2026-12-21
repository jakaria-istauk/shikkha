import { useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { asset } from '../../shared/base';

export default function IntegrityPage() {
  const { t } = useLang();
  return (
    <Page
      id="integrity"
      description="শিক্ষা মডেল কলেজের জাতীয় শুদ্ধাচার কৌশল কর্মপরিকল্পনা — প্রোটোটাইপ"
      lead={
        <p className="lead">
          {t(
            'নৈতিকতা কমিটি, শুদ্ধাচার কর্মপরিকল্পনা, অগ্রগতি ও শুদ্ধাচার পুরস্কার।',
            'Ethics committee, integrity action plan, progress and the integrity award.',
          )}
        </p>
      }
    >
      <div className="callout">
        <p>
          {t(
            'জাতীয় শুদ্ধাচার কৌশল (২০১২) অনুযায়ী শিক্ষা মডেল কলেজ প্রতি অর্থবছরে শুদ্ধাচার কর্মপরিকল্পনা প্রণয়ন, বাস্তবায়ন ও ত্রৈমাসিক পরিবীক্ষণ করে।',
            'Under the National Integrity Strategy (2012), Shikkha Model College prepares an integrity action plan each year, carries it out and reviews it every quarter.',
          )}
        </p>
      </div>
      <section aria-labelledby="h-com">
        <h2 id="h-com">{t('নৈতিকতা কমিটি', 'Ethics committee')}</h2>
        <ul className="people">
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('ক', 'AK')}
            </span>
            <div>
              <h3>{t('প্রফেসর মোঃ আব্দুল করিম', 'Prof. Md. Abdul Karim')}</h3>
              <p>{t('অধ্যক্ষ · সভাপতি', 'Principal · Chair')}</p>
            </div>
          </li>
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('শা', 'SY')}
            </span>
            <div>
              <h3>{t('ড. শামীমা ইয়াসমিন', 'Dr. Shamima Yasmin')}</h3>
              <p>{t('উপাধ্যক্ষ · সদস্য', 'Vice-Principal · Member')}</p>
            </div>
          </li>
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('মা', 'MR')}
            </span>
            <div>
              <h3>{t('মোঃ মাসুদ রানা', 'Md. Masud Rana')}</h3>
              <p>
                {t(
                  'সহযোগী অধ্যাপক, পদার্থবিজ্ঞান · ফোকাল পয়েন্ট ও সদস্য সচিব',
                  'Associate Professor, Physics · Focal point and member secretary',
                )}
              </p>
            </div>
          </li>
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('তা', 'TK')}
            </span>
            <div>
              <h3>{t('তাহমিনা খাতুন', 'Tahmina Khatun')}</h3>
              <p>{t('সহকারী অধ্যাপক, ইংরেজি · সদস্য', 'Assistant Professor, English · Member')}</p>
            </div>
          </li>
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('বি', 'BS')}
            </span>
            <div>
              <h3>{t('বিপ্লব কুমার সাহা', 'Biplob Kumar Saha')}</h3>
              <p>{t('প্রভাষক, আইসিটি · সদস্য', 'Lecturer, ICT · Member')}</p>
            </div>
          </li>
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('হা', 'HR')}
            </span>
            <div>
              <h3>{t('মোঃ হাবিবুর রহমান', 'Md. Habibur Rahman')}</h3>
              <p>{t('হিসাবরক্ষক · সদস্য', 'Accountant · Member')}</p>
            </div>
          </li>
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('জা', 'ZS')}
            </span>
            <div>
              <h3>{t('জাকিয়া সুলতানা', 'Zakia Sultana')}</h3>
              <p>{t('অভিভাবক প্রতিনিধি · সদস্য', 'Guardian representative · Member')}</p>
            </div>
          </li>
        </ul>
        <div className="box">
          <h3>{t('শুদ্ধাচার ফোকাল পয়েন্ট', 'Integrity focal point')}</h3>
          <dl className="kv">
            <dt>{t('নাম', 'Name')}</dt>
            <dd>{t('মোঃ মাসুদ রানা', 'Md. Masud Rana')}</dd>
            <dt>{t('পদবি', 'Title')}</dt>
            <dd>{t('সহযোগী অধ্যাপক, পদার্থবিজ্ঞান', 'Associate Professor, Physics')}</dd>
            <dt>{t('ফোন', 'Phone')}</dt>
            <dd>
              <a href="tel:+8801700001010">{t('০১৭০০-০০১০১০', '01700-001010')}</a>
            </dd>
            <dt>{t('ইমেইল', 'Email')}</dt>
            <dd>
              <a href="mailto:integrity@shikkhacollege.edu.bd">integrity@shikkhacollege.edu.bd</a>
            </dd>
          </dl>
        </div>
      </section>
      <section aria-labelledby="h-plan">
        <h2 id="h-plan">{t('কর্মপরিকল্পনা ২০২৬-২৭ ও ত্রৈমাসিক অগ্রগতি', 'Action plan 2026-27 and quarterly progress')}</h2>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">{t('কার্যক্রম', 'Activity')}</th>
                <th scope="col">{t('সূচক', 'Indicator')}</th>
                <th className="num" scope="col">
                  {t('লক্ষ্যমাত্রা', 'Target')}
                </th>
                <th scope="col">{t('দায়িত্ব', 'Responsible')}</th>
                <th scope="col">{t('১ম', 'Q1')}</th>
                <th scope="col">{t('২য়', 'Q2')}</th>
                <th scope="col">{t('৩য়', 'Q3')}</th>
                <th scope="col">{t('৪র্থ', 'Q4')}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{t('নৈতিকতা কমিটির সভা', 'Ethics committee meetings')}</td>
                <td>{t('অনুষ্ঠিত সভা', 'Meetings held')}</td>
                <td className="num">{t('৪', '4')}</td>
                <td>{t('সভাপতি', 'Chair')}</td>
                <td>{t('সম্পন্ন', 'Done')}</td>
                <td>{t('সম্পন্ন', 'Done')}</td>
                <td>{t('—', '—')}</td>
                <td>{t('—', '—')}</td>
              </tr>
              <tr>
                <td>{t('সুশাসন প্রতিষ্ঠায় অংশীজনের সভা', 'Stakeholder meetings on good governance')}</td>
                <td>{t('অনুষ্ঠিত সভা', 'Meetings held')}</td>
                <td className="num">{t('২', '2')}</td>
                <td>{t('ফোকাল পয়েন্ট', 'Focal point')}</td>
                <td>{t('—', '—')}</td>
                <td>{t('সম্পন্ন', 'Done')}</td>
                <td>{t('—', '—')}</td>
                <td>{t('—', '—')}</td>
              </tr>
              <tr>
                <td>{t('শিক্ষক-কর্মচারীদের শুদ্ধাচার প্রশিক্ষণ', 'Integrity training for staff')}</td>
                <td>{t('প্রশিক্ষিত জন', 'People trained')}</td>
                <td className="num">{t('৬০', '60')}</td>
                <td>{t('উপাধ্যক্ষ', 'Vice-Principal')}</td>
                <td>{t('চলমান', 'In progress')}</td>
                <td>{t('সম্পন্ন', 'Done')}</td>
                <td>{t('—', '—')}</td>
                <td>{t('—', '—')}</td>
              </tr>
              <tr>
                <td>{t('ক্রয় পরিকল্পনা ওয়েবসাইটে প্রকাশ', 'Publish the procurement plan online')}</td>
                <td>{t('প্রকাশের তারিখ', 'Date published')}</td>
                <td className="num">{t('৩১ জুলাই', '31 July')}</td>
                <td>{t('হিসাবরক্ষক', 'Accountant')}</td>
                <td>{t('সম্পন্ন', 'Done')}</td>
                <td>{t('—', '—')}</td>
                <td>{t('—', '—')}</td>
                <td>{t('—', '—')}</td>
              </tr>
              <tr>
                <td>{t('আয়-ব্যয়ের ত্রৈমাসিক প্রতিবেদন প্রকাশ', 'Publish quarterly income and expense')}</td>
                <td>{t('প্রকাশিত প্রতিবেদন', 'Reports published')}</td>
                <td className="num">{t('৪', '4')}</td>
                <td>{t('হিসাবরক্ষক', 'Accountant')}</td>
                <td>{t('সম্পন্ন', 'Done')}</td>
                <td>{t('চলমান', 'In progress')}</td>
                <td>{t('—', '—')}</td>
                <td>{t('—', '—')}</td>
              </tr>
              <tr>
                <td>{t('সেবা প্রদান প্রতিশ্রুতি হালনাগাদ', 'Update the citizen charter')}</td>
                <td>{t('হালনাগাদের সংখ্যা', 'Updates')}</td>
                <td className="num">{t('৪', '4')}</td>
                <td>{t('ফোকাল পয়েন্ট', 'Focal point')}</td>
                <td>{t('সম্পন্ন', 'Done')}</td>
                <td>{t('সম্পন্ন', 'Done')}</td>
                <td>{t('—', '—')}</td>
                <td>{t('—', '—')}</td>
              </tr>
              <tr>
                <td>{t('অভিযোগ বাক্স খোলা ও নিষ্পত্তি', 'Open the complaint box and act on it')}</td>
                <td>{t('মাসিক খোলা', 'Opened monthly')}</td>
                <td className="num">{t('১২', '12')}</td>
                <td>{t('অনিক', 'GRS focal point')}</td>
                <td>{t('সম্পন্ন', 'Done')}</td>
                <td>{t('সম্পন্ন', 'Done')}</td>
                <td>{t('—', '—')}</td>
                <td>{t('—', '—')}</td>
              </tr>
              <tr>
                <td>{t('শুদ্ধাচার পুরস্কার প্রদান', 'Integrity award')}</td>
                <td>{t('পুরস্কৃত জন', 'Awardees')}</td>
                <td className="num">{t('৩', '3')}</td>
                <td>{t('সভাপতি', 'Chair')}</td>
                <td>{t('—', '—')}</td>
                <td>{t('—', '—')}</td>
                <td>{t('—', '—')}</td>
                <td>{t('—', '—')}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="hint">
          {t(
            '১ম ত্রৈমাসিক: জুলাই–সেপ্টেম্বর; ২য়: অক্টোবর–ডিসেম্বর; ৩য়: জানুয়ারি–মার্চ; ৪র্থ: এপ্রিল–জুন।',
            'Q1: July–September; Q2: October–December; Q3: January–March; Q4: April–June.',
          )}
        </p>
      </section>
      <section aria-labelledby="h-award">
        <h2 id="h-award">{t('শুদ্ধাচার পুরস্কার', 'Integrity award')}</h2>
        <p>
          {t(
            'প্রতি বছর একজন শিক্ষক, একজন কর্মকর্তা ও একজন কর্মচারীকে শুদ্ধাচার পুরস্কার দেওয়া হয়। মানদণ্ড: পেশাগত সততা, সময়ানুবর্তিতা, সেবাগ্রহীতার সন্তুষ্টি, দায়িত্বে নিষ্ঠা ও সহকর্মীদের মতামত। ২০২৫-২৬ সালের পুরস্কারপ্রাপ্তরা:',
            "Each year one teacher, one officer and one support staff member receive the integrity award. Criteria: honesty, punctuality, service users' satisfaction, commitment and peer feedback. Award winners 2025-26:",
          )}
        </p>
        <ul>
          <li>{t('তাহমিনা খাতুন, সহকারী অধ্যাপক, ইংরেজি', 'Tahmina Khatun, Assistant Professor, English')}</li>
          <li>{t('মোঃ আলমগীর কবির, প্রধান সহকারী', 'Md. Alamgir Kabir, Head Assistant')}</li>
          <li>{t('মোঃ আবুল বাশার, অফিস সহায়ক', 'Md. Abul Bashar, Office Assistant')}</li>
        </ul>
      </section>
      <section aria-labelledby="h-doc">
        <h2 id="h-doc">{t('দলিল', 'Documents')}</h2>
        <ul className="files card">
          <li>
            <div>
              <a href={asset("/files/docs/integrity-action-plan-2026-27.pdf")}>
                {t('শুদ্ধাচার কর্মপরিকল্পনা ২০২৬-২৭', 'Integrity action plan 2026-27')}
              </a>
              <div className="meta">{t('পিডিএফ · নমুনা · ইংরেজি', 'PDF · sample · English')}</div>
            </div>
            <a download href={asset("/files/docs/integrity-action-plan-2026-27.pdf")} className="btn btn-outline">
              {t('ডাউনলোড', 'Download')}
            </a>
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
