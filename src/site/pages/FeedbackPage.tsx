import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { bnNum, T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { emailOk, ErrorSummary, FieldError, refNo, useFormCheck, type Errors } from '../form';

/* Website feedback form: checks fields in the browser and shows a thank-you note. Nothing is sent. */
function check(form: HTMLFormElement): Errors {
  const v = (name: string) => (form.elements.namedItem(name) as HTMLInputElement).value.trim();
  const e: Errors = {};
  if (!v('page')) e['f-page'] = ['একটি পাতা বাছাই করুন।', 'Choose a page.'];
  if (!form.querySelector('input[name=rating]:checked'))
    e['f-rating'] = ['১ থেকে ৫-এর মধ্যে একটি রেটিং বাছাই করুন।', 'Choose a rating from 1 to 5.'];
  const n = v('improve').length;
  if (n < 10)
    e['f-improve'] = n
      ? ['কমপক্ষে ১০ অক্ষর লিখুন (এখন ' + bnNum(n) + ')।', 'Write at least 10 characters (now ' + n + ').']
      : ['কী উন্নত করা উচিত তা লিখুন।', 'Tell us what to improve.'];
  const em = v('email');
  if (em && !emailOk(em))
    e['f-email'] = [
      'সঠিক ইমেইল ঠিকানা লিখুন, যেমন name@example.com।',
      'Enter a valid email address, like name@example.com.',
    ];
  return e;
}

export default function FeedbackPage() {
  const { t } = useLang();
  const f = useFormCheck(check);
  const [sent, setSent] = useState<string | null>(null);
  const thanksRef = useRef<HTMLHeadingElement>(null);
  /* where a summary link should move focus */
  const focus = (id: string) =>
    (id === 'f-rating'
      ? f.formRef.current?.querySelector<HTMLInputElement>('input[name=rating]')
      : document.getElementById(id)
    )?.focus();
  return (
    <Page
      id="feedback"
      description="শিক্ষা মডেল কলেজের ওয়েবসাইট সম্পর্কে আপনার মতামত দিন (প্রোটোটাইপ)"
      lead={
        <p className="lead">
          {t(
            'এই ওয়েবসাইটে কী ভালো লেগেছে আর কী কাজ করেনি তা আমাদের জানান। আপনার মতামত সাইটটিকে সবার জন্য আরও সহজ করতে সাহায্য করবে।',
            'Tell us what worked and what did not on this website. Your feedback helps us make it clearer and easier to use for everyone.',
          )}
        </p>
      }
    >
      <div className="callout" role="note">
        <T
          en={
            <>
              {'This form is for comments about the website. For a complaint about a college service, use the '}
              <a href="https://www.grs.gov.bd">grievance redress system (GRS)</a>
              {'; for questions, use '}
              <Link to="/contact">Contact</Link>.
            </>
          }
        >
          {'এই ফরম শুধু ওয়েবসাইট সম্পর্কে মতামতের জন্য। কলেজের কোনো সেবা নিয়ে অভিযোগ থাকলে '}
          <a href="https://www.grs.gov.bd">অভিযোগ প্রতিকার ব্যবস্থা (জিআরএস)</a>
          {' এবং প্রশ্নের জন্য '}
          <Link to="/contact">যোগাযোগ</Link>
          {' পাতা ব্যবহার করুন।'}
        </T>
      </div>
      <ErrorSummary errors={f.errors} summaryRef={f.summaryRef} focus={focus} />
      <form
        className="form"
        id="fform"
        noValidate
        ref={f.formRef}
        hidden={sent !== null}
        onInput={f.recheck}
        onChange={f.recheck}
        onSubmit={(e) => {
          if (!f.submit(e)) return;
          setSent(refNo('FB'));
          setTimeout(() => thanksRef.current?.focus());
        }}
      >
        <div className="field">
          <label htmlFor="f-page">
            <span>{t('কোন পাতা নিয়ে মতামত?', 'Which page is your feedback about?')}</span>{' '}
            <span className="req" aria-hidden="true">
              *
            </span>
          </label>
          <select id="f-page" aria-invalid={f.invalid('f-page')} name="page" required aria-describedby="f-page-err">
            <option value="">{t('পাতা বাছাই করুন', 'Choose a page')}</option>
            <option value="whole">{t('পুরো ওয়েবসাইট', 'The whole website')}</option>
            <option value="home">{t('প্রথম পাতা', 'Home')}</option>
            <option value="admission">{t('ভর্তি', 'Admission')}</option>
            <option value="notices">{t('নোটিশ', 'Notices')}</option>
            <option value="results">{t('ফলাফল', 'Results')}</option>
            <option value="downloads">{t('ফরম ডাউনলোড', 'Download forms')}</option>
            <option value="governance">
              {t('সুশাসনের পাতা (তথ্য অধিকার, জিআরএস, সেবা প্রতিশ্রুতি)', 'Governance pages (RTI, GRS, citizen charter)')}
            </option>
            <option value="other">{t('অন্য কোনো পাতা', 'Another page')}</option>
          </select>
          <FieldError id="f-page" errors={f.errors} />
        </div>
        <fieldset id="f-rating" aria-invalid={f.invalid('f-rating')} aria-describedby="f-rating-err">
          <legend>
            <span>{t('যা খুঁজছিলেন তা পাওয়া কতটা সহজ ছিল?', 'How easy was it to find what you needed?')}</span>{' '}
            <span className="req" aria-hidden="true">
              *
            </span>
          </legend>
          <div className="rating">
            <label>
              <input type="radio" name="rating" value="1" />
              <b>{t('১', '1')}</b>
              <span>{t('খুব কঠিন', 'Very hard')}</span>
            </label>
            <label>
              <input type="radio" name="rating" value="2" />
              <b>{t('২', '2')}</b>
              <span>{t('কঠিন', 'Hard')}</span>
            </label>
            <label>
              <input type="radio" name="rating" value="3" />
              <b>{t('৩', '3')}</b>
              <span>{t('মোটামুটি', 'Okay')}</span>
            </label>
            <label>
              <input type="radio" name="rating" value="4" />
              <b>{t('৪', '4')}</b>
              <span>{t('সহজ', 'Easy')}</span>
            </label>
            <label>
              <input type="radio" name="rating" value="5" />
              <b>{t('৫', '5')}</b>
              <span>{t('খুব সহজ', 'Very easy')}</span>
            </label>
          </div>
          <FieldError id="f-rating" errors={f.errors} />
        </fieldset>
        <div className="field">
          <label htmlFor="f-good">{t('কী ভালো কাজ করেছে? (ঐচ্ছিক)', 'What worked well? (optional)')}</label>
          <textarea id="f-good" name="good" maxLength={1000} />
        </div>
        <div className="field">
          <label htmlFor="f-improve">
            <span>{t('কী উন্নত করা উচিত?', 'What should we improve?')}</span>{' '}
            <span className="req" aria-hidden="true">
              *
            </span>
          </label>
          <textarea
            id="f-improve"
            aria-invalid={f.invalid('f-improve')}
            name="improve"
            maxLength={1000}
            aria-describedby="f-improve-hint f-improve-err"
          />
          <span className="hint" id="f-improve-hint">
            {t(
              'কমপক্ষে ১০ অক্ষর। কোনো ভাঙা লিংক বা অস্পষ্ট লেখা পেলে উল্লেখ করুন।',
              'At least 10 characters. Mention a broken link or confusing text if you found one.',
            )}
          </span>{' '}
          <FieldError id="f-improve" errors={f.errors} />
        </div>
        <div className="field">
          <label htmlFor="f-email">{t('উত্তর চাইলে ইমেইল (ঐচ্ছিক)', 'Email, if you want a reply (optional)')}</label>
          <input
            id="f-email"
            aria-invalid={f.invalid('f-email')}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            aria-describedby="f-email-err"
          />
          <FieldError id="f-email" errors={f.errors} />
        </div>
        <div>
          <button className="btn btn-primary" type="submit">
            {t('মতামত পাঠান', 'Send feedback')}
          </button>
        </div>
        <p className="hint">
          {t(
            'এই প্রোটোটাইপ আপনার মতামত কোথাও পাঠায় বা সংরক্ষণ করে না।',
            'This prototype does not send or store your feedback.',
          )}
        </p>
      </form>
      <div className="thanks" id="thanks" hidden={sent === null}>
        <h2 id="thanks-h" tabIndex={-1} ref={thanksRef}>
          {t('মতামতের জন্য ধন্যবাদ', 'Thank you for your feedback')}
        </h2>
        <p id="thanks-ref">
          {sent && (
            <T
              en={
                <>
                  Reference number: <b>{sent}</b>
                </>
              }
            >
              রেফারেন্স নম্বর: <b>{sent}</b>
            </T>
          )}
        </p>
        <p>
          {t(
            'ওয়েবসাইট টিম প্রতি সপ্তাহে মতামত পর্যালোচনা করে। (প্রোটোটাইপ: আসলে কিছু পাঠানো হয়নি।)',
            'The website team reviews feedback every week. (Prototype: nothing was actually sent.)',
          )}
        </p>
        <button
          className="btn btn-outline"
          type="button"
          id="again"
          onClick={() => {
            f.formRef.current?.reset();
            f.clear();
            setSent(null);
            setTimeout(() => document.getElementById('f-page')?.focus());
          }}
        >
          {t('আরও মতামত দিন', 'Give more feedback')}
        </button>
      </div>
    </Page>
  );
}
