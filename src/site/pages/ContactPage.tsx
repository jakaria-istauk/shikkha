import { useRef, useState } from 'react';
import { bnNum, latinNum, T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { emailOk, ErrorSummary, FieldError, refNo, useFormCheck, type Errors } from '../form';

/* Contact form: checks fields in the browser and shows a thank-you note. Nothing is sent. */
function phoneOk(v: string) {
  v = latinNum(v)
    .replace(/[\s-]/g, '')
    .replace(/^\+?88/, '');
  return /^01[3-9]\d{8}$/.test(v);
}

function check(form: HTMLFormElement): Errors {
  const v = (name: string) => (form.elements.namedItem(name) as HTMLInputElement).value.trim();
  const e: Errors = {};
  if (v('name').length < 2) e['c-name'] = ['আপনার নাম লিখুন।', 'Enter your name.'];
  const ph = v('phone'),
    em = v('email');
  if (!ph && !em) e['c-phone'] = ['একটি মোবাইল নম্বর বা ইমেইল দিন।', 'Give a mobile number or an email.'];
  if (ph && !phoneOk(ph))
    e['c-phone'] = [
      'মোবাইল নম্বর ০১ দিয়ে শুরু ১১ অঙ্কের হতে হবে, যেমন ০১৭১২৩৪৫৬৭৮।',
      'The mobile number must be 11 digits starting with 01, like 01712345678.',
    ];
  if (em && !emailOk(em))
    e['c-email'] = [
      'সঠিক ইমেইল ঠিকানা লিখুন, যেমন name@example.com।',
      'Enter a valid email address, like name@example.com.',
    ];
  if (!v('subject')) e['c-subject'] = ['একটি বিষয় বাছাই করুন।', 'Choose a subject.'];
  const m = v('message').length;
  if (m < 20)
    e['c-msg'] = m
      ? [
          'বার্তা কমপক্ষে ২০ অক্ষরের হতে হবে (এখন ' + bnNum(m) + ')।',
          'The message must be at least 20 characters (now ' + m + ').',
        ]
      : ['আপনার বার্তা লিখুন।', 'Write your message.'];
  return e;
}

export default function ContactPage() {
  const { t } = useLang();
  const f = useFormCheck(check);
  const [sent, setSent] = useState<string | null>(null);
  const thanksRef = useRef<HTMLHeadingElement>(null);
  return (
    <Page
      id="contact"
      description="শিক্ষা মডেল কলেজের ঠিকানা, ফোন, ইমেইল, অফিস সময়, বিভাগীয় যোগাযোগ ও বার্তা পাঠানোর ফরম (প্রোটোটাইপ)"
      lead={
        <p className="lead">
          {t(
            'আমাদের কাছে আসুন, ফোন করুন বা লিখুন। অফিস দুই কর্মদিবসের মধ্যে বার্তার উত্তর দেয়।',
            'Visit, call or write to us. The office replies to messages within two working days.',
          )}
        </p>
      }
    >
      <div className="contact-top">
        <address className="box" style={{ fontStyle: 'normal' }}>
          <h2 style={{ margin: '0 0 8px', fontSize: '1.2rem', color: 'var(--green)' }}>
            {t('শিক্ষা মডেল কলেজ', 'Shikkha Model College')}
          </h2>
          <dl className="kv">
            <dt>{t('ঠিকানা', 'Address')}</dt>
            <dd>{t('রোড ৭, সেকশন ১২, পল্লবী, মিরপুর, ঢাকা-১২১৬', 'Road 7, Section 12, Pallabi, Mirpur, Dhaka-1216')}</dd>
            <dt>{t('অফিস ফোন', 'Office phone')}</dt>
            <dd>
              <a href="tel:+8801700000111">{t('০১৭০০-০০০১১১', '01700-000111')}</a>
            </dd>
            <dt>{t('ইমেইল', 'Email')}</dt>
            <dd>
              <a href="mailto:info@shikkhacollege.edu.bd">info@shikkhacollege.edu.bd</a>
            </dd>
            <dt>{t('অফিস সময়', 'Office hours')}</dt>
            <dd>
              {t(
                'শনিবার – বৃহস্পতিবার, সকাল ৯টা – বিকাল ৪টা (শুক্রবার ও সরকারি ছুটির দিন বন্ধ)',
                'Saturday – Thursday, 9:00 am – 4:00 pm (closed on Friday and public holidays)',
              )}
            </dd>
            <dt>{t('তথ্য কর্মকর্তা', 'Information officer (RTI)')}</dt>
            <dd>
              <span>{t('মোছাঃ নাসরিন আক্তার', 'Mst. Nasrin Akter')}</span>
              {' · '}
              <a href="tel:+8801700000222">{t('০১৭০০-০০০২২২', '01700-000222')}</a>
            </dd>
            <dt>{t('জিআরএস কর্মকর্তা', 'GRS focal point')}</dt>
            <dd>
              <span>{t('মোঃ রফিকুল ইসলাম', 'Md. Rafiqul Islam')}</span>
              {' · '}
              <a href="tel:+8801700000333">{t('০১৭০০-০০০৩৩৩', '01700-000333')}</a>
            </dd>
          </dl>
        </address>
        <div className="card map">
          <svg
            viewBox="0 0 400 220"
            role="img"
            aria-label={t('অবস্থান: রোড ৭, সেকশন ১২, পল্লবী, মিরপুর', 'Location: Road 7, Section 12, Pallabi, Mirpur')}
            preserveAspectRatio="xMidYMid slice"
          >
            <rect width="400" height="220" fill="#eef3f0" />
            <rect x="20" y="20" width="110" height="70" rx="4" fill="#d7e8de" />
            <rect x="250" y="130" width="120" height="70" rx="4" fill="#d7e8de" />
            <path d="M0 110H400M200 0V220M0 40L400 190" stroke="#fff" strokeWidth="14" />
            <path d="M0 110H400M200 0V220" stroke="#f3d38a" strokeWidth="6" />
            <path d="M90 0V220M310 0V220M0 170H400" stroke="#fff" strokeWidth="7" />
            <text x="210" y="16" fontSize="11" fill="#55625c">
              Pallabi Rd
            </text>
            <text x="8" y="104" fontSize="11" fill="#55625c">
              Road 7
            </text>
            <text x="30" y="60" fontSize="11" fill="#3d6b55">
              Park
            </text>
            <text x="262" y="168" fontSize="11" fill="#3d6b55">
              Playground
            </text>
            <g transform="translate(232 82)">
              <path d="M0 0c-12 0-20 9-20 19 0 14 20 33 20 33s20-19 20-33C20 9 12 0 0 0z" fill="#c8102e" />
              <circle cy="19" r="7" fill="#fff" />
            </g>
            <rect x="256" y="78" width="118" height="26" rx="6" fill="#fff" stroke="#dfe5e2" />
            <text x="315" y="95" fontSize="12" fontWeight="700" fill="#006a4e" textAnchor="middle">
              Shikkha Model College
            </text>
          </svg>
          <small>
            <a href="https://www.openstreetmap.org/#map=16/23.8250/90.3650">{t('ওপেনস্ট্রিটম্যাপ', 'OpenStreetMap')}</a>
            {' · '}
            <a href="https://maps.google.com/?q=Pallabi,+Mirpur,+Dhaka">{t('গুগল ম্যাপস', 'Google Maps')}</a>{' '}
            <span>{t('(নমুনা অবস্থান)', '(sample location)')}</span>
          </small>
        </div>
      </div>
      <section className="prose" style={{ maxWidth: 'none' }} aria-labelledby="h-dept">
        <h2 id="h-dept">{t('দপ্তর ও বিভাগীয় যোগাযোগ', 'Office and department contacts')}</h2>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>{t('দপ্তর', 'Office')}</th>
                <th>{t('দায়িত্বপ্রাপ্ত', 'Contact person')}</th>
                <th>{t('ফোন', 'Phone')}</th>
                <th>{t('ইমেইল', 'Email')}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{t('অধ্যক্ষের দপ্তর', "Principal's office")}</td>
                <td>{t('প্রফেসর মোঃ আব্দুল করিম', 'Prof. Md. Abdul Karim')}</td>
                <td>
                  <a href="tel:+8801700000101">{t('০১৭০০-০০০১০১', '01700-000101')}</a>
                </td>
                <td>
                  <a href="mailto:principal@shikkhacollege.edu.bd">principal@shikkhacollege.edu.bd</a>
                </td>
              </tr>
              <tr>
                <td>{t('ভর্তি ও একাডেমিক শাখা', 'Admission and academic office')}</td>
                <td>{t('মোঃ শফিকুল ইসলাম', 'Md. Shafiqul Islam')}</td>
                <td>
                  <a href="tel:+8801700000111">{t('০১৭০০-০০০১১১', '01700-000111')}</a>
                </td>
                <td>
                  <a href="mailto:admission@shikkhacollege.edu.bd">admission@shikkhacollege.edu.bd</a>
                </td>
              </tr>
              <tr>
                <td>{t('হিসাব শাখা', 'Accounts')}</td>
                <td>{t('মোঃ হাবিবুর রহমান', 'Md. Habibur Rahman')}</td>
                <td>
                  <a href="tel:+8801700000444">{t('০১৭০০-০০০৪৪৪', '01700-000444')}</a>
                </td>
                <td>
                  <a href="mailto:accounts@shikkhacollege.edu.bd">accounts@shikkhacollege.edu.bd</a>
                </td>
              </tr>
              <tr>
                <td>{t('পরীক্ষা শাখা', 'Examinations')}</td>
                <td>{t('মোছাঃ রোকসানা পারভীন, পরীক্ষা নিয়ন্ত্রক', 'Mst. Roksana Parvin, Controller of Exams')}</td>
                <td>
                  <a href="tel:+8801700000666">{t('০১৭০০-০০০৬৬৬', '01700-000666')}</a>
                </td>
                <td>
                  <a href="mailto:exam@shikkhacollege.edu.bd">exam@shikkhacollege.edu.bd</a>
                </td>
              </tr>
              <tr>
                <td>{t('গ্রন্থাগার', 'Library')}</td>
                <td>{t('মোঃ জসিম উদ্দিন, গ্রন্থাগারিক', 'Md. Jasim Uddin, Librarian')}</td>
                <td>
                  <a href="tel:+8801700000888">{t('০১৭০০-০০০৮৮৮', '01700-000888')}</a>
                </td>
                <td>
                  <a href="mailto:library@shikkhacollege.edu.bd">library@shikkhacollege.edu.bd</a>
                </td>
              </tr>
              <tr>
                <td>{t('তথ্য অধিকার', 'Information (RTI)')}</td>
                <td>{t('মোছাঃ নাসরিন আক্তার', 'Mst. Nasrin Akter')}</td>
                <td>
                  <a href="tel:+8801700000222">{t('০১৭০০-০০০২২২', '01700-000222')}</a>
                </td>
                <td>
                  <a href="mailto:rti@shikkhacollege.edu.bd">rti@shikkhacollege.edu.bd</a>
                </td>
              </tr>
              <tr>
                <td>{t('অভিযোগ প্রতিকার', 'Grievance (GRS)')}</td>
                <td>{t('মোঃ রফিকুল ইসলাম', 'Md. Rafiqul Islam')}</td>
                <td>
                  <a href="tel:+8801700000333">{t('০১৭০০-০০০৩৩৩', '01700-000333')}</a>
                </td>
                <td>
                  <a href="mailto:grs@shikkhacollege.edu.bd">grs@shikkhacollege.edu.bd</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section aria-labelledby="h-form">
        <h2 id="h-form" style={{ fontSize: '1.35rem', color: 'var(--green)', margin: '28px 0 6px' }}>
          {t('আমাদের বার্তা পাঠান', 'Send us a message')}
        </h2>
        <p className="hint" style={{ margin: '0 0 14px', color: 'var(--muted)' }}>
          {t(
            '* চিহ্নিত ঘর পূরণ আবশ্যক। উত্তর দেওয়ার জন্য একটি ফোন নম্বর বা ইমেইল ঠিকানা দিন। এই প্রোটোটাইপ আপনার বার্তা কোথাও পাঠায় না।',
            'Fields marked * are required. Give a phone number or an email address so we can reply. This prototype does not send your message anywhere.',
          )}
        </p>
        <ErrorSummary errors={f.errors} summaryRef={f.summaryRef} />
        <form
          className="form"
          id="cform"
          noValidate
          ref={f.formRef}
          hidden={sent !== null}
          onInput={f.recheck}
          onSubmit={(e) => {
            if (!f.submit(e)) return;
            setSent(refNo('PC'));
            setTimeout(() => thanksRef.current?.focus());
          }}
        >
          <div className="field">
            <label htmlFor="c-name">
              <span>{t('আপনার নাম', 'Your name')}</span>{' '}
              <span className="req" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id="c-name"
              aria-invalid={f.invalid('c-name')}
              name="name"
              autoComplete="name"
              required
              aria-describedby="c-name-err"
            />
            <FieldError id="c-name" errors={f.errors} />
          </div>
          <div className="row">
            <div className="field">
              <label htmlFor="c-phone">{t('মোবাইল নম্বর', 'Mobile number')}</label>
              <input
                id="c-phone"
                aria-invalid={f.invalid('c-phone')}
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="01XXXXXXXXX"
                aria-describedby="c-phone-hint c-phone-err"
              />
              <span className="hint" id="c-phone-hint">
                {t('০১ দিয়ে শুরু ১১ অঙ্কের নম্বর', '11 digits, starting with 01')}
              </span>{' '}
              <FieldError id="c-phone" errors={f.errors} />
            </div>
            <div className="field">
              <label htmlFor="c-email">{t('ইমেইল', 'Email')}</label>
              <input
                id="c-email"
                aria-invalid={f.invalid('c-email')}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                aria-describedby="c-email-err"
              />
              <FieldError id="c-email" errors={f.errors} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="c-subject">
              <span>{t('বিষয়', 'Subject')}</span>{' '}
              <span className="req" aria-hidden="true">
                *
              </span>
            </label>
            <select
              id="c-subject"
              aria-invalid={f.invalid('c-subject')}
              name="subject"
              required
              aria-describedby="c-subject-err"
            >
              <option value="">{t('বিষয় বাছাই করুন', 'Choose a subject')}</option>
              <option value="admission">{t('ভর্তি', 'Admission')}</option>
              <option value="fees">{t('ফি ও পরিশোধ', 'Fees and payments')}</option>
              <option value="exam">{t('পরীক্ষা ও ফলাফল', 'Exams and results')}</option>
              <option value="documents">{t('প্রশংসাপত্র, টিসি ও সনদ', 'Testimonial, TC and certificates')}</option>
              <option value="website">{t('এই ওয়েবসাইট', 'This website')}</option>
              <option value="other">{t('অন্যান্য', 'Other')}</option>
            </select>
            <FieldError id="c-subject" errors={f.errors} />
          </div>
          <div className="field">
            <label htmlFor="c-msg">
              <span>{t('বার্তা', 'Message')}</span>{' '}
              <span className="req" aria-hidden="true">
                *
              </span>
            </label>
            <textarea
              id="c-msg"
              aria-invalid={f.invalid('c-msg')}
              name="message"
              required
              maxLength={1000}
              aria-describedby="c-msg-hint c-msg-err"
            />
            <span className="hint" id="c-msg-hint">
              {t('কমপক্ষে ২০ অক্ষর।', 'At least 20 characters.')}
            </span>{' '}
            <FieldError id="c-msg" errors={f.errors} />
          </div>
          <div>
            <button className="btn btn-primary" type="submit">
              {t('বার্তা পাঠান', 'Send message')}
            </button>
          </div>
        </form>
        <div className="thanks" id="thanks" hidden={sent === null}>
          <h2 id="thanks-h" tabIndex={-1} ref={thanksRef}>
            {t('ধন্যবাদ, আপনার বার্তা গৃহীত হয়েছে', 'Thank you, your message is recorded')}
          </h2>
          <p id="thanks-ref">
            {sent && (
              <T
                en={
                  <>
                    Your reference number: <b>{sent}</b>. Quote it if you contact us about this message.
                  </>
                }
              >
                আপনার রেফারেন্স নম্বর: <b>{sent}</b>। পরে যোগাযোগের সময় এটি উল্লেখ করুন।
              </T>
            )}
          </p>
          <p>
            {t(
              'অফিস দুই কর্মদিবসের মধ্যে উত্তর দেবে। (প্রোটোটাইপ: আসলে কিছু পাঠানো হয়নি।)',
              'The office will reply within two working days. (Prototype: nothing was actually sent.)',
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
              setTimeout(() => document.getElementById('c-name')?.focus());
            }}
          >
            {t('আরেকটি বার্তা পাঠান', 'Send another message')}
          </button>
        </div>
      </section>
    </Page>
  );
}
