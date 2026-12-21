import { Link } from 'react-router';
import { T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';

export default function AccessibilityPage() {
  const { t } = useLang();
  return (
    <Page
      id="accessibility"
      description="শিক্ষা মডেল কলেজ ওয়েবসাইটের অ্যাক্সেসিবিলিটি বিবৃতি — প্রোটোটাইপ"
      lead={
        <p className="lead">
          {t(
            'এই ওয়েবসাইট কতটা সবার জন্য ব্যবহারযোগ্য, কী সুবিধা আছে এবং কোথায় সীমাবদ্ধতা আছে।',
            'How accessible this website is, the features it offers and where it still falls short.',
          )}
        </p>
      }
    >
      <section aria-labelledby="h-goal">
        <h2 id="h-goal">{t('আমাদের লক্ষ্য', 'Our aim')}</h2>
        <div className="prose">
          <p>
            {t(
              'শিক্ষা মডেল কলেজের ওয়েবসাইট সবার জন্য ব্যবহারযোগ্য করতে আমরা ওয়েব কনটেন্ট অ্যাক্সেসিবিলিটি নির্দেশিকা (WCAG) ২.১, স্তর AA এবং বাংলাদেশ সরকারের ওয়েবসাইট নির্দেশিকা অনুসরণ করি। দৃষ্টি, শ্রবণ, চলাচল বা বোধগম্যতার প্রতিবন্ধিতা আছে এমন ব্যবহারকারীসহ মোবাইল ও ধীরগতির ইন্টারনেট ব্যবহারকারীদের কথা মাথায় রেখে সাইটটি তৈরি।',
              'We want everyone to be able to use the Shikkha Model College website. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 level AA and the Bangladesh government website guidelines, for people with visual, hearing, motor or cognitive disabilities and for people on mobiles or slow connections.',
            )}
          </p>
        </div>
      </section>
      <section aria-labelledby="h-feat">
        <h2 id="h-feat">{t('যা যা করতে পারবেন', 'What you can do on this site')}</h2>
        <div className="grid-2">
          <div className="box">
            <h3>{t('লেখার আকার', 'Text size')}</h3>
            <p>
              {t(
                'ওপরের বারে অ-, অ ও অ+ বোতাম দিয়ে লেখা ছোট-বড় করুন (৮৭.৫% থেকে ১৩৭.৫%)। ব্রাউজারের জুম ২০০% পর্যন্ত ব্যবহার করলেও পাতা ঠিক থাকে।',
                'Use the অ-, অ and অ+ buttons in the top bar to change text size (87.5% to 137.5%). Pages also work with browser zoom up to 200%.',
              )}
            </p>
          </div>
          <div className="box">
            <h3>{t('উচ্চ কনট্রাস্ট', 'High contrast')}</h3>
            <p>
              {t(
                '"উচ্চ কনট্রাস্ট" বোতামে কালো পটভূমিতে হলুদ ও সাদা লেখা দেখুন। সাধারণ রঙেও লেখা ও পটভূমির কনট্রাস্ট কমপক্ষে ৪.৫:১।',
                'The "High contrast" button shows yellow and white text on black. In normal colours, text contrast is at least 4.5:1.',
              )}
            </p>
          </div>
          <div className="box">
            <h3>{t('বাংলা ও ইংরেজি', 'Bangla and English')}</h3>
            <p>
              {t(
                '"English" / "বাংলা" বোতামে পুরো পাতার ভাষা বদলান। আপনার পছন্দ পরের পাতাগুলোতেও থাকে।',
                'The "English" / "বাংলা" button switches the whole page. Your choice is kept on every page.',
              )}
            </p>
          </div>
          <div className="box">
            <h3>{t('কিবোর্ড দিয়ে ব্যবহার', 'Keyboard use')}</h3>
            <p>
              {t(
                'Tab দিয়ে সব লিংক, মেনু ও ফরমে যাওয়া যায়; ফোকাস হলুদ রেখায় দেখা যায়। Esc চাপলে খোলা মেনু বন্ধ হয়। পাতার শুরুতে "মূল বিষয়বস্তুতে যান" লিংক আছে।',
                'Every link, menu and form field can be reached with Tab, and the focus is shown with a yellow outline. Esc closes an open menu. A "Skip to main content" link starts every page.',
              )}
            </p>
          </div>
          <div className="box">
            <h3>{t('স্ক্রিন রিডার', 'Screen readers')}</h3>
            <p>
              {t(
                'শিরোনাম, তালিকা, টেবিল ও ল্যান্ডমার্ক সঠিকভাবে চিহ্নিত; ছবিতে বিকল্প লেখা (alt text) আছে এবং ভাষা বদলালে তা-ও বদলায়।',
                'Headings, lists, tables and landmarks are marked up; images have alt text, which also changes with the language.',
              )}
            </p>
          </div>
          <div className="box">
            <h3>{t('চলমান লেখা থামানো', 'Pausing moving text')}</h3>
            <p>
              {t(
                'প্রথম পাতার নোটিশ টিকার "থামান" বোতামে থামানো যায়; আপনার ডিভাইসে কম অ্যানিমেশন বেছে নিলে টিকার নিজে থেকেই থেমে থাকে।',
                'The notice ticker on the home page has a "Pause" button, and it stays still if your device asks for reduced motion.',
              )}
            </p>
          </div>
        </div>
      </section>
      <section aria-labelledby="h-known">
        <h2 id="h-known">{t('জানা সীমাবদ্ধতা', 'Known issues')}</h2>
        <ul>
          <li>
            {t(
              'কিছু পিডিএফ (নোটিশ ও ফরম) স্ক্যান করা বা শুধু ইংরেজিতে, তাই স্ক্রিন রিডারে পুরোপুরি পড়া যায় না। প্রয়োজনে আমরা সহজলভ্য সংস্করণ পাঠাব।',
              'Some PDFs (notices and forms) are scans or English only and are not fully readable by screen readers. We will send an accessible version on request.',
            )}
          </li>
          <li>
            {t(
              'মানচিত্রটি একটি ছবি; ঠিকানা লিখিতভাবেও যোগাযোগ পাতায় দেওয়া আছে।',
              'The map is a picture; the address is also written out on the contact page.',
            )}
          </li>
          <li>{t('পুরোনো কিছু ছবির বিকল্প লেখা এখনো সংক্ষিপ্ত।', 'Some older photos still have short alt text.')}</li>
          <li>
            {t(
              'পোর্টালের কিছু অংশ (যেমন চার্ট) শুধু ইংরেজিতে।',
              'Parts of the portal (such as charts) are in English only.',
            )}
          </li>
        </ul>
      </section>
      <section aria-labelledby="h-rep">
        <h2 id="h-rep">{t('সমস্যা জানান', 'Report a problem')}</h2>
        <p>
          <T
            en={
              <>
                {'If something on this site is hard to use, tell us through the '}
                <Link to="/feedback">feedback form</Link>
                {' or on the '}
                <Link to="/contact">contact page</Link>. We reply within 5 working days.
              </>
            }
          >
            {'এই সাইটের কোনো অংশ ব্যবহারে অসুবিধা হলে '}
            <Link to="/feedback">মতামত ফরম</Link>
            {' বা '}
            <Link to="/contact">যোগাযোগ পাতার</Link>
            {' মাধ্যমে জানান। আমরা ৫ কর্মদিবসের মধ্যে উত্তর দিই।'}
          </T>
        </p>
        <dl className="kv">
          <dt>{t('ইমেইল', 'Email')}</dt>
          <dd>
            <a href="mailto:web@shikkhacollege.edu.bd">web@shikkhacollege.edu.bd</a>
          </dd>
          <dt>{t('ফোন', 'Phone')}</dt>
          <dd>
            <a href="tel:+8801700000111">{t('০১৭০০-০০০১১১', '01700-000111')}</a>
          </dd>
        </dl>
      </section>
      <div className="page-meta">
        <span>{t('সর্বশেষ পর্যালোচনা: ৯ ডিসেম্বর ২০২৬', 'Last reviewed: 9 December 2026')}</span>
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
