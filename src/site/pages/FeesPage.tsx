import { T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { asset } from '../../shared/base';

export default function FeesPage() {
  const { t } = useLang();
  return (
    <Page
      id="fees"
      description="শিক্ষা মডেল কলেজের বেতন ও অন্যান্য ফি পরিশোধের নিয়ম: কলেজ অফিস, বিকাশ/নগদ ও সোনালী ব্যাংক (প্রোটোটাইপ)"
      lead={
        <p className="lead">
          {t(
            'মাসিক বেতন প্রতি মাসের ১০ তারিখের মধ্যে দিতে হয়। কলেজ অফিসে, বিকাশ/নগদে অথবা সোনালী ব্যাংক, পল্লবী শাখায় পরিশোধ করুন।',
            'Monthly tuition is due by the 10th of each month. Pay at the college office, by bKash/Nagad, or at Sonali Bank, Pallabi branch.',
          )}
        </p>
      }
    >
      <div className="prose" style={{ maxWidth: 'none' }}>
        <h2>{t('পরিশোধের তিনটি উপায়', 'Three ways to pay')}</h2>
        <div className="grid-3">
          <section className="box" aria-labelledby="h-office">
            <h3 id="h-office">{t('১. কলেজ অফিস', '1. College office')}</h3>
            <ol className="steps">
              <li>
                <p>
                  {t(
                    'হিসাব শাখার কাউন্টার, কক্ষ ১০২-এ আসুন, শনি–বৃহস্পতিবার, সকাল ৯টা – বিকাল ৪টা।',
                    'Come to the accounts counter, Room 102, Saturday–Thursday, 9:00 am – 4:00 pm.',
                  )}
                </p>
              </li>
              <li>
                <p>{t('আপনার স্টুডেন্ট আইডি অথবা শ্রেণি ও রোল বলুন।', 'Tell your student ID or class and roll.')}</p>
              </li>
              <li>
                <p>
                  {t(
                    'নগদে পরিশোধ করে মুদ্রিত মানি রসিদ (এমআর) নিন।',
                    'Pay in cash and take the printed money receipt (MR).',
                  )}
                </p>
              </li>
            </ol>
          </section>
          <section className="box" aria-labelledby="h-mfs">
            <h3 id="h-mfs">{t('২. বিকাশ / নগদ', '2. bKash / Nagad')}</h3>
            <ol className="steps">
              <li>
                <p>
                  <T
                    en={
                      <>
                        {'Choose “Payment” in the app and enter the merchant number '}
                        <b>01700-001234</b>.
                      </>
                    }
                  >
                    {'অ্যাপে “পেমেন্ট” বেছে নিয়ে মার্চেন্ট নম্বর '}
                    <b>০১৭০০-০০১২৩৪</b>
                    {' দিন।'}
                  </T>
                </p>
              </li>
              <li>
                <p>
                  <T
                    en={
                      <>
                        {'Enter the amount and use your '}
                        <b>student ID</b>
                        {' as the reference.'}
                      </>
                    }
                  >
                    {'টাকার পরিমাণ লিখুন এবং রেফারেন্সে আপনার '}
                    <b>স্টুডেন্ট আইডি</b>
                    {' দিন।'}
                  </T>
                </p>
              </li>
              <li>
                <p>
                  {t(
                    'ট্রানজেকশন আইডি সংরক্ষণ করুন। এক কর্মদিবসের মধ্যে পরিশোধ পোর্টালে দেখা যাবে।',
                    'Keep the transaction ID. The payment shows in the portal within one working day.',
                  )}
                </p>
              </li>
            </ol>
          </section>
          <section className="box" aria-labelledby="h-bank">
            <h3 id="h-bank">{t('৩. সোনালী ব্যাংক', '3. Sonali Bank')}</h3>
            <ol className="steps">
              <li>
                <p>
                  <T
                    en={
                      <>
                        {'Go to Sonali Bank PLC, Pallabi branch, account “Shikkha Model College”, no. '}
                        <b>0126-0200-01234</b>.
                      </>
                    }
                  >
                    {'সোনালী ব্যাংক পিএলসি, পল্লবী শাখা, হিসাবের নাম “শিক্ষা মডেল কলেজ”, নম্বর '}
                    <b>০১২৬-০২০০-০১২৩৪</b>।
                  </T>
                </p>
              </li>
              <li>
                <p>
                  {t('জমা স্লিপে স্টুডেন্ট আইডি ও মাসের নাম লিখুন।', 'Write the student ID and month on the deposit slip.')}
                </p>
              </li>
              <li>
                <p>
                  {t(
                    'স্লিপের কলেজ কপি হিসাব শাখায় জমা দিয়ে রসিদ নিন।',
                    'Hand the college copy of the slip to the accounts office to get a receipt.',
                  )}
                </p>
              </li>
            </ol>
          </section>
        </div>
        <div className="callout" role="note">
          <span>
            <T
              en={
                <>
                  {'Students can see their dues and past payments after signing in to the '}
                  <a href={asset("/portal/login")}>student portal</a>
                  {' with their student ID.'}
                </>
              }
            >
              {'শিক্ষার্থীরা স্টুডেন্ট আইডি দিয়ে '}
              <a href={asset("/portal/login")}>স্টুডেন্ট পোর্টালে</a>
              {' লগইন করে বকেয়া ও আগের পরিশোধ দেখতে পারে।'}
            </T>
          </span>
        </div>
        <h2>{t('ফি তালিকা, শিক্ষাবর্ষ ২০২৬-২৭', 'Fee schedule, session 2026-27')}</h2>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>{t('ফি', 'Fee')}</th>
                <th>{t('কখন', 'When')}</th>
                <th className="num">{t('বিজ্ঞান', 'Science')}</th>
                <th className="num">{t('মানবিক / ব্যবসায়', 'Humanities / Business')}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{t('মাসিক বেতন', 'Monthly tuition')}</td>
                <td>{t('প্রতি মাসের ১০ তারিখের মধ্যে', 'By the 10th of each month')}</td>
                <td className="num">{t('৳ ১,২০০', 'Tk 1,200')}</td>
                <td className="num">{t('৳ ১,০০০', 'Tk 1,000')}</td>
              </tr>
              <tr>
                <td>{t('ভর্তি ফি', 'Admission fee')}</td>
                <td>{t('একবার, ভর্তির সময়', 'Once, at admission')}</td>
                <td className="num">{t('৳ ৫,৫০০', 'Tk 5,500')}</td>
                <td className="num">{t('৳ ৫,৫০০', 'Tk 5,500')}</td>
              </tr>
              <tr>
                <td>{t('সেশন চার্জ', 'Session charge')}</td>
                <td>{t('বার্ষিক, জুলাই (দ্বাদশ) / আগস্ট (একাদশ)', 'Yearly, July (XII) / August (XI)')}</td>
                <td className="num">{t('৳ ১,৫০০', 'Tk 1,500')}</td>
                <td className="num">{t('৳ ১,৫০০', 'Tk 1,500')}</td>
              </tr>
              <tr>
                <td>{t('অর্ধবার্ষিক পরীক্ষার ফি', 'Half-yearly exam fee')}</td>
                <td>{t('সেপ্টেম্বর', 'September')}</td>
                <td className="num">{t('৳ ৭০০', 'Tk 700')}</td>
                <td className="num">{t('৳ ৭০০', 'Tk 700')}</td>
              </tr>
              <tr>
                <td>{t('টেস্ট পরীক্ষার ফি (দ্বাদশ)', 'Test exam fee (Class XII)')}</td>
                <td>{t('নভেম্বর', 'November')}</td>
                <td className="num">{t('৳ ৯০০', 'Tk 900')}</td>
                <td className="num">{t('৳ ৯০০', 'Tk 900')}</td>
              </tr>
              <tr>
                <td>{t('এইচএসসি ফরম পূরণ', 'HSC form fill-up')}</td>
                <td>{t('ঢাকা বোর্ডের নির্ধারণ অনুযায়ী', 'As set by the Dhaka Board')}</td>
                <td className="num">{t('বোর্ড নির্ধারিত', 'Board rate')}</td>
                <td className="num">{t('বোর্ড নির্ধারিত', 'Board rate')}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h2>{t('বিলম্ব জরিমানা', 'Late fine')}</h2>
        <p>
          <T
            en={
              <>
                {"No fine is charged for one month's delay. From the second unpaid month, a late fine of "}
                <b>Tk 50 per month</b>
                {
                  ' is added. Example: a Science student paying three months together (two months late) pays Tk 3,600 + Tk 100 = Tk 3,700.'
                }
              </>
            }
          >
            {'এক মাস দেরিতে জরিমানা নেই। দ্বিতীয় বকেয়া মাস থেকে প্রতি মাসে '}
            <b>৫০ টাকা</b>
            {
              ' বিলম্ব জরিমানা যোগ হবে। উদাহরণ: বিজ্ঞানের কোনো শিক্ষার্থী তিন মাসের বেতন একসাথে দিলে (দুই মাস বিলম্বে) ৩,৬০০ + ১০০ = ৩,৭০০ টাকা দেবে।'
            }
          </T>
        </p>
        <p>
          {t(
            'তিন মাসের বেশি বকেয়া থাকলে পরিশোধ না করা পর্যন্ত পরীক্ষার ফরম পূরণ করা যাবে না।',
            "Students with more than three months' dues cannot fill in exam forms until the dues are cleared.",
          )}
        </p>
        <h2>{t('মওকুফ ও ফেরত', 'Waivers and refunds')}</h2>
        <ul>
          <li>
            <T
              en={
                <>
                  {
                    'Students from low-income families, orphans, and children of freedom fighters may apply for a full or half tuition waiver. Use the '
                  }
                  <a href={asset("/files/forms/fee-waiver-application.pdf")}>fee waiver application (PDF)</a>; the committee
                  decides within 30 days.
                </>
              }
            >
              {'স্বল্প আয়ের পরিবারের শিক্ষার্থী, এতিম ও মুক্তিযোদ্ধার সন্তানরা পূর্ণ বা অর্ধ বেতন মওকুফের আবেদন করতে পারে। '}
              <a href={asset("/files/forms/fee-waiver-application.pdf")}>বেতন মওকুফের আবেদন ফরম (পিডিএফ)</a>
              {' ব্যবহার করুন; কমিটি ৩০ দিনের মধ্যে সিদ্ধান্ত দেবে।'}
            </T>
          </li>
          <li>
            {t(
              'উপস্থিতি ৭৫% বা তার বেশি থাকলে এবং প্রতিটি পরীক্ষায় উত্তীর্ণ হলেই মওকুফ বহাল থাকবে।',
              'A waiver continues only while attendance stays at 75% or more and the student passes every exam.',
            )}
          </li>
          <li>
            {t(
              'বোর্ডের মাইগ্রেশন প্রক্রিয়ায় ভর্তির ১৫ দিনের মধ্যে অন্য কলেজে চলে গেলে ৫০০ টাকা কেটে ভর্তি ফি ফেরত দেওয়া হয়। পরিশোধিত মাসিক বেতন ফেরতযোগ্য নয়।',
              "The admission fee is refunded, less Tk 500, if the student leaves for another college within 15 days of admission through the Board's migration process. Monthly tuition already paid is not refunded.",
            )}
          </li>
          <li>
            {t(
              'বিকাশ/নগদ বা ব্যাংকে ভুল বা দ্বিগুণ পরিশোধ পরের মাসে সমন্বয় করা হয়, অথবা হিসাবরক্ষকের কাছে লিখিত আবেদনে ফেরত দেওয়া হয়।',
              'A wrong or double payment by bKash/Nagad or bank is adjusted against the next month, or refunded on written request to the accountant.',
            )}
          </li>
        </ul>
        <h2>{t('ফি সংক্রান্ত প্রশ্ন', 'Questions about fees')}</h2>
        <div className="box">
          <dl className="kv">
            <dt>{t('হিসাবরক্ষক', 'Accountant')}</dt>
            <dd>{t('মোঃ হাবিবুর রহমান', 'Md. Habibur Rahman')}</dd>
            <dt>{t('অফিস', 'Office')}</dt>
            <dd>{t('কক্ষ ১০২, প্রশাসনিক ভবন', 'Room 102, Administrative Building')}</dd>
            <dt>{t('ফোন', 'Phone')}</dt>
            <dd>
              <a href="tel:+8801700000111">{t('০১৭০০-০০০১১১', '01700-000111')}</a>
            </dd>
            <dt>{t('ইমেইল', 'Email')}</dt>
            <dd>
              <a href="mailto:info@shikkhacollege.edu.bd">info@shikkhacollege.edu.bd</a>
            </dd>
          </dl>
        </div>
      </div>
    </Page>
  );
}
