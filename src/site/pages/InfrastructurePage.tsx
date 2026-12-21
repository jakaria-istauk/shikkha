import { Link } from 'react-router';
import { T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { asset } from '../../shared/base';

export default function InfrastructurePage() {
  const { t } = useLang();
  return (
    <Page
      id="infrastructure"
      description="শিক্ষা মডেল কলেজের ভবন, শ্রেণিকক্ষ, গবেষণাগার, গ্রন্থাগার ও অন্যান্য সুবিধা (প্রোটোটাইপ)"
      lead={
        <p className="lead">
          {t(
            'পল্লবীর সেকশন ১২, রোড ৭-এ ১.৬ একরের ক্যাম্পাস — তিনটি ভবন, গবেষণাগার, কেন্দ্রীয় গ্রন্থাগার ও খেলার মাঠ।',
            'A 1.6-acre campus at Road 7, Section 12, Pallabi with three buildings, laboratories, a central library and a playground.',
          )}
        </p>
      }
    >
      <div className="grid-2" style={{ marginBottom: '20px' }}>
        <figure className="card fac">
          <img
            src={asset("/images/classroom.jpg")}
            alt={t('মাল্টিমিডিয়া শ্রেণিকক্ষে পাঠদান', 'Lesson in a multimedia classroom')}
            loading="lazy"
          />
          <figcaption>
            <h3>{t('মাল্টিমিডিয়া শ্রেণিকক্ষ', 'Multimedia classrooms')}</h3>
            <p>
              {t(
                '৩২টি শ্রেণিকক্ষেই প্রজেক্টর, সাউন্ড সিস্টেম ও ফ্যান রয়েছে; ৬টি বড় কক্ষে ১২০ জন বসতে পারে।',
                'All 32 classrooms have a projector, sound system and fans; 6 large rooms seat 120.',
              )}
            </p>
          </figcaption>
        </figure>
        <figure className="card fac">
          <img src={asset("/images/lab.jpg")} alt={t('রসায়ন গবেষণাগার', 'Chemistry laboratory')} loading="lazy" />
          <figcaption>
            <h3>{t('বিজ্ঞান গবেষণাগার', 'Science laboratories')}</h3>
            <p>
              {t(
                'বিজ্ঞান ভবনে পদার্থ, রসায়ন ও জীববিজ্ঞানের আলাদা গবেষণাগার, প্রতিটিতে ৪০ জনের ব্যবস্থা।',
                'Separate physics, chemistry and biology labs in the science building, each for 40 students.',
              )}
            </p>
          </figcaption>
        </figure>
        <figure className="card fac">
          <img
            src={asset("/images/library.jpg")}
            alt={t('কেন্দ্রীয় গ্রন্থাগারের পাঠকক্ষ', 'Central library reading room')}
            loading="lazy"
          />
          <figcaption>
            <h3>{t('কেন্দ্রীয় গ্রন্থাগার', 'Central library')}</h3>
            <p>
              {t(
                'প্রায় ১৮,০০০ বই ও সাময়িকী, ১০০ আসনের পাঠকক্ষ এবং মুক্তিযুদ্ধ কর্নার।',
                'About 18,000 books and journals, a 100-seat reading room and a Liberation War corner.',
              )}
            </p>
          </figcaption>
        </figure>
        <figure className="card fac">
          <img
            src={asset("/images/campus.jpg")}
            alt={t('কলেজ ক্যাম্পাস ও খেলার মাঠ', 'College campus and playground')}
            loading="lazy"
          />
          <figcaption>
            <h3>{t('ক্যাম্পাস ও খেলার মাঠ', 'Campus and playground')}</h3>
            <p>
              {t(
                'ফুটবল ও ক্রিকেটের মাঠ, শহীদ মিনার এবং সাইকেল রাখার জায়গা।',
                'Playground for football and cricket, a Shaheed Minar and parking for bicycles.',
              )}
            </p>
          </figcaption>
        </figure>
      </div>
      <p style={{ color: 'var(--muted)', fontSize: '.88rem' }}>
        {t(
          'ছবিগুলো উইকিমিডিয়া কমন্সের স্টক ছবি, কলেজের নিজস্ব ছবি নয়।',
          'Photos are stock placeholders from Wikimedia Commons, not of the college.',
        )}
      </p>
      <div className="prose" style={{ maxWidth: 'none' }}>
        <h2>{t('ভবনসমূহ', 'Buildings')}</h2>
      </div>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead>
            <tr>
              <th scope="col">{t('ভবন', 'Building')}</th>
              <th scope="col">{t('তলা', 'Floors')}</th>
              <th scope="col">{t('নির্মাণ', 'Built')}</th>
              <th scope="col">{t('ব্যবহার', 'Used for')}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{t('ভবন-ক (প্রধান একাডেমিক)', 'Building A (main academic)')}</td>
              <td>{t('৪', '4')}</td>
              <td>{t('২০১১', '2011')}</td>
              <td>
                {t(
                  'এইচএসসি শ্রেণিকক্ষ, অধ্যক্ষের কার্যালয়, হিসাব শাখা, শিক্ষক মিলনায়তন',
                  "HSC classrooms, principal's office, accounts office, teachers' room",
                )}
              </td>
            </tr>
            <tr>
              <td>{t('ভবন-খ (বিজ্ঞান)', 'Building B (science)')}</td>
              <td>{t('৩', '3')}</td>
              <td>{t('২০০০', '2000')}</td>
              <td>
                {t(
                  'গবেষণাগার, আইসিটি ল্যাব, ডিগ্রি ও অনার্স শ্রেণিকক্ষ',
                  'Laboratories, ICT lab, degree and honours classrooms',
                )}
              </td>
            </tr>
            <tr>
              <td>{t('ভবন-গ (গ্রন্থাগার ও মিলনায়তন)', 'Building C (library and auditorium)')}</td>
              <td>{t('২', '2')}</td>
              <td>{t('২০১৮', '2018')}</td>
              <td>
                {t(
                  'কেন্দ্রীয় গ্রন্থাগার, ৩৫০ আসনের মিলনায়তন, পরীক্ষা নিয়ন্ত্রণ কক্ষ',
                  'Central library, 350-seat auditorium, exam control room',
                )}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="prose" style={{ maxWidth: 'none' }}>
        <h2>{t('এক নজরে সুবিধাসমূহ', 'Facilities at a glance')}</h2>
      </div>
      <div className="tbl-wrap">
        <table className="tbl">
          <thead>
            <tr>
              <th scope="col">{t('সুবিধা', 'Facility')}</th>
              <th scope="col" className="num">
                {t('সংখ্যা', 'Number')}
              </th>
              <th scope="col">{t('বিবরণ', 'Details')}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{t('শ্রেণিকক্ষ', 'Classrooms')}</td>
              <td className="num">{t('৩২', '32')}</td>
              <td>{t('সবগুলোতে মাল্টিমিডিয়া প্রজেক্টর', 'All with multimedia projector')}</td>
            </tr>
            <tr>
              <td>{t('বিজ্ঞান গবেষণাগার', 'Science laboratories')}</td>
              <td className="num">{t('৩', '3')}</td>
              <td>{t('পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান', 'Physics, chemistry, biology')}</td>
            </tr>
            <tr>
              <td>{t('আইসিটি ল্যাব', 'ICT lab')}</td>
              <td className="num">{t('১', '1')}</td>
              <td>
                {t(
                  'ব্রডব্যান্ড ইন্টারনেটসহ ৪০টি কম্পিউটার; অক্টোবর ২০২৬-এ মাউশির উন্নয়ন অনুদানে ১০টি নতুন ডেস্কটপ সংযোজন',
                  '40 computers with broadband internet; 10 new desktops added in October 2026 with a DSHE development grant',
                )}
              </td>
            </tr>
            <tr>
              <td>{t('গ্রন্থাগার', 'Library')}</td>
              <td className="num">{t('১', '1')}</td>
              <td>
                {t(
                  'প্রায় ১৮,০০০ বই; শনি–বৃহস্পতি, সকাল ৯টা – বিকাল ৪টা খোলা',
                  'About 18,000 books; open Sat–Thu, 9:00 am – 4:00 pm',
                )}
              </td>
            </tr>
            <tr>
              <td>{t('মিলনায়তন', 'Auditorium')}</td>
              <td className="num">{t('১', '1')}</td>
              <td>
                {t('৩৫০ আসন, সেমিনার ও সাংস্কৃতিক অনুষ্ঠানে ব্যবহৃত', '350 seats, used for seminars and cultural programmes')}
              </td>
            </tr>
            <tr>
              <td>{t('কমন রুম', 'Common rooms')}</td>
              <td className="num">{t('২', '2')}</td>
              <td>{t('ছাত্রী ও ছাত্রদের জন্য আলাদা', 'Separate rooms for female and male students')}</td>
            </tr>
            <tr>
              <td>{t('নামাজের কক্ষ', 'Prayer room')}</td>
              <td className="num">{t('২', '2')}</td>
              <td>{t('ছাত্রী ও ছাত্র এবং কর্মীদের জন্য', 'For female and male students and staff')}</td>
            </tr>
            <tr>
              <td>{t('শৌচাগার', 'Washrooms')}</td>
              <td className="num">{t('২৪', '24')}</td>
              <td>
                {t(
                  'ভবন-ক-এর নিচতলায় ২টি প্রতিবন্ধীবান্ধব শৌচাগারসহ',
                  'Including 2 accessible washrooms on the ground floor of Building A',
                )}
              </td>
            </tr>
            <tr>
              <td>{t('চিকিৎসা কর্নার', 'Medical corner')}</td>
              <td className="num">{t('১', '1')}</td>
              <td>{t('প্রাথমিক চিকিৎসা; সপ্তাহে দুই দিন চিকিৎসক আসেন', 'First aid; a doctor visits twice a week')}</td>
            </tr>
            <tr>
              <td>{t('খেলার মাঠ', 'Playground')}</td>
              <td className="num">{t('১', '1')}</td>
              <td>{t('ফুটবল, ক্রিকেট, অ্যাথলেটিক্স', 'Football, cricket, athletics')}</td>
            </tr>
            <tr>
              <td>{t('শহীদ মিনার', 'Shaheed Minar')}</td>
              <td className="num">{t('১', '1')}</td>
              <td>{t('২০০২ সালে নির্মিত', 'Built in 2002')}</td>
            </tr>
            <tr>
              <td>{t('সিসিটিভি ক্যামেরা', 'CCTV cameras')}</td>
              <td className="num">{t('৩৬', '36')}</td>
              <td>{t('প্রবেশপথ, বারান্দা ও পরীক্ষার হল', 'Gates, corridors and exam halls')}</td>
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
                  'Accessibility: ramps at the entrances of Buildings A and C, and classes for students who use a wheelchair are scheduled on the ground floor on request. Contact the office through the '
                }
                <Link to="/contact">contact page</Link>.
              </>
            }
          >
            {
              'প্রবেশগম্যতা: ভবন-ক ও ভবন-গ-এর প্রবেশপথে র‍্যাম্প রয়েছে এবং হুইলচেয়ার ব্যবহারকারী শিক্ষার্থীর অনুরোধে নিচতলায় ক্লাসের ব্যবস্থা করা হয়। '
            }
            <Link to="/contact">যোগাযোগ পাতা</Link>র মাধ্যমে অফিসে জানান।
          </T>
        </p>
      </div>
    </Page>
  );
}
