import { Link } from 'react-router';
import { T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';

export default function GoverningBodyPage() {
  const { t } = useLang();
  return (
    <Page
      id="governing-body"
      description="শিক্ষা মডেল কলেজের গভর্নিং বডির সদস্যদের তালিকা (প্রোটোটাইপ)"
      lead={
        <p className="lead">
          {t(
            'ঢাকা মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ডের গভর্নিং বডি ও ম্যানেজিং কমিটি প্রবিধানমালা অনুযায়ী গভর্নিং বডি কলেজ পরিচালনা করে।',
            'The governing body manages the college under the Board of Intermediate and Secondary Education, Dhaka (Governing Body and Managing Committee) Regulations.',
          )}
        </p>
      }
    >
      <div className="box">
        <dl className="kv">
          <dt>{t('মেয়াদ', 'Term')}</dt>
          <dd>{t('১ ফেব্রুয়ারি ২০২৫ থেকে ৩১ জানুয়ারি ২০২৭ (২ বছর)', '1 February 2025 to 31 January 2027 (2 years)')}</dd>
          <dt>{t('অনুমোদন', 'Approved by')}</dt>
          <dd>{t('মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ড, ঢাকা', 'Board of Intermediate and Secondary Education, Dhaka')}</dd>
          <dt>{t('স্মারক নং', 'Memo no.')}</dt>
          <dd className="ph">
            {t(
              'ঢাশিবো/কলেজ/জিবি/১১৮৬/২০২৫/৩৪২, তারিখ: ২৬ জানুয়ারি ২০২৫',
              'DB/College/GB/1186/2025/342, dated 26 January 2025',
            )}
          </dd>
          <dt>{t('সভা', 'Meetings')}</dt>
          <dd>
            {t(
              'কমপক্ষে প্রতি দুই মাসে একবার; সভার কার্যবিবরণী অধ্যক্ষের কার্যালয়ে সংরক্ষিত',
              "At least once every two months; minutes are kept at the principal's office",
            )}
          </dd>
        </dl>
      </div>
      <h2 className="sr-only">{t('সদস্যবৃন্দ', 'Members')}</h2>
      <div className="tbl-wrap">
        <table className="tbl">
          <caption>{t('গভর্নিং বডির সদস্যবৃন্দ, ২০২৫–২৭', 'Members of the governing body, 2025–27')}</caption>
          <thead>
            <tr>
              <th scope="col">{t('ক্রম', 'No.')}</th>
              <th scope="col">{t('নাম', 'Name')}</th>
              <th scope="col">{t('পদ', 'Position')}</th>
              <th scope="col">{t('ক্যাটাগরি', 'Category')}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{t('১', '1')}</td>
              <td>{t('আলহাজ্ব মোঃ শামসুল আলম', 'Alhaj Md. Shamsul Alam')}</td>
              <td>{t('সভাপতি', 'Chairman')}</td>
              <td>{t('বোর্ড কর্তৃক মনোনীত', 'Nominated by the Board')}</td>
            </tr>
            <tr>
              <td>{t('২', '2')}</td>
              <td>{t('প্রফেসর মোঃ আব্দুল করিম', 'Prof. Md. Abdul Karim')}</td>
              <td>{t('সদস্য-সচিব', 'Member-secretary')}</td>
              <td>{t('অধ্যক্ষ (পদাধিকারবলে)', 'Principal (ex officio)')}</td>
            </tr>
            <tr>
              <td>{t('৩', '3')}</td>
              <td>{t('ড. সেলিনা পারভীন', 'Dr. Selina Parvin')}</td>
              <td>{t('সদস্য', 'Member')}</td>
              <td>
                {t('শিক্ষানুরাগী (জাতীয় বিশ্ববিদ্যালয় কর্তৃক মনোনীত)', 'Educationist (nominated by National University)')}
              </td>
            </tr>
            <tr>
              <td>{t('৪', '4')}</td>
              <td>{t('মোঃ আনোয়ার হোসেন ভূঁইয়া', 'Md. Anwar Hossain Bhuiyan')}</td>
              <td>{t('সদস্য', 'Member')}</td>
              <td>{t('দাতা সদস্য', 'Founder / donor member')}</td>
            </tr>
            <tr>
              <td>{t('৫', '5')}</td>
              <td>{t('মোঃ কামাল উদ্দিন', 'Md. Kamal Uddin')}</td>
              <td>{t('সদস্য', 'Member')}</td>
              <td>{t('অভিভাবক প্রতিনিধি', 'Guardian representative')}</td>
            </tr>
            <tr>
              <td>{t('৬', '6')}</td>
              <td>{t('রোকেয়া বেগম', 'Rokeya Begum')}</td>
              <td>{t('সদস্য', 'Member')}</td>
              <td>{t('অভিভাবক প্রতিনিধি (সংরক্ষিত মহিলা)', 'Guardian representative (reserved for women)')}</td>
            </tr>
            <tr>
              <td>{t('৭', '7')}</td>
              <td>{t('মোঃ জহিরুল ইসলাম', 'Md. Zahirul Islam')}</td>
              <td>{t('সদস্য', 'Member')}</td>
              <td>{t('অভিভাবক প্রতিনিধি', 'Guardian representative')}</td>
            </tr>
            <tr>
              <td>{t('৮', '8')}</td>
              <td>
                {t(
                  'মোহাম্মদ তারিকুল হাসান, সহযোগী অধ্যাপক, পদার্থবিজ্ঞান',
                  'Mohammad Tariqul Hasan, Associate Professor, Physics',
                )}
              </td>
              <td>{t('সদস্য', 'Member')}</td>
              <td>{t('শিক্ষক প্রতিনিধি', 'Teacher representative')}</td>
            </tr>
            <tr>
              <td>{t('৯', '9')}</td>
              <td>{t('ফারহানা ইয়াসমিন, সহকারী অধ্যাপক, ইংরেজি', 'Farhana Yasmin, Assistant Professor, English')}</td>
              <td>{t('সদস্য', 'Member')}</td>
              <td>{t('শিক্ষক প্রতিনিধি (সংরক্ষিত মহিলা)', 'Teacher representative (reserved for women)')}</td>
            </tr>
            <tr>
              <td>{t('১০', '10')}</td>
              <td>{t('আবু সাঈদ মিয়া, প্রভাষক, হিসাববিজ্ঞান', 'Abu Sayeed Mia, Lecturer, Accounting')}</td>
              <td>{t('সদস্য', 'Member')}</td>
              <td>{t('শিক্ষক প্রতিনিধি', 'Teacher representative')}</td>
            </tr>
            <tr>
              <td>{t('১১', '11')}</td>
              <td>{t('মোঃ হাবিবুর রহমান', 'Md. Habibur Rahman')}</td>
              <td>{t('আমন্ত্রিত সদস্য (ভোটাধিকারহীন)', 'Invited member (non-voting)')}</td>
              <td>{t('হিসাবরক্ষক, আর্থিক বিষয়ে', 'Accountant, for finance items')}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="callout">
        <p style={{ margin: '0' }}>
          <T
            en={
              <>
                {
                  "Names are sample data. The governing body's decisions on budget, appointments and fees are published as notices. To request minutes of a meeting, use the "
                }
                <Link to="/rti">right to information</Link>
                {' process.'}
              </>
            }
          >
            {
              'নামগুলো নমুনা তথ্য। বাজেট, নিয়োগ ও ফি সংক্রান্ত গভর্নিং বডির সিদ্ধান্ত নোটিশ আকারে প্রকাশ করা হয়। সভার কার্যবিবরণী পেতে '
            }
            <Link to="/rti">তথ্য অধিকার</Link>
            {' প্রক্রিয়ায় আবেদন করুন।'}
          </T>
        </p>
      </div>
    </Page>
  );
}
