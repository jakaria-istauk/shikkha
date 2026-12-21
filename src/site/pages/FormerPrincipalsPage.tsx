import { useLang } from '../../i18n/lang';
import { Page } from '../components/Page';

export default function FormerPrincipalsPage() {
  const { t } = useLang();
  return (
    <Page
      id="former-principals"
      description="১৯৯৫ থেকে বর্তমান পর্যন্ত শিক্ষা মডেল কলেজের অধ্যক্ষগণ (প্রোটোটাইপ)"
      lead={
        <p className="lead">
          {t(
            '১৯৯৫ সালে প্রতিষ্ঠার পর থেকে যাঁরা কলেজের নেতৃত্ব দিয়েছেন। আমরা তাঁদের অবদান কৃতজ্ঞতার সঙ্গে স্মরণ করি।',
            'Heads of the college since its founding in 1995. We remember their contribution with gratitude.',
          )}
        </p>
      }
    >
      <ul className="people">
        <li className="card person">
          <span className="ini" aria-hidden="true">
            {t('আহ', 'AH')}
          </span>
          <div>
            <h3>{t('মোঃ আবুল হোসেন', 'Md. Abul Hossain')}</h3>
            <p>{t('প্রতিষ্ঠাতা অধ্যক্ষ (ভারপ্রাপ্ত)', 'Founding Principal (acting)')}</p>
            <p>{t('১ জুলাই ১৯৯৫ – ৩০ জুন ১৯৯৯', '1 July 1995 – 30 June 1999')}</p>
          </div>
        </li>
        <li className="card person">
          <span className="ini" aria-hidden="true">
            {t('মআ', 'MA')}
          </span>
          <div>
            <h3>{t('প্রফেসর মফিজুল আলম চৌধুরী', 'Prof. Mofizul Alam Chowdhury')}</h3>
            <p>{t('অধ্যক্ষ · অর্থনীতি', 'Principal · Economics')}</p>
            <p>{t('১ জুলাই ১৯৯৯ – ৩১ ডিসেম্বর ২০০৬', '1 July 1999 – 31 December 2006')}</p>
          </div>
        </li>
        <li className="card person">
          <span className="ini" aria-hidden="true">
            {t('হবে', 'HB')}
          </span>
          <div>
            <h3>{t('প্রফেসর হোসনে আরা বেগম', 'Prof. Hosne Ara Begum')}</h3>
            <p>{t('অধ্যক্ষ · বাংলা', 'Principal · Bangla')}</p>
            <p>{t('১ জানুয়ারি ২০০৭ – ৩১ আগস্ট ২০১২', '1 January 2007 – 31 August 2012')}</p>
          </div>
        </li>
        <li className="card person">
          <span className="ini" aria-hidden="true">
            {t('রআ', 'RA')}
          </span>
          <div>
            <h3>{t('মোঃ রেজাউল আহসান (ভারপ্রাপ্ত)', 'Md. Rezaul Ahsan (acting)')}</h3>
            <p>{t('ভারপ্রাপ্ত অধ্যক্ষ · রসায়ন', 'Acting Principal · Chemistry')}</p>
            <p>{t('১ সেপ্টেম্বর ২০১২ – ১৪ এপ্রিল ২০১৩', '1 September 2012 – 14 April 2013')}</p>
          </div>
        </li>
        <li className="card person">
          <span className="ini" aria-hidden="true">
            {t('শহ', 'SH')}
          </span>
          <div>
            <h3>{t('প্রফেসর ড. শহিদুল হক', 'Prof. Dr. Shahidul Haque')}</h3>
            <p>{t('অধ্যক্ষ · হিসাববিজ্ঞান', 'Principal · Accounting')}</p>
            <p>{t('১৫ এপ্রিল ২০১৩ – ২৮ ফেব্রুয়ারি ২০১৯', '15 April 2013 – 28 February 2019')}</p>
          </div>
        </li>
        <li className="card person">
          <span className="ini" aria-hidden="true">
            {t('আক', 'AK')}
          </span>
          <div>
            <h3>{t('প্রফেসর মোঃ আব্দুল করিম', 'Prof. Md. Abdul Karim')}</h3>
            <p>{t('অধ্যক্ষ · পদার্থবিজ্ঞান', 'Principal · Physics')}</p>
            <p>
              <span>{t('১ মার্চ ২০১৯ – বর্তমান', '1 March 2019 – present')}</span>{' '}
              <span className="badge">{t('বর্তমান', 'Current')}</span>
            </p>
          </div>
        </li>
      </ul>
      <div className="tbl-wrap">
        <table className="tbl">
          <caption>{t('এক নজরে অধ্যক্ষগণ', 'Principals at a glance')}</caption>
          <thead>
            <tr>
              <th scope="col">{t('ক্রম', 'No.')}</th>
              <th scope="col">{t('নাম', 'Name')}</th>
              <th scope="col">{t('থেকে', 'From')}</th>
              <th scope="col">{t('পর্যন্ত', 'To')}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{t('১', '1')}</td>
              <td>{t('মোঃ আবুল হোসেন (ভারপ্রাপ্ত)', 'Md. Abul Hossain (acting)')}</td>
              <td>{t('১৯৯৫', '1995')}</td>
              <td>{t('১৯৯৯', '1999')}</td>
            </tr>
            <tr>
              <td>{t('২', '2')}</td>
              <td>{t('প্রফেসর মফিজুল আলম চৌধুরী', 'Prof. Mofizul Alam Chowdhury')}</td>
              <td>{t('১৯৯৯', '1999')}</td>
              <td>{t('২০০৬', '2006')}</td>
            </tr>
            <tr>
              <td>{t('৩', '3')}</td>
              <td>{t('প্রফেসর হোসনে আরা বেগম', 'Prof. Hosne Ara Begum')}</td>
              <td>{t('২০০৭', '2007')}</td>
              <td>{t('২০১২', '2012')}</td>
            </tr>
            <tr>
              <td>{t('৪', '4')}</td>
              <td>{t('মোঃ রেজাউল আহসান (ভারপ্রাপ্ত)', 'Md. Rezaul Ahsan (acting)')}</td>
              <td>{t('২০১২', '2012')}</td>
              <td>{t('২০১৩', '2013')}</td>
            </tr>
            <tr>
              <td>{t('৫', '5')}</td>
              <td>{t('প্রফেসর ড. শহিদুল হক', 'Prof. Dr. Shahidul Haque')}</td>
              <td>{t('২০১৩', '2013')}</td>
              <td>{t('২০১৯', '2019')}</td>
            </tr>
            <tr>
              <td>{t('৬', '6')}</td>
              <td>{t('প্রফেসর মোঃ আব্দুল করিম', 'Prof. Md. Abdul Karim')}</td>
              <td>{t('২০১৯', '2019')}</td>
              <td>{t('বর্তমান', 'Present')}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="hint" style={{ color: 'var(--muted)', fontSize: '.9rem' }}>
        {t(
          'নামগুলো নমুনা তথ্য। এই প্রোটোটাইপে প্রতিকৃতি দেখানো হয়নি।',
          'Names are sample data. Portraits are not shown in this prototype.',
        )}
      </p>
    </Page>
  );
}
