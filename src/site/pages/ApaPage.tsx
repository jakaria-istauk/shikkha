import { useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { asset } from '../../shared/base';

export default function ApaPage() {
  const { t } = useLang();
  return (
    <Page
      id="apa"
      description="শিক্ষা মডেল কলেজের বার্ষিক কর্মসম্পাদন চুক্তি ২০২৬-২৭ — প্রোটোটাইপ"
      lead={
        <p className="lead">
          {t(
            '২০২৬-২৭ অর্থবছরের কৌশলগত উদ্দেশ্য, সূচক, লক্ষ্যমাত্রা ও অগ্রগতি।',
            'Strategic objectives, indicators, targets and progress for 2026-27.',
          )}
        </p>
      }
    >
      <div className="callout">
        <p>
          {t(
            'বার্ষিক কর্মসম্পাদন চুক্তি (এপিএ) ২০২৬-২৭ শিক্ষা মডেল কলেজের অধ্যক্ষ ও আঞ্চলিক পরিচালক, মাধ্যমিক ও উচ্চ শিক্ষা, ঢাকা অঞ্চলের মধ্যে স্বাক্ষরিত। মোট মান ১০০: কৌশলগত উদ্দেশ্য ৭০, সুশাসন ও সংস্কারমূলক কার্যক্রম ৩০।',
            'The Annual Performance Agreement (APA) 2026-27 is signed between the Principal of Shikkha Model College and the Regional Director, Secondary and Higher Education, Dhaka region. Total weight 100: strategic objectives 70, governance and reform 30.',
          )}
        </p>
      </div>
      <section aria-labelledby="h-sum">
        <h2 id="h-sum">{t('এক নজরে', 'At a glance')}</h2>
        <div className="grid-3">
          <div className="box">
            <p style={{ margin: '0', fontSize: '1.8rem', fontWeight: '700', color: 'var(--green)' }}>{t('১২', '12')}</p>
            <p>{t('কর্মসম্পাদন সূচক', 'Performance indicators')}</p>
          </div>
          <div className="box">
            <p style={{ margin: '0', fontSize: '1.8rem', fontWeight: '700', color: 'var(--green)' }}>
              {t('৫২%', '52%')}
            </p>
            <p>{t('প্রথম অর্ধবার্ষিকের লক্ষ্য অর্জন (জুলাই–ডিসেম্বর)', 'First-half targets met (Jul–Dec)')}</p>
          </div>
          <div className="box">
            <p style={{ margin: '0', fontSize: '1.8rem', fontWeight: '700', color: 'var(--green)' }}>
              {t('১৫ জুলাই ২০২৬', '15 Jul 2026')}
            </p>
            <p>{t('চুক্তি স্বাক্ষরের তারিখ', 'Date signed')}</p>
          </div>
        </div>
      </section>
      <section aria-labelledby="h-tbl">
        <h2 id="h-tbl">{t('কৌশলগত উদ্দেশ্য, কার্যক্রম ও লক্ষ্যমাত্রা', 'Strategic objectives, activities and targets')}</h2>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">{t('কৌশলগত উদ্দেশ্য (মান)', 'Strategic objective (weight)')}</th>
                <th scope="col">{t('কার্যক্রম', 'Activity')}</th>
                <th scope="col">{t('কর্মসম্পাদন সূচক', 'Indicator')}</th>
                <th scope="col">{t('একক', 'Unit')}</th>
                <th className="num" scope="col">
                  {t('মান', 'Weight')}
                </th>
                <th className="num" scope="col">
                  {t('অসাধারণ', 'Excellent')}
                </th>
                <th className="num" scope="col">
                  {t('অতি উত্তম', 'Very good')}
                </th>
                <th className="num" scope="col">
                  {t('উত্তম', 'Good')}
                </th>
                <th className="num" scope="col">
                  {t('চলতি মান', 'Fair')}
                </th>
                <th className="num" scope="col">
                  {t('চলতি মানের নিম্নে', 'Poor')}
                </th>
                <th className="num" scope="col">
                  {t('অগ্রগতি (ডিসেম্বর)', 'Progress (Dec)')}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{t('শিক্ষার মান উন্নয়ন (২৫)', 'Better teaching (25)')}</td>
                <td>{t('মাল্টিমিডিয়া ক্লাস', 'Multimedia classes')}</td>
                <td>{t('পরিচালিত ক্লাস', 'Classes held')}</td>
                <td>{t('সংখ্যা', 'Number')}</td>
                <td className="num">{t('৮', '8')}</td>
                <td className="num">{t('১,২০০', '1,200')}</td>
                <td className="num">{t('১,০৮০', '1,080')}</td>
                <td className="num">{t('৯৬০', '960')}</td>
                <td className="num">{t('৮৪০', '840')}</td>
                <td className="num">{t('৭২০', '720')}</td>
                <td className="num">{t('৬১২', '612')}</td>
              </tr>
              <tr>
                <td>{t('', '')}</td>
                <td>{t('শিক্ষক প্রশিক্ষণ', 'Teacher training')}</td>
                <td>{t('প্রশিক্ষিত শিক্ষক', 'Teachers trained')}</td>
                <td>{t('%', '%')}</td>
                <td className="num">{t('৬', '6')}</td>
                <td className="num">{t('১০০', '100')}</td>
                <td className="num">{t('৯০', '90')}</td>
                <td className="num">{t('৮০', '80')}</td>
                <td className="num">{t('৭০', '70')}</td>
                <td className="num">{t('৬০', '60')}</td>
                <td className="num">{t('৪৫', '45')}</td>
              </tr>
              <tr>
                <td>{t('', '')}</td>
                <td>{t('নিয়মিত মূল্যায়ন', 'Regular assessment')}</td>
                <td>{t('অনুষ্ঠিত শ্রেণি পরীক্ষা', 'Class tests held')}</td>
                <td>{t('সংখ্যা', 'Number')}</td>
                <td className="num">{t('৬', '6')}</td>
                <td className="num">{t('২৪', '24')}</td>
                <td className="num">{t('২২', '22')}</td>
                <td className="num">{t('২০', '20')}</td>
                <td className="num">{t('১৮', '18')}</td>
                <td className="num">{t('১৬', '16')}</td>
                <td className="num">{t('১১', '11')}</td>
              </tr>
              <tr>
                <td>{t('', '')}</td>
                <td>{t('এইচএসসি পাসের হার', 'HSC pass rate')}</td>
                <td>{t('পাসের হার', 'Pass rate')}</td>
                <td>{t('%', '%')}</td>
                <td className="num">{t('৫', '5')}</td>
                <td className="num">{t('৯৬', '96')}</td>
                <td className="num">{t('৯৪', '94')}</td>
                <td className="num">{t('৯২', '92')}</td>
                <td className="num">{t('৯০', '90')}</td>
                <td className="num">{t('৮৮', '88')}</td>
                <td className="num">{t('ফলাফল মে ২০২৭', 'Result May 2027')}</td>
              </tr>
              <tr>
                <td>{t('শিক্ষার্থী সহায়তা (২০)', 'Student support (20)')}</td>
                <td>{t('ঝরে পড়া রোধ', 'Reduce dropout')}</td>
                <td>{t('ঝরে পড়ার হার', 'Dropout rate')}</td>
                <td>{t('%', '%')}</td>
                <td className="num">{t('৮', '8')}</td>
                <td className="num">{t('২', '2')}</td>
                <td className="num">{t('৩', '3')}</td>
                <td className="num">{t('৪', '4')}</td>
                <td className="num">{t('৫', '5')}</td>
                <td className="num">{t('৬', '6')}</td>
                <td className="num">{t('১.৮', '1.8')}</td>
              </tr>
              <tr>
                <td>{t('', '')}</td>
                <td>{t('কাউন্সেলিং সেশন', 'Counselling sessions')}</td>
                <td>{t('অনুষ্ঠিত সেশন', 'Sessions held')}</td>
                <td>{t('সংখ্যা', 'Number')}</td>
                <td className="num">{t('৬', '6')}</td>
                <td className="num">{t('১২', '12')}</td>
                <td className="num">{t('১০', '10')}</td>
                <td className="num">{t('৮', '8')}</td>
                <td className="num">{t('৬', '6')}</td>
                <td className="num">{t('৪', '4')}</td>
                <td className="num">{t('৫', '5')}</td>
              </tr>
              <tr>
                <td>{t('', '')}</td>
                <td>{t('উপবৃত্তি আবেদন যাচাই', 'Stipend verification')}</td>
                <td>{t('সময়মতো যাচাই', 'Verified on time')}</td>
                <td>{t('%', '%')}</td>
                <td className="num">{t('৬', '6')}</td>
                <td className="num">{t('১০০', '100')}</td>
                <td className="num">{t('৯৫', '95')}</td>
                <td className="num">{t('৯০', '90')}</td>
                <td className="num">{t('৮৫', '85')}</td>
                <td className="num">{t('৮০', '80')}</td>
                <td className="num">{t('১০০', '100')}</td>
              </tr>
              <tr>
                <td>{t('ডিজিটাল সেবা (১৫)', 'Digital services (15)')}</td>
                <td>{t('অনলাইনে ফলাফল ও ফি', 'Online results and fees')}</td>
                <td>{t('অনলাইনে প্রাপ্ত সেবা', 'Services available online')}</td>
                <td>{t('সংখ্যা', 'Number')}</td>
                <td className="num">{t('৮', '8')}</td>
                <td className="num">{t('৬', '6')}</td>
                <td className="num">{t('৫', '5')}</td>
                <td className="num">{t('৪', '4')}</td>
                <td className="num">{t('৩', '3')}</td>
                <td className="num">{t('২', '2')}</td>
                <td className="num">{t('৪', '4')}</td>
              </tr>
              <tr>
                <td>{t('', '')}</td>
                <td>{t('ওয়েবসাইট হালনাগাদ', 'Website updates')}</td>
                <td>{t('মাসিক হালনাগাদ', 'Monthly updates')}</td>
                <td>{t('সংখ্যা', 'Number')}</td>
                <td className="num">{t('৭', '7')}</td>
                <td className="num">{t('১২', '12')}</td>
                <td className="num">{t('১১', '11')}</td>
                <td className="num">{t('১০', '10')}</td>
                <td className="num">{t('৯', '9')}</td>
                <td className="num">{t('৮', '8')}</td>
                <td className="num">{t('৬', '6')}</td>
              </tr>
              <tr>
                <td>{t('প্রাতিষ্ঠানিক সুশাসন (১০)', 'Institutional governance (10)')}</td>
                <td>{t('শুদ্ধাচার কর্মপরিকল্পনা', 'Integrity action plan')}</td>
                <td>{t('বাস্তবায়িত কার্যক্রম', 'Activities done')}</td>
                <td>{t('%', '%')}</td>
                <td className="num">{t('৪', '4')}</td>
                <td className="num">{t('১০০', '100')}</td>
                <td className="num">{t('৯০', '90')}</td>
                <td className="num">{t('৮০', '80')}</td>
                <td className="num">{t('৭০', '70')}</td>
                <td className="num">{t('৬০', '60')}</td>
                <td className="num">{t('৪৮', '48')}</td>
              </tr>
              <tr>
                <td>{t('', '')}</td>
                <td>{t('অভিযোগ নিষ্পত্তি', 'Grievance redress')}</td>
                <td>{t('নিষ্পন্ন অভিযোগ', 'Complaints resolved')}</td>
                <td>{t('%', '%')}</td>
                <td className="num">{t('৩', '3')}</td>
                <td className="num">{t('১০০', '100')}</td>
                <td className="num">{t('৯০', '90')}</td>
                <td className="num">{t('৮০', '80')}</td>
                <td className="num">{t('৭০', '70')}</td>
                <td className="num">{t('৬০', '60')}</td>
                <td className="num">{t('৮৮', '88')}</td>
              </tr>
              <tr>
                <td>{t('', '')}</td>
                <td>{t('তথ্য বাতায়ন হালনাগাদ', 'RTI disclosures')}</td>
                <td>{t('স্বপ্রণোদিত প্রকাশ', 'Proactive disclosures')}</td>
                <td>{t('সংখ্যা', 'Number')}</td>
                <td className="num">{t('৩', '3')}</td>
                <td className="num">{t('৪', '4')}</td>
                <td className="num">{t('৩', '3')}</td>
                <td className="num">{t('২', '2')}</td>
                <td className="num">{t('১', '1')}</td>
                <td className="num">{t('০', '0')}</td>
                <td className="num">{t('২', '2')}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="hint">
          {t(
            'লক্ষ্যমাত্রা পুরো অর্থবছরের (জুলাই ২০২৬–জুন ২০২৭); অগ্রগতি ৯ ডিসেম্বর ২০২৬ পর্যন্ত। ঝরে পড়ার হারে কম মান ভালো।',
            'Targets are for the full year (July 2026 to June 2027); progress to 9 December 2026. For dropout rate, lower is better.',
          )}
        </p>
      </section>
      <section aria-labelledby="h-doc">
        <h2 id="h-doc">{t('দলিল', 'Documents')}</h2>
        <ul className="files card">
          <li>
            <div>
              <a href={asset("/files/docs/apa-2026-27.pdf")}>
                {t('বার্ষিক কর্মসম্পাদন চুক্তি ২০২৬-২৭', 'Annual performance agreement 2026-27')}
              </a>
              <div className="meta">{t('পিডিএফ · নমুনা · ইংরেজি', 'PDF · sample · English')}</div>
            </div>
            <a download href={asset("/files/docs/apa-2026-27.pdf")} className="btn btn-outline">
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
