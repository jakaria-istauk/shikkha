import { Link } from 'react-router';
import { T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';

export default function StaffPage() {
  const { t } = useLang();
  return (
    <Page
      id="staff"
      description="Office staff of Shikkha Model College (prototype, invented names)"
      lead={
        <p className="lead">
          {t(
            'কলেজ অফিসের কর্মকর্তা-কর্মচারী ও তাঁদের দায়িত্ব। অফিস খোলা থাকে শনি–বৃহস্পতি, সকাল ৯টা – বিকাল ৪টা।',
            'College office staff and their duties. The office is open Saturday to Thursday, 9:00 am to 4:00 pm.',
          )}
        </p>
      }
    >
      <section aria-label={t('প্রশাসন', 'Administration')}>
        <h2 className="tsec-h">{t('প্রশাসন', 'Administration')}</h2>
        <ul className="people">
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('মক', 'AK')}
            </span>
            <div>
              <h3>{t('মোঃ আলমগীর কবির', 'Md. Alamgir Kabir')}</h3>
              <p>{t('প্রধান সহকারী', 'Head Assistant')}</p>
              <p>{t('অধ্যক্ষের দপ্তর, নথি ও চিঠিপত্র', 'Principal’s office, files and letters')}</p>
            </div>
          </li>
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('রআ', 'RA')}
            </span>
            <div>
              <h3>{t('রুমানা আক্তার', 'Rumana Akter')}</h3>
              <p>{t('অফিস সহকারী কাম কম্পিউটার অপারেটর', 'Office Assistant-cum-Computer Operator')}</p>
              <p>{t('ভর্তি, রেজিস্ট্রেশন ও প্রত্যয়নপত্র', 'Admission, registration and certificates')}</p>
            </div>
          </li>
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('আমা', 'AM')}
            </span>
            <div>
              <h3>{t('আব্দুল মালেক', 'Abdul Malek')}</h3>
              <p>{t('অফিস সহায়ক', 'Office Support Staff')}</p>
              <p>{t('ডাক ও নথি আদান-প্রদান', 'Post and file movement')}</p>
            </div>
          </li>
        </ul>
      </section>
      <section aria-label={t('হিসাব শাখা', 'Accounts')}>
        <h2 className="tsec-h">{t('হিসাব শাখা', 'Accounts')}</h2>
        <ul className="people">
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('হর', 'HR')}
            </span>
            <div>
              <h3>{t('মোঃ হাবিবুর রহমান', 'Md. Habibur Rahman')}</h3>
              <p>{t('হিসাবরক্ষক', 'Accountant')}</p>
              <p>{t('ফি আদায়, ভাউচার ও ক্যাশ বুক', 'Fee collection, vouchers and cash book')}</p>
            </div>
          </li>
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('শহো', 'SH')}
            </span>
            <div>
              <h3>{t('মোঃ শাহাদাত হোসেন', 'Md. Shahadat Hossain')}</h3>
              <p>{t('ক্যাশিয়ার', 'Cashier')}</p>
              <p>{t('নগদ গ্রহণ ও ব্যাংকে জমা', 'Cash receipts and bank deposits')}</p>
            </div>
          </li>
        </ul>
      </section>
      <section aria-label={t('পরীক্ষা শাখা', 'Examinations')}>
        <h2 className="tsec-h">{t('পরীক্ষা শাখা', 'Examinations')}</h2>
        <ul className="people">
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('রুআ', 'RA')}
            </span>
            <div>
              <h3>{t('মোঃ রুহুল আমিন', 'Md. Ruhul Amin')}</h3>
              <p>{t('সহকারী, পরীক্ষা শাখা', 'Assistant, Examinations')}</p>
              <p>{t('প্রবেশপত্র, ফলাফল ও ফরম পূরণ', 'Admit cards, results and form fill-up')}</p>
            </div>
          </li>
        </ul>
      </section>
      <section aria-label={t('গ্রন্থাগার ও গবেষণাগার', 'Library & laboratories')}>
        <h2 className="tsec-h">{t('গ্রন্থাগার ও গবেষণাগার', 'Library & laboratories')}</h2>
        <ul className="people">
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('জউ', 'JU')}
            </span>
            <div>
              <h3>{t('মোঃ জসিম উদ্দিন', 'Md. Jasim Uddin')}</h3>
              <p>{t('গ্রন্থাগারিক', 'Librarian')}</p>
              <p>{t('কেন্দ্রীয় গ্রন্থাগার (১৪,০০০+ বই)', 'Central library (14,000+ books)')}</p>
            </div>
          </li>
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('সপা', 'SK')}
            </span>
            <div>
              <h3>{t('সঞ্জিত কুমার পাল', 'Sanjit Kumar Paul')}</h3>
              <p>{t('ল্যাব সহকারী', 'Lab Assistant')}</p>
              <p>{t('পদার্থবিজ্ঞান ও রসায়ন গবেষণাগার', 'Physics and chemistry labs')}</p>
            </div>
          </li>
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('আবা', 'AB')}
            </span>
            <div>
              <h3>{t('মোঃ আবুল বাশার', 'Md. Abul Bashar')}</h3>
              <p>{t('ল্যাব সহকারী', 'Lab Assistant')}</p>
              <p>{t('জীববিজ্ঞান গবেষণাগার', 'Biology lab')}</p>
            </div>
          </li>
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('তই', 'TI')}
            </span>
            <div>
              <h3>{t('তানজিলা ইসলাম', 'Tanzila Islam')}</h3>
              <p>{t('আইসিটি ল্যাব টেকনিশিয়ান', 'ICT Lab Technician')}</p>
              <p>{t('আইসিটি ল্যাব ও ওয়েবসাইট হালনাগাদ', 'ICT lab and website updates')}</p>
            </div>
          </li>
        </ul>
      </section>
      <section aria-label={t('সহায়ক সেবা', 'Support services')}>
        <h2 className="tsec-h">{t('সহায়ক সেবা', 'Support services')}</h2>
        <ul className="people">
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('সমি', 'SM')}
            </span>
            <div>
              <h3>{t('মোঃ সেলিম মিয়া', 'Md. Selim Mia')}</h3>
              <p>{t('নিরাপত্তা প্রহরী', 'Security Guard')}</p>
              <p>{t('প্রধান ফটক ও ক্যাম্পাস নিরাপত্তা', 'Main gate and campus security')}</p>
            </div>
          </li>
          <li className="card person">
            <span className="ini" aria-hidden="true">
              {t('রখা', 'RK')}
            </span>
            <div>
              <h3>{t('রহিমা খাতুন', 'Rahima Khatun')}</h3>
              <p>{t('পরিচ্ছন্নতা কর্মী', 'Cleaner')}</p>
              <p>{t('শ্রেণিকক্ষ ও ছাত্রী কমনরুম', 'Classrooms and girls’ common room')}</p>
            </div>
          </li>
        </ul>
      </section>
      <div className="box">
        <div className="prose">
          <h2>{t('কোন কাজে কোথায় যাবেন', 'Where to go for what')}</h2>
        </div>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">{t('কাজ', 'Service')}</th>
                <th scope="col">{t('শাখা ও কক্ষ', 'Section and room')}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{t('বেতন ও ফি জমা', 'Tuition and fee payment')}</td>
                <td>{t('হিসাব শাখা, কক্ষ ১০৩', 'Accounts, room 103')}</td>
              </tr>
              <tr>
                <td>{t('প্রত্যয়নপত্র ও প্রশংসাপত্র', 'Certificates and testimonials')}</td>
                <td>{t('প্রশাসন, কক্ষ ১০১', 'Administration, room 101')}</td>
              </tr>
              <tr>
                <td>{t('প্রবেশপত্র ও ফলাফল', 'Admit cards and results')}</td>
                <td>{t('পরীক্ষা শাখা, কক্ষ ১০৪', 'Examinations, room 104')}</td>
              </tr>
              <tr>
                <td>{t('লাইব্রেরি কার্ড', 'Library card')}</td>
                <td>{t('কেন্দ্রীয় গ্রন্থাগার, ২য় তলা', 'Central library, 2nd floor')}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ margin: '0' }}>
          <T
            en={
              <>
                {'Office phone: '}
                <a href="tel:+8801700000111">01700-000111</a>
                {' · For service standards and time limits see the '}
                <Link to="/citizen-charter">Citizen charter</Link>.
              </>
            }
          >
            {'অফিস ফোন: '}
            <a href="tel:+8801700000111">০১৭০০-০০০১১১</a>
            {' · সেবার মান ও সময়সীমা জানতে '}
            <Link to="/citizen-charter">সেবা প্রদান প্রতিশ্রুতি</Link>
            {' দেখুন।'}
          </T>
        </p>
      </div>
    </Page>
  );
}
