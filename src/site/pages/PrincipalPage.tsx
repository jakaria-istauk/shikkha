import { Link } from 'react-router';
import { useLang } from '../../i18n/lang';
import { Page } from '../components/Page';

export default function PrincipalPage() {
  const { t } = useLang();
  return (
    <Page
      id="principal"
      description="শিক্ষা মডেল কলেজের অধ্যক্ষ প্রফেসর মোঃ আব্দুল করিমের বাণী (প্রোটোটাইপ)"
      lead={
        <p className="lead">
          {t(
            'শিক্ষা মডেল কলেজের অধ্যক্ষের পক্ষ থেকে শিক্ষার্থী, অভিভাবক ও শুভানুধ্যায়ীদের প্রতি বাণী।',
            'A message to students, guardians and well-wishers from the Principal of Shikkha Model College.',
          )}
        </p>
      }
    >
      <div className="box msg">
        <div className="portrait">
          <svg
            viewBox="0 0 150 200"
            role="img"
            aria-label={t('অধ্যক্ষের প্রতিকৃতি (চিত্রণ)', 'Principal portrait (illustration)')}
          >
            <rect width="150" height="200" fill="#dcebe5" />
            <circle cx="75" cy="78" r="34" fill="#6b8f80" />
            <path d="M15 200c0-42 27-68 60-68s60 26 60 68z" fill="#006a4e" />
            <path d="M62 132l13 26 13-26z" fill="#fff" />
          </svg>
        </div>
        <div className="prose">
          <h2>{t('অধ্যক্ষের বাণী', 'Message from the Principal')}</h2>
          <p>{t('প্রিয় শিক্ষার্থী, সম্মানিত অভিভাবক ও শুভানুধ্যায়ীবৃন্দ,', 'Dear students, guardians and well-wishers,')}</p>
          <p>
            {t(
              '১৯৯৫ সালে প্রতিষ্ঠার পর থেকে শিক্ষা মডেল কলেজ কয়েকশ শিক্ষার্থীর একটি ছোট উচ্চ মাধ্যমিক প্রতিষ্ঠান থেকে আজ ২,৫০০-এর বেশি শিক্ষার্থীর একটি কলেজে পরিণত হয়েছে। শিক্ষকদের নিষ্ঠা, অভিভাবকদের আস্থা এবং পল্লবী ও মিরপুরের মানুষের সহযোগিতাতেই এই পথচলা সম্ভব হয়েছে।',
              'Since its founding in 1995, Shikkha Model College has grown from a small higher secondary institution with a few hundred students into a college of more than 2,500 learners. This journey was possible because of the dedication of our teachers, the trust of guardians and the support of the people of Pallabi and Mirpur.',
            )}
          </p>
          <p>
            {t(
              'পাবলিক পরীক্ষায় ভালো ফলাফলই আমাদের একমাত্র লক্ষ্য নয়। আমরা চাই আমাদের শিক্ষার্থীরা দক্ষ, নৈতিক ও দেশপ্রেমিক নাগরিক হিসেবে গড়ে উঠুক — যারা অন্যকে সম্মান করবে, নিজে চিন্তা করতে শিখবে এবং সমাজে অবদান রাখবে। নিয়মিত ক্লাস, মাল্টিমিডিয়া পাঠদান, ব্যবহারিক ক্লাস, বিতর্ক, খেলাধুলা ও সাংস্কৃতিক কার্যক্রম — সবই সেই শিক্ষার অংশ।',
              'Our aim is not only good results in public examinations. We want our students to grow into skilled, ethical and patriotic citizens who respect others, think for themselves and contribute to society. Regular classes, multimedia lessons, laboratory work, debate, sports and cultural activities are all part of that education.',
            )}
          </p>
          <p>
            {t(
              'আমরা একটি নিরাপদ, পরিচ্ছন্ন ও মাদকমুক্ত ক্যাম্পাস নিশ্চিত করতে প্রতিশ্রুতিবদ্ধ, যেখানে কোনো ধরনের র‍্যাগিং বা হয়রানির স্থান নেই। যেকোনো শিক্ষার্থী, অভিভাবক বা নাগরিক সরাসরি, অভিযোগ প্রতিকার কর্মকর্তার মাধ্যমে কিংবা grs.gov.bd-এ অনলাইনে অভিযোগ জানাতে পারেন; আমরা সেবা প্রদান প্রতিশ্রুতিতে নির্ধারিত সময়ের মধ্যে ব্যবস্থা নেব।',
              'We are committed to a safe, clean and drug-free campus, free from ragging and harassment of any kind. Any student, guardian or citizen can raise a concern with us directly, through our grievance redress focal point or online at grs.gov.bd, and we will respond within the time set in our citizen charter.',
            )}
          </p>
          <p>
            {t(
              'এই ওয়েবসাইটে নোটিশ, ফলাফল, একাডেমিক ক্যালেন্ডার ও প্রতিষ্ঠানের জনগুরুত্বপূর্ণ তথ্য বাংলা ও ইংরেজিতে এক জায়গায় পাওয়া যাবে। অভিভাবকদের শ্রেণিশিক্ষকের সঙ্গে নিয়মিত যোগাযোগ রাখার এবং শিক্ষার্থীদের গ্রন্থাগার, গবেষণাগার ও ক্লাবগুলোর পূর্ণ সুযোগ নেওয়ার আহ্বান জানাই।',
              'This website brings notices, results, the academic calendar and our public information to one place, in Bangla and English. I invite guardians to stay in touch with class teachers, and students to make full use of the library, laboratories and clubs.',
            )}
          </p>
          <p>
            {t('সকল শিক্ষার্থীর সাফল্য ও উজ্জ্বল ভবিষ্যৎ কামনা করছি।', 'I wish every student success and a bright future.')}
          </p>
          <p className="sig">
            <span>{t('প্রফেসর মোঃ আব্দুল করিম', 'Prof. Md. Abdul Karim')}</span>
            <br />
            <span style={{ color: 'var(--muted)', fontWeight: '400' }}>
              {t('অধ্যক্ষ, শিক্ষা মডেল কলেজ', 'Principal, Shikkha Model College')}
            </span>
          </p>
        </div>
      </div>
      <div className="box prose">
        <h2>{t('অধ্যক্ষ পরিচিতি', 'About the Principal')}</h2>
        <dl className="kv">
          <dt>{t('নাম', 'Name')}</dt>
          <dd>{t('প্রফেসর মোঃ আব্দুল করিম', 'Prof. Md. Abdul Karim')}</dd>
          <dt>{t('অধ্যক্ষ হিসেবে যোগদান', 'Joined as Principal')}</dt>
          <dd>{t('১ মার্চ ২০১৯', '1 March 2019')}</dd>
          <dt>{t('বিষয়', 'Subject')}</dt>
          <dd>{t('পদার্থবিজ্ঞান', 'Physics')}</dd>
          <dt>{t('শিক্ষাগত যোগ্যতা', 'Education')}</dt>
          <dd>
            {t(
              'বিএসসি (সম্মান) ও এমএসসি, পদার্থবিজ্ঞান, ঢাকা বিশ্ববিদ্যালয়',
              'BSc (Hons) and MSc in Physics, University of Dhaka',
            )}
          </dd>
          <dt>{t('অভিজ্ঞতা', 'Experience')}</dt>
          <dd>
            {t(
              '৩০ বছরের বেশি শিক্ষকতা; এর আগে এই কলেজের উপাধ্যক্ষ (২০১৪–২০১৯)',
              'Over 30 years of teaching; previously Vice-Principal of the college (2014–2019)',
            )}
          </dd>
          <dt>{t('ইমেইল', 'Email')}</dt>
          <dd className="ph">principal@shikkhacollege.edu.bd</dd>
          <dt>{t('ফোন', 'Phone')}</dt>
          <dd className="ph">{t('০১৭০০-০০০১০০', '01700-000100')}</dd>
        </dl>
        <p style={{ marginTop: '14px' }}>
          <Link to="/former-principals">{t('সাবেক অধ্যক্ষগণ →', 'Former principals →')}</Link>
          {' · '}
          <Link to="/governing-body">{t('গভর্নিং বডি →', 'Governing body →')}</Link>
        </p>
      </div>
    </Page>
  );
}
