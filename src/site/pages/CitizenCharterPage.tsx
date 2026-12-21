import { Link } from 'react-router';
import { useLang } from '../../i18n/lang';
import { Page } from '../components/Page';

export default function CitizenCharterPage() {
  const { t } = useLang();
  return (
    <Page
      id="citizen-charter"
      description="শিক্ষা মডেল কলেজের সেবা প্রদান প্রতিশ্রুতি (সিটিজেনস চার্টার) — প্রোটোটাইপ"
      lead={
        <p className="lead">
          {t(
            'কোন সেবা, কীভাবে, কত দিনে ও কত খরচে পাবেন, এবং সমস্যা হলে কার কাছে যাবেন।',
            'Which services we provide, how, how fast and at what cost, and whom to contact if something goes wrong.',
          )}
        </p>
      }
    >
      <div className="callout">
        <p>
          {t(
            'এই প্রতিশ্রুতি শিক্ষা মডেল কলেজের নাগরিক সেবা, দাপ্তরিক সেবা ও অভ্যন্তরীণ সেবার মান ও সময়সীমা নির্ধারণ করে। সেবা পেতে কোনো সমস্যা হলে নিচের অভিযোগ প্রতিকার ব্যবস্থা অনুসরণ করুন।',
            'This charter sets the standard and time limit for the citizen, institutional and internal services of Shikkha Model College. If you have a problem getting a service, follow the grievance redress steps below.',
          )}
        </p>
      </div>
      <section aria-labelledby="h-vm">
        <div className="grid-2">
          <div className="box">
            <h2 id="h-vm">{t('রূপকল্প (Vision)', 'Vision')}</h2>
            <p>
              {t(
                'মানসম্মত, নৈতিক ও প্রযুক্তিনির্ভর শিক্ষার মাধ্যমে দক্ষ ও দেশপ্রেমিক নাগরিক গড়ে তোলা।',
                'Skilled, ethical and patriotic citizens through quality, values-based and technology-enabled education.',
              )}
            </p>
          </div>
          <div className="box">
            <h2>{t('অভিলক্ষ্য (Mission)', 'Mission')}</h2>
            <ul>
              <li>
                {t(
                  'যুগোপযোগী পাঠদান ও নিয়মিত মূল্যায়নের মাধ্যমে ফলাফলের মান উন্নয়ন',
                  'Raise results through up-to-date teaching and regular assessment',
                )}
              </li>
              <li>
                {t(
                  'ডিজিটাল সেবার মাধ্যমে দ্রুত ও স্বচ্ছ নাগরিক সেবা নিশ্চিত করা',
                  'Fast and transparent services through digital channels',
                )}
              </li>
              <li>{t('নিরাপদ, অন্তর্ভুক্তিমূলক ও পরিচ্ছন্ন ক্যাম্পাস গড়ে তোলা', 'A safe, inclusive and clean campus')}</li>
            </ul>
          </div>
        </div>
      </section>
      <section aria-labelledby="h-cs">
        <h2 id="h-cs">{t('২.১ নাগরিক সেবা', '2.1 Citizen services')}</h2>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">{t('ক্রম', 'No.')}</th>
                <th scope="col">{t('সেবার নাম', 'Service')}</th>
                <th scope="col">{t('সেবা প্রদান পদ্ধতি', 'How it is provided')}</th>
                <th scope="col">{t('প্রয়োজনীয় কাগজপত্র ও প্রাপ্তিস্থান', 'Documents needed and where to get them')}</th>
                <th scope="col">{t('সেবার মূল্য ও পরিশোধ পদ্ধতি', 'Fee and how to pay')}</th>
                <th scope="col">{t('সেবা প্রদানের সময়সীমা', 'Time limit')}</th>
                <th scope="col">{t('দায়িত্বপ্রাপ্ত কর্মকর্তা', 'Responsible officer')}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{t('১', '1')}</td>
                <td>{t('একাদশ শ্রেণিতে ভর্তি', 'Class XI admission')}</td>
                <td>
                  {t(
                    'xiclassadmission.gov.bd-এ অনলাইন আবেদন; মেধাতালিকা প্রকাশের পর কলেজে ভর্তি নিশ্চিতকরণ',
                    'Online application at xiclassadmission.gov.bd; admission confirmed at the college after the merit list',
                  )}
                </td>
                <td>
                  {t(
                    'এসএসসি নম্বরপত্র ও প্রশংসাপত্র (মূল ও সত্যায়িত কপি), ৪ কপি ছবি, জন্ম নিবন্ধন সনদ; ফরম: কলেজ অফিস বা ওয়েবসাইট',
                    'SSC marksheet and testimonial (original and attested copy), 4 photos, birth registration; form: college office or website',
                  )}
                </td>
                <td>{t('ভর্তি ফি ৳ ৫,৫০০; সোনালী সেবা / বিকাশ', 'Admission fee ৳ 5,500; Sonali Seba / bKash')}</td>
                <td>{t('কাগজপত্র জমার দিনেই', 'Same day as documents are submitted')}</td>
                <td>
                  {t(
                    'মোঃ হাবিবুর রহমান, হিসাবরক্ষক, ০১৭০০-০০০৪৪৪, accounts@shikkhacollege.edu.bd',
                    'Md. Habibur Rahman, Accountant, 01700-000444, accounts@shikkhacollege.edu.bd',
                  )}
                </td>
              </tr>
              <tr>
                <td>{t('২', '2')}</td>
                <td>{t('প্রশংসাপত্র', 'Testimonial')}</td>
                <td>{t('নির্ধারিত ফরমে অফিসে আবেদন', 'Application on the prescribed form at the office')}</td>
                <td>
                  {t(
                    'আবেদন ফরম (অফিস / ওয়েবসাইট), নম্বরপত্রের কপি, পরিশোধিত বকেয়া রশিদ',
                    'Application form (office / website), marksheet copy, receipt showing no dues',
                  )}
                </td>
                <td>{t('৳ ২০০; অফিস কাউন্টারে নগদ', '৳ 200; cash at the office counter')}</td>
                <td>{t('৩ কর্মদিবস', '3 working days')}</td>
                <td>
                  {t(
                    'মোঃ আলমগীর কবির, প্রধান সহকারী, ০১৭০০-০০০৫৫৫, office@shikkhacollege.edu.bd',
                    'Md. Alamgir Kabir, Head Assistant, 01700-000555, office@shikkhacollege.edu.bd',
                  )}
                </td>
              </tr>
              <tr>
                <td>{t('৩', '3')}</td>
                <td>{t('ছাড়পত্র (টিসি)', 'Transfer certificate (TC)')}</td>
                <td>
                  {t('অভিভাবকের আবেদনসহ অধ্যক্ষ বরাবর আবেদন', "Application to the Principal with the guardian's request")}
                </td>
                <td>
                  {t(
                    'আবেদন, অভিভাবকের সম্মতিপত্র, গ্রহণকারী প্রতিষ্ঠানের ছাড়পত্র গ্রহণের সম্মতি, বকেয়ামুক্ত সনদ',
                    "Application, guardian's consent, acceptance letter from the receiving institution, no-dues certificate",
                  )}
                </td>
                <td>{t('৳ ৫০০; সোনালী সেবা', '৳ 500; Sonali Seba')}</td>
                <td>{t('৫ কর্মদিবস', '5 working days')}</td>
                <td>
                  {t('মোঃ আলমগীর কবির, প্রধান সহকারী, ০১৭০০-০০০৫৫৫', 'Md. Alamgir Kabir, Head Assistant, 01700-000555')}
                </td>
              </tr>
              <tr>
                <td>{t('৪', '4')}</td>
                <td>{t('নম্বরপত্রের অনুলিপি (কলেজ পরীক্ষা)', 'Copy of marksheet (college exams)')}</td>
                <td>
                  {t(
                    'অফিসে আবেদন অথবা শিক্ষার্থী পোর্টাল থেকে প্রিন্ট',
                    'Apply at the office or print from the student portal',
                  )}
                </td>
                <td>{t('আবেদন ফরম, পরিচয়পত্র', 'Application form, student ID card')}</td>
                <td>{t('৳ ১০০; অফিস কাউন্টার; পোর্টালে বিনামূল্যে', '৳ 100 at the office; free from the portal')}</td>
                <td>{t('২ কর্মদিবস; পোর্টালে তাৎক্ষণিক', '2 working days; instant on the portal')}</td>
                <td>
                  {t(
                    'মোছাঃ রোকসানা পারভীন, পরীক্ষা নিয়ন্ত্রক, ০১৭০০-০০০৬৬৬, exam@shikkhacollege.edu.bd',
                    'Mst. Roksana Parvin, Controller of Exams, 01700-000666, exam@shikkhacollege.edu.bd',
                  )}
                </td>
              </tr>
              <tr>
                <td>{t('৫', '5')}</td>
                <td>{t('বেতন ও ফি পরিশোধ', 'Tuition and fee payment')}</td>
                <td>
                  {t(
                    'অফিস কাউন্টার, বিকাশ / নগদ মার্চেন্ট বা ব্যাংকে জমা',
                    'Office counter, bKash / Nagad merchant or bank deposit',
                  )}
                </td>
                <td>{t('শিক্ষার্থী আইডি নম্বর', 'Student ID number')}</td>
                <td>{t('মাসিক বেতন ৳ ১,০০০–১,২০০ (বিভাগ অনুযায়ী)', 'Monthly tuition ৳ 1,000–1,200 (by group)')}</td>
                <td>{t('তাৎক্ষণিক রশিদ', 'Receipt at once')}</td>
                <td>
                  {t('মোঃ হাবিবুর রহমান, হিসাবরক্ষক, ০১৭০০-০০০৪৪৪', 'Md. Habibur Rahman, Accountant, 01700-000444')}
                </td>
              </tr>
              <tr>
                <td>{t('৬', '6')}</td>
                <td>{t('পরীক্ষার ফলাফল', 'Exam results')}</td>
                <td>
                  {t(
                    'ওয়েবসাইটের ফলাফল পাতা, নোটিশ বোর্ড ও এসএমএস',
                    'Results page of this website, notice board and SMS',
                  )}
                </td>
                <td>{t('শ্রেণি, বিভাগ ও রোল নম্বর', 'Class, group and roll number')}</td>
                <td>{t('বিনামূল্যে', 'Free')}</td>
                <td>{t('ফলাফল প্রকাশের দিনেই', 'On the day results are published')}</td>
                <td>
                  {t(
                    'মোছাঃ রোকসানা পারভীন, পরীক্ষা নিয়ন্ত্রক, ০১৭০০-০০০৬৬৬',
                    'Mst. Roksana Parvin, Controller of Exams, 01700-000666',
                  )}
                </td>
              </tr>
              <tr>
                <td>{t('৭', '7')}</td>
                <td>{t('তথ্য প্রাপ্তি (তথ্য অধিকার)', 'Information on request (RTI)')}</td>
                <td>{t('নির্ধারিত ফরম "ক"-এ ডাক, ই-মেইল বা সরাসরি আবেদন', 'Form "Ka" by post, email or in person')}</td>
                <td>{t('তথ্য প্রাপ্তির আবেদন ফরম (ওয়েবসাইট / অফিস)', 'RTI application form (website / office)')}</td>
                <td>
                  {t(
                    'তথ্য অধিকার (তথ্য প্রাপ্তি সংক্রান্ত) বিধিমালা অনুযায়ী; প্রতি পৃষ্ঠা ৳ ২',
                    'As set by the RTI rules; ৳ 2 per A4 page',
                  )}
                </td>
                <td>{t('২০ কর্মদিবস (তৃতীয় পক্ষ জড়িত হলে ৩০)', '20 working days (30 if a third party is involved)')}</td>
                <td>
                  {t(
                    'মোছাঃ নাসরিন আক্তার, দায়িত্বপ্রাপ্ত তথ্য কর্মকর্তা, ০১৭০০-০০০২২২, rti@shikkhacollege.edu.bd',
                    'Mst. Nasrin Akter, Designated Information Officer, 01700-000222, rti@shikkhacollege.edu.bd',
                  )}
                </td>
              </tr>
              <tr>
                <td>{t('৮', '8')}</td>
                <td>{t('উপবৃত্তি ও বৃত্তি', 'Stipend and scholarship')}</td>
                <td>
                  {t(
                    'সরকারি নির্দেশনা অনুযায়ী অনলাইনে আবেদন; কলেজ যাচাই করে পাঠায়',
                    'Online application under government instructions; the college verifies and forwards',
                  )}
                </td>
                <td>
                  {t(
                    'জন্ম নিবন্ধন, অভিভাবকের জাতীয় পরিচয়পত্র, মোবাইল ব্যাংকিং নম্বর, এসএসসি নম্বরপত্র',
                    "Birth registration, guardian's NID, mobile banking number, SSC marksheet",
                  )}
                </td>
                <td>{t('বিনামূল্যে', 'Free')}</td>
                <td>{t('সরকারি সময়সূচি অনুযায়ী', 'As per the government schedule')}</td>
                <td>
                  {t(
                    'ড. শামীমা ইয়াসমিন, উপাধ্যক্ষ, ০১৭০০-০০০৭৭৭, vp@shikkhacollege.edu.bd',
                    'Dr. Shamima Yasmin, Vice-Principal, 01700-000777, vp@shikkhacollege.edu.bd',
                  )}
                </td>
              </tr>
              <tr>
                <td>{t('৯', '9')}</td>
                <td>{t('গ্রন্থাগার কার্ড', 'Library card')}</td>
                <td>{t('গ্রন্থাগারে আবেদন', 'Application at the library')}</td>
                <td>{t('শিক্ষার্থী পরিচয়পত্র, ১ কপি ছবি', 'Student ID card, 1 photo')}</td>
                <td>{t('বিনামূল্যে', 'Free')}</td>
                <td>{t('১ কর্মদিবস', '1 working day')}</td>
                <td>
                  {t(
                    'মোঃ জসিম উদ্দিন, গ্রন্থাগারিক, ০১৭০০-০০০৮৮৮, library@shikkhacollege.edu.bd',
                    'Md. Jasim Uddin, Librarian, 01700-000888, library@shikkhacollege.edu.bd',
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section aria-labelledby="h-is">
        <h2 id="h-is">{t('২.২ অভ্যন্তরীণ সেবা', '2.2 Internal services (for staff)')}</h2>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">{t('ক্রম', 'No.')}</th>
                <th scope="col">{t('সেবার নাম', 'Service')}</th>
                <th scope="col">{t('সেবা প্রদান পদ্ধতি', 'How it is provided')}</th>
                <th scope="col">{t('প্রয়োজনীয় কাগজপত্র ও প্রাপ্তিস্থান', 'Documents needed and where to get them')}</th>
                <th scope="col">{t('সেবার মূল্য ও পরিশোধ পদ্ধতি', 'Fee and how to pay')}</th>
                <th scope="col">{t('সেবা প্রদানের সময়সীমা', 'Time limit')}</th>
                <th scope="col">{t('দায়িত্বপ্রাপ্ত কর্মকর্তা', 'Responsible officer')}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{t('১', '1')}</td>
                <td>{t('ছুটি মঞ্জুরি', 'Leave approval')}</td>
                <td>{t('নির্ধারিত ফরমে আবেদন', 'Application on the prescribed form')}</td>
                <td>{t('ছুটির আবেদন', 'Leave application')}</td>
                <td>{t('বিনামূল্যে', 'Free')}</td>
                <td>{t('৩ কর্মদিবস', '3 working days')}</td>
                <td>{t('অধ্যক্ষ', 'Principal')}</td>
              </tr>
              <tr>
                <td>{t('২', '2')}</td>
                <td>{t('বেতন বিল ও এমপিও সংক্রান্ত কাগজপত্র অগ্রায়ন', 'Forwarding salary bills and MPO papers')}</td>
                <td>{t('ইএমআইএস পোর্টাল', 'EMIS portal')}</td>
                <td>{t('হালনাগাদ তথ্য, সনদের কপি', 'Updated records, certificate copies')}</td>
                <td>{t('বিনামূল্যে', 'Free')}</td>
                <td>{t('৭ কর্মদিবস', '7 working days')}</td>
                <td>{t('উপাধ্যক্ষ', 'Vice-Principal')}</td>
              </tr>
              <tr>
                <td>{t('৩', '3')}</td>
                <td>{t('প্রশিক্ষণে মনোনয়ন', 'Nomination for training')}</td>
                <td>{t('দপ্তরের চাহিদা অনুযায়ী', 'As requested by the directorate')}</td>
                <td>{t('প্রযোজ্য নয়', 'Not applicable')}</td>
                <td>{t('বিনামূল্যে', 'Free')}</td>
                <td>{t('৫ কর্মদিবস', '5 working days')}</td>
                <td>{t('অধ্যক্ষ', 'Principal')}</td>
              </tr>
              <tr>
                <td>{t('৪', '4')}</td>
                <td>{t('অনাপত্তি সনদ (এনওসি)', 'No-objection certificate (NOC)')}</td>
                <td>{t('অধ্যক্ষ বরাবর আবেদন', 'Application to the Principal')}</td>
                <td>{t('আবেদন, প্রাসঙ্গিক কাগজপত্র', 'Application, relevant papers')}</td>
                <td>{t('বিনামূল্যে', 'Free')}</td>
                <td>{t('৫ কর্মদিবস', '5 working days')}</td>
                <td>{t('অধ্যক্ষ', 'Principal')}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section aria-labelledby="h-os">
        <h2 id="h-os">{t('২.৩ অন্য দপ্তর থেকে প্রাপ্ত সেবা', '2.3 Services provided by other offices')}</h2>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">{t('ক্রম', 'No.')}</th>
                <th scope="col">{t('সেবা', 'Service')}</th>
                <th scope="col">{t('সেবা প্রদানকারী দপ্তর', 'Office')}</th>
                <th scope="col">{t('ওয়েবসাইট', 'Website')}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{t('১', '1')}</td>
                <td>{t('এইচএসসি রেজিস্ট্রেশন, ফরম পূরণ ও সনদ', 'HSC registration, form fill-up and certificates')}</td>
                <td>
                  {t('মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ড, ঢাকা', 'Board of Intermediate and Secondary Education, Dhaka')}
                </td>
                <td>
                  <a href="https://dhakaeducationboard.gov.bd">dhakaeducationboard.gov.bd</a>
                </td>
              </tr>
              <tr>
                <td>{t('২', '2')}</td>
                <td>{t('ডিগ্রি ও অনার্স পরীক্ষা, ফলাফল ও সনদ', 'Degree and honours exams, results and certificates')}</td>
                <td>{t('জাতীয় বিশ্ববিদ্যালয়, গাজীপুর', 'National University, Gazipur')}</td>
                <td>
                  <a href="https://www.nu.ac.bd">nu.ac.bd</a>
                </td>
              </tr>
              <tr>
                <td>{t('৩', '3')}</td>
                <td>{t('এমপিও, শিক্ষক বদলি ও নীতিমালা', 'MPO, teacher transfers and policy')}</td>
                <td>{t('মাধ্যমিক ও উচ্চ শিক্ষা অধিদপ্তর', 'Directorate of Secondary and Higher Education')}</td>
                <td>
                  <a href="https://dshe.gov.bd">dshe.gov.bd</a>
                </td>
              </tr>
              <tr>
                <td>{t('৪', '4')}</td>
                <td>{t('একাদশ শ্রেণিতে অনলাইন ভর্তি', 'Class XI online admission')}</td>
                <td>{t('শিক্ষা বোর্ডসমূহ', 'Education boards')}</td>
                <td>
                  <a href="https://xiclassadmission.gov.bd">xiclassadmission.gov.bd</a>
                </td>
              </tr>
              <tr>
                <td>{t('৫', '5')}</td>
                <td>{t('উচ্চ মাধ্যমিক উপবৃত্তি', 'Higher secondary stipend')}</td>
                <td>{t('শিক্ষা মন্ত্রণালয়', 'Ministry of Education')}</td>
                <td>
                  <a href="https://moedu.gov.bd">moedu.gov.bd</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section aria-labelledby="h-ex">
        <h2 id="h-ex">{t('৩. আপনার কাছে আমাদের প্রত্যাশা', '3. What we expect from you')}</h2>
        <ol>
          <li>
            {t(
              'নির্ধারিত ফরমে সম্পূর্ণ তথ্যসহ আবেদন জমা দিন',
              'Submit applications on the prescribed form with complete information',
            )}
          </li>
          <li>{t('প্রয়োজনীয় কাগজপত্র ও নির্ধারিত ফি সঙ্গে আনুন', 'Bring the required documents and the set fee')}</li>
          <li>{t('সাক্ষাতের জন্য নির্ধারিত সময়ের আগেই উপস্থিত হোন', 'Arrive before your appointment time')}</li>
          <li>{t('অনাকাঙ্ক্ষিত যোগাযোগ ও সুপারিশ থেকে বিরত থাকুন', 'Do not seek favours or use influence')}</li>
          <li>
            {t(
              'কোনো সেবার জন্য অতিরিক্ত অর্থ চাওয়া হলে অভিযোগ করুন',
              'Report anyone who asks for money beyond the set fee',
            )}
          </li>
        </ol>
      </section>
      <section aria-labelledby="h-grs">
        <h2 id="h-grs">{t('৪. অভিযোগ প্রতিকার ব্যবস্থাপনা (জিআরএস)', '4. Grievance redress (GRS)')}</h2>
        <p>
          {t(
            'সেবা প্রাপ্তিতে অসন্তুষ্ট হলে দায়িত্বপ্রাপ্ত কর্মকর্তার সঙ্গে যোগাযোগ করুন। সমাধান না পেলে নিচের ধাপ অনুসরণ করুন।',
            'If you are not satisfied with a service, contact the responsible officer first. If that does not resolve it, follow these steps.',
          )}
        </p>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">{t('ক্রম', 'Step')}</th>
                <th scope="col">{t('কখন যোগাযোগ করবেন', 'When to contact')}</th>
                <th scope="col">{t('কার সঙ্গে যোগাযোগ করবেন', 'Whom to contact')}</th>
                <th scope="col">{t('যোগাযোগের ঠিকানা', 'Contact details')}</th>
                <th scope="col">{t('নিষ্পত্তির সময়সীমা', 'Time limit')}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{t('১', '1')}</td>
                <td>{t('দায়িত্বপ্রাপ্ত কর্মকর্তা সমাধান দিতে না পারলে', 'If the responsible officer cannot resolve it')}</td>
                <td>
                  {t(
                    'অভিযোগ নিষ্পত্তি কর্মকর্তা (অনিক): মোঃ রফিকুল ইসলাম, সহকারী অধ্যাপক, হিসাববিজ্ঞান',
                    'Grievance focal point: Md. Rafiqul Islam, Assistant Professor, Accounting',
                  )}
                </td>
                <td>
                  {t(
                    '০১৭০০-০০০৩৩৩, grs@shikkhacollege.edu.bd, grs.gov.bd',
                    '01700-000333, grs@shikkhacollege.edu.bd, grs.gov.bd',
                  )}
                </td>
                <td>{t('৩০ কর্মদিবস', '30 working days')}</td>
              </tr>
              <tr>
                <td>{t('২', '2')}</td>
                <td>{t('অনিক নির্দিষ্ট সময়ে সমাধান দিতে না পারলে', 'If the focal point does not resolve it in time')}</td>
                <td>
                  {t('আপিল কর্মকর্তা: প্রফেসর মোঃ আব্দুল করিম, অধ্যক্ষ', 'Appeal officer: Prof. Md. Abdul Karim, Principal')}
                </td>
                <td>
                  {t('০১৭০০-০০০১১১, principal@shikkhacollege.edu.bd', '01700-000111, principal@shikkhacollege.edu.bd')}
                </td>
                <td>{t('২০ কর্মদিবস', '20 working days')}</td>
              </tr>
              <tr>
                <td>{t('৩', '3')}</td>
                <td>
                  {t(
                    'আপিল কর্মকর্তা নির্দিষ্ট সময়ে সমাধান দিতে না পারলে',
                    'If the appeal officer does not resolve it in time',
                  )}
                </td>
                <td>
                  {t(
                    'অভিযোগ ব্যবস্থাপনা সেল, মাধ্যমিক ও উচ্চ শিক্ষা অধিদপ্তর',
                    'Grievance management cell, Directorate of Secondary and Higher Education',
                  )}
                </td>
                <td>{t('grs.gov.bd, dshe.gov.bd', 'grs.gov.bd, dshe.gov.bd')}</td>
                <td>{t('৬০ কর্মদিবস', '60 working days')}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <Link to="/grs">{t('অভিযোগ প্রতিকার ব্যবস্থার বিস্তারিত →', 'Grievance redress in detail →')}</Link>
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
