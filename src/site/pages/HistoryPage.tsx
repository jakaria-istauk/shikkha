import { Link } from 'react-router';
import { T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';

export default function HistoryPage() {
  const { t } = useLang();
  return (
    <Page
      id="history"
      description="১৯৯৫ সালে প্রতিষ্ঠিত শিক্ষা মডেল কলেজের ইতিহাস (প্রোটোটাইপ)"
      lead={
        <p className="lead">
          {t(
            '১৯৯৫ সালে ভাড়া করা ভবনে ১৮০ জন শিক্ষার্থী নিয়ে যাত্রা শুরু, আজ ২,৫০০-এর বেশি শিক্ষার্থীর কলেজ।',
            'From a rented building with 180 students in 1995 to a college of more than 2,500 students today.',
          )}
        </p>
      }
    >
      <div className="prose">
        <h2>{t('যেভাবে শুরু', 'How it began')}</h2>
        <p>
          {t(
            'নব্বইয়ের দশকের শুরুতে পল্লবী ও মিরপুরের আশপাশের সেকশনগুলোতে জনবসতি দ্রুত বাড়ছিল, কিন্তু এসএসসি পাস করা শিক্ষার্থীদের উচ্চ মাধ্যমিক শিক্ষার জন্য দূরে যেতে হতো। ১৯৯৪ সালে স্থানীয় শিক্ষানুরাগী, অভিভাবক ও সমাজকর্মীরা মিলে এলাকায় একটি কলেজ প্রতিষ্ঠার জন্য কমিটি গঠন করেন। স্থানীয়দের দান করা জমি ও এলাকাবাসীর আর্থিক সহায়তায় ১৯৯৫ সালের ১ জুলাই শিক্ষা মডেল কলেজের যাত্রা শুরু হয়।',
            'In the early 1990s, Pallabi and the surrounding sections of Mirpur were growing fast, but students who passed SSC had to travel far for higher secondary education. In 1994 a group of local educationists, guardians and social workers formed a committee to set up a college in the area. With land donated by local residents and contributions from the community, Shikkha Model College opened on 1 July 1995.',
          )}
        </p>
        <p>
          {t(
            'রোড ৩-এর একটি ভাড়া করা দোতলা ভবনে মানবিক ও ব্যবসায় শিক্ষা শাখায় ১৮০ জন শিক্ষার্থী ও ১১ জন শিক্ষক নিয়ে ক্লাস শুরু হয়। ঢাকা মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ড ১৯৯৫ সালে পাঠদানের অনুমতি এবং ১৯৯৭ সালে একাডেমিক স্বীকৃতি প্রদান করে।',
            'Classes began in a rented two-storey building on Road 3 with 180 students in the Humanities and Business Studies groups and 11 teachers. The Board of Intermediate and Secondary Education, Dhaka granted permission to teach in 1995 and academic recognition in 1997.',
          )}
        </p>
        <h2>{t('বিকাশ', 'Growth')}</h2>
        <p>
          {t(
            '২০০০ সালে কলেজ সেকশন ১২-এর রোড ৭-এ নিজস্ব ক্যাম্পাসে স্থানান্তরিত হয়। একই বছর বিজ্ঞান শাখা চালু হয় এবং ২০০৪ সালে জাতীয় বিশ্ববিদ্যালয়ের অধীনে ডিগ্রি (পাস) কোর্স শুরু হয়। ২০০৫ সালে কলেজ সরকারের এমপিওভুক্ত হয়। ২০১১ সালে বাংলা ও হিসাববিজ্ঞানে এবং ২০১৬ সালে ব্যবস্থাপনা ও রাষ্ট্রবিজ্ঞানে অনার্স কোর্স চালু হয়।',
            "The college moved to its own campus at Road 7, Section 12 in 2000. The Science group opened the same year, and degree (pass) courses under the National University followed in 2004. The college entered the government's Monthly Pay Order (MPO) scheme in 2005. Honours courses in Bangla and Accounting started in 2011, and in Management and Political Science in 2016.",
          )}
        </p>
        <p>
          {t(
            'বর্তমানে কলেজে ১২টি বিভাগ, ৮০ জনের বেশি শিক্ষক ও ২,৫০০-এর বেশি শিক্ষার্থী রয়েছে; রয়েছে চারতলা একাডেমিক ভবন, গবেষণাগারসহ বিজ্ঞান ভবন, কেন্দ্রীয় গ্রন্থাগার এবং মাল্টিমিডিয়া সুবিধাসহ আইসিটি ল্যাব।',
            'Today the college has 12 departments, more than 80 teachers and over 2,500 students, a four-storey academic building, a science building with laboratories, a central library and a multimedia-equipped ICT lab.',
          )}
        </p>
        <h2>{t('উল্লেখযোগ্য ঘটনা', 'Milestones')}</h2>
        <ol className="timeline">
          <li>
            <b>{t('১৯৯৪', '1994')}</b>
            <span>
              {t(
                'স্থানীয় শিক্ষানুরাগী ও অভিভাবকদের নিয়ে প্রতিষ্ঠা কমিটি গঠন',
                'Founding committee formed by local educationists and guardians',
              )}
            </span>
          </li>
          <li>
            <b>{t('১ জুলাই ১৯৯৫', '1 July 1995')}</b>
            <span>
              {t(
                '১৮০ জন শিক্ষার্থী নিয়ে কলেজের যাত্রা শুরু (মানবিক, ব্যবসায় শিক্ষা)',
                'College opens with 180 students (Humanities, Business Studies)',
              )}
            </span>
          </li>
          <li>
            <b>{t('১৯৯৭', '1997')}</b>
            <span>
              {t(
                'ঢাকা শিক্ষা বোর্ডের একাডেমিক স্বীকৃতি; প্রথম ব্যাচের এইচএসসি পরীক্ষায় অংশগ্রহণ',
                'Academic recognition from the Dhaka Education Board; first HSC batch sits the exam',
              )}
            </span>
          </li>
          <li>
            <b>{t('২০০০', '2000')}</b>
            <span>
              {t(
                'রোড ৭, সেকশন ১২-এ নিজস্ব ক্যাম্পাসে স্থানান্তর; বিজ্ঞান শাখা চালু',
                'Move to own campus at Road 7, Section 12; Science group opens',
              )}
            </span>
          </li>
          <li>
            <b>{t('২০০৪', '2004')}</b>
            <span>
              {t(
                'জাতীয় বিশ্ববিদ্যালয়ের অধীনে ডিগ্রি (পাস) কোর্স চালু',
                'Degree (pass) courses under the National University',
              )}
            </span>
          </li>
          <li>
            <b>{t('২০০৫', '2005')}</b>
            <span>{t('কলেজ এমপিওভুক্ত', 'College included in the MPO scheme')}</span>
          </li>
          <li>
            <b>{t('২০১১', '2011')}</b>
            <span>
              {t(
                'বাংলা ও হিসাববিজ্ঞানে অনার্স চালু; চারতলা একাডেমিক ভবন নির্মাণ সম্পন্ন',
                'Honours in Bangla and Accounting; four-storey academic building completed',
              )}
            </span>
          </li>
          <li>
            <b>{t('২০১৬', '2016')}</b>
            <span>{t('ব্যবস্থাপনা ও রাষ্ট্রবিজ্ঞানে অনার্স চালু', 'Honours in Management and Political Science')}</span>
          </li>
          <li>
            <b>{t('২০২০', '2020')}</b>
            <span>
              {t(
                'রজতজয়ন্তী উদযাপন; প্রতিটি শাখায় মাল্টিমিডিয়া ক্লাসরুম',
                'Silver jubilee; multimedia classrooms in every section',
              )}
            </span>
          </li>
          <li>
            <b>{t('অক্টোবর ২০২৬', 'October 2026')}</b>
            <span>
              {t(
                'মাউশি উন্নয়ন অনুদানে আইসিটি ল্যাবে ১০টি নতুন ডেস্কটপ কম্পিউটার সংযোজন',
                'ICT lab upgraded with 10 new desktop computers under a DSHE development grant',
              )}
            </span>
          </li>
        </ol>
        <h2>{t('রূপকল্প ও অভিলক্ষ্য', 'Vision and mission')}</h2>
        <div className="grid-2">
          <div className="box">
            <h3>{t('রূপকল্প', 'Vision')}</h3>
            <p style={{ margin: '0' }}>
              {t(
                'মানসম্মত শিক্ষার মাধ্যমে দক্ষ, নৈতিক ও দেশপ্রেমিক নাগরিক গঠন।',
                'Skilled, ethical and patriotic citizens through quality education.',
              )}
            </p>
          </div>
          <div className="box">
            <h3>{t('অভিলক্ষ্য', 'Mission')}</h3>
            <p style={{ margin: '0' }}>
              {t(
                'প্রত্যেক শিক্ষার্থীর জন্য নিয়মিত পাঠদান, ব্যবহারিক শিক্ষা, সহশিক্ষা কার্যক্রম ও নিরাপদ ক্যাম্পাস নিশ্চিত করা এবং স্বচ্ছতা ও সময়মতো সেবা প্রদান।',
                'Make sure every student gets regular classes, practical learning, co-curricular activities and a safe campus, with services delivered transparently and on time.',
              )}
            </p>
          </div>
        </div>
        <p>
          <T
            en={
              <>
                {'See also: '}
                <Link to="/former-principals">former principals</Link>
                {', '}
                <Link to="/infrastructure">infrastructure</Link>.
              </>
            }
          >
            {'আরও দেখুন: '}
            <Link to="/former-principals">সাবেক অধ্যক্ষগণ</Link>
            {', '}
            <Link to="/infrastructure">অবকাঠামো</Link>।
          </T>
        </p>
      </div>
    </Page>
  );
}
