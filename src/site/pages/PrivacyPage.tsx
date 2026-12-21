import { Link } from 'react-router';
import { T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';

export default function PrivacyPage() {
  const { t } = useLang();
  return (
    <Page
      id="privacy"
      description="শিক্ষা মডেল কলেজ ওয়েবসাইটের গোপনীয়তা নীতি — প্রোটোটাইপ"
      lead={
        <p className="lead">
          {t(
            'এই সাইট আপনার কোন তথ্য রাখে, কোথায় রাখে এবং কী রাখে না।',
            'What this site keeps about you, where it keeps it and what it never collects.',
          )}
        </p>
      }
    >
      <div className="callout warn">
        <p>
          {t(
            'এটি একটি প্রোটোটাইপ। এই সাইটের কোনো ফরম কোথাও তথ্য পাঠায় না এবং কোনো সার্ভারে আপনার তথ্য জমা হয় না।',
            'This is a prototype. No form on this site sends anything anywhere, and none of your data is stored on a server.',
          )}
        </p>
      </div>
      <section aria-labelledby="h-store">
        <h2 id="h-store">{t('আপনার ব্রাউজারে যা রাখা হয়', 'What is kept in your browser')}</h2>
        <p>
          {t(
            'সাইট আপনার পছন্দ মনে রাখতে ব্রাউজারের localStorage-এ নিচের তথ্য রাখে। এগুলো আপনার ডিভাইসেই থাকে, আমাদের কাছে আসে না।',
            "To remember your choices, the site keeps the following in your browser's localStorage. It stays on your device and is never sent to us.",
          )}
        </p>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">{t('নাম', 'Key')}</th>
                <th scope="col">{t('কী রাখে', 'What it holds')}</th>
                <th scope="col">{t('উদাহরণ', 'Example')}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>pc-lang</code>
                </td>
                <td>{t('পছন্দের ভাষা', 'Preferred language')}</td>
                <td>
                  <code>bn</code>
                  {' / '}
                  <code>en</code>
                </td>
              </tr>
              <tr>
                <td>
                  <code>pc-size</code>
                </td>
                <td>{t('লেখার আকারের ধাপ', 'Text size step')}</td>
                <td>
                  <code>0</code>–<code>4</code>
                </td>
              </tr>
              <tr>
                <td>
                  <code>pc-hc</code>
                </td>
                <td>{t('উচ্চ কনট্রাস্ট চালু কি না', 'Whether high contrast is on')}</td>
                <td>
                  <code>1</code>
                  {' / '}
                  <code>0</code>
                </td>
              </tr>
              <tr>
                <td>
                  <code>pc-portal-db</code>
                </td>
                <td>
                  {t(
                    'পোর্টালের নমুনা তথ্য (শিক্ষার্থী, নম্বর, হিসাব, নোটিশ), যা আপনি পোর্টালে পরিবর্তন করেছেন',
                    "The portal's sample data (students, marks, accounts, notices) including changes you made in the portal",
                  )}
                </td>
                <td>{t('—', '—')}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          {t(
            'পোর্টালে লগইন করলে ব্রাউজার ট্যাব খোলা থাকা পর্যন্ত sessionStorage-এ আপনার ভূমিকা (role) রাখা হয়।',
            'When you sign in to the portal, your role is kept in sessionStorage until the browser tab is closed.',
          )}
        </p>
      </section>
      <section aria-labelledby="h-not">
        <h2 id="h-not">{t('যা আমরা করি না', 'What we do not do')}</h2>
        <ul>
          <li>{t('কোনো কুকি ব্যবহার করি না', 'We use no cookies')}</li>
          <li>
            {t(
              'কোনো অ্যানালিটিক্স, বিজ্ঞাপন বা ট্র্যাকিং স্ক্রিপ্ট নেই',
              'There are no analytics, advertising or tracking scripts',
            )}
          </li>
          <li>
            {t(
              'যোগাযোগ, মতামত বা অন্য ফরমে লেখা তথ্য কোথাও পাঠানো হয় না',
              'Nothing typed into the contact, feedback or other forms is sent anywhere',
            )}
          </li>
          <li>{t('কারও ব্যক্তিগত তথ্য তৃতীয় পক্ষকে দিই না', 'We share no personal data with third parties')}</li>
        </ul>
        <p>
          {t(
            'শুধু বাংলা ফন্ট লোড করতে Google Fonts ব্যবহার হয়; এতে আপনার ব্রাউজার fonts.googleapis.com থেকে ফন্ট ফাইল আনে।',
            'Google Fonts is used to load the Bangla font, so your browser fetches font files from fonts.googleapis.com.',
          )}
        </p>
      </section>
      <section aria-labelledby="h-clear">
        <h2 id="h-clear">{t('তথ্য মুছে ফেলা', 'Clearing your data')}</h2>
        <p>
          {t(
            'ব্রাউজারের সেটিংস থেকে এই সাইটের "site data" মুছে দিলে সব পছন্দ ও পোর্টালের পরিবর্তন মুছে যাবে। পোর্টালের "Reset demo data" লিংক শুধু নমুনা তথ্য আগের অবস্থায় ফেরায়।',
            'Clearing this site\'s data in your browser settings removes all choices and portal changes. The portal\'s "Reset demo data" link restores only the sample data.',
          )}
        </p>
      </section>
      <section aria-labelledby="h-live">
        <h2 id="h-live">{t('প্রকৃত ওয়েবসাইটে', 'On a live website')}</h2>
        <p>
          {t(
            'কলেজের প্রকৃত ওয়েবসাইট চালু হলে ফরমে দেওয়া তথ্য শুধু সংশ্লিষ্ট সেবা দিতে ব্যবহার হবে, এইচটিটিপিএস-এর মাধ্যমে পাঠানো হবে এবং প্রয়োজনের বেশি সময় রাখা হবে না। এই নীতি তখন হালনাগাদ করা হবে।',
            'If a live college website is launched, information sent through forms will be used only to provide the service asked for, sent over HTTPS and kept no longer than needed. This policy will be updated then.',
          )}
        </p>
      </section>
      <section aria-labelledby="h-ct">
        <h2 id="h-ct">{t('যোগাযোগ', 'Contact')}</h2>
        <p>
          <T
            en={
              <>
                {'Questions about privacy: '}
                <a href="mailto:web@shikkhacollege.edu.bd">web@shikkhacollege.edu.bd</a>
                {', or use the '}
                <Link to="/contact">contact page</Link>.
              </>
            }
          >
            {'গোপনীয়তা নিয়ে প্রশ্ন: '}
            <a href="mailto:web@shikkhacollege.edu.bd">web@shikkhacollege.edu.bd</a>
            {', অথবা '}
            <Link to="/contact">যোগাযোগ পাতা</Link>
            {' ব্যবহার করুন।'}
          </T>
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
