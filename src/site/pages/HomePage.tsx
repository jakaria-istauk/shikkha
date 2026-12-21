import { useState } from 'react';
import { Link } from 'react-router';
import { T, useLang } from '../../i18n/lang';
import { NoticeItem } from '../components/NoticeItem';
import { useDocumentTitle } from '../components/Page';
import { noticePath, published, title } from '../notices';
import { asset } from '../../shared/base';

export default function HomePage() {
  const { t } = useLang();
  const [paused, setPaused] = useState(false);
  const list = published();
  const top = list.slice(0, 3);
  const tick = (hidden: boolean) =>
    top.map((n) => (
      <li key={(hidden ? 'h' : '') + n.id} aria-hidden={hidden || undefined}>
        <Link to={noticePath(n)} tabIndex={hidden ? -1 : undefined}>
          {t(title(n).bn, title(n).en)}
        </Link>
      </li>
    ));
  useDocumentTitle(null, 'শিক্ষা মডেল কলেজের অফিসিয়াল ওয়েবসাইটের প্রোটোটাইপ (Prototype)');
  return (
    <>
      {/* Breaking notice ticker with pause (WCAG 2.2.2) */}
      <div className={'ticker' + (paused ? ' paused' : '')} id="ticker">
        <div className="wrap">
          <div className="label">{t('সর্বশেষ', 'Latest')}</div>
          <div className="track">
            <ul aria-live="off" id="ticker-list">
              {tick(false)}
              {tick(true)}
            </ul>
          </div>
          <button className="pause" type="button" id="pause" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
            {paused ? t('চালু', 'Play') : t('থামান', 'Pause')}
          </button>
        </div>
      </div>
      <div className="hero">
        <div className="wrap">
          <div>
            <h2>{t('মানসম্মত শিক্ষা, সুনাগরিক গঠন', 'Quality education, good citizenship')}</h2>
            <p>
              {t(
                'ঢাকা মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ড এবং জাতীয় বিশ্ববিদ্যালয়ের অধীনে উচ্চ মাধ্যমিক ও স্নাতক পর্যায়ের শিক্ষা।',
                'Higher secondary and degree level education under the Board of Intermediate and Secondary Education, Dhaka and the National University.',
              )}
            </p>
            <Link className="btn btn-light" to="/admission">
              {t('ভর্তি তথ্য', 'Admission information')}
            </Link>{' '}
            <Link className="btn btn-ghost" to="/notices">
              {t('সকল নোটিশ', 'All notices')}
            </Link>
          </div>
          <div className="hero-card" role="region" aria-labelledby="h-adm">
            <h3 id="h-adm">{t('একাদশ শ্রেণিতে ভর্তি ২০২৬-২৭', 'Class XI admission 2026-27')}</h3>
            <ol>
              <li>{t('xiclassadmission.gov.bd-এ অনলাইনে আবেদন', 'Apply online at xiclassadmission.gov.bd')}</li>
              <li>{t('মেধাতালিকা দেখে ভর্তি নিশ্চিত করুন', 'Check merit list and confirm admission')}</li>
              <li>{t('কলেজ অফিসে কাগজপত্র জমা দিন', 'Submit documents at the college office')}</li>
            </ol>
            <span className="deadline">
              {t('আসন: বিজ্ঞান ৩০০ · মানবিক ২০০ · ব্যবসায় ২৫০', 'Seats: Science 300 · Humanities 200 · Business 250')}
            </span>
          </div>
        </div>
      </div>
      <main id="main" tabIndex={-1}>
        <div className="wrap grid-main">
          <div>
            {/* e-services */}
            <section aria-labelledby="h-services">
              <div className="sec-title">
                <h2 id="h-services">{t('সেবাসমূহ', 'Services')}</h2>
              </div>
              <ul className="tiles">
                <li>
                  <Link className="card" to="/admission#online">
                    <span className="ic">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M12 3 2 8l10 5 10-5-10-5Z" />
                        <path d="M6 10v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
                      </svg>
                    </span>
                    <span>{t('অনলাইন ভর্তি', 'Online admission')}</span>
                  </Link>
                </li>
                <li>
                  <Link className="card" to="/results">
                    <span className="ic">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M9 11l3 3 8-8" />
                        <path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" />
                      </svg>
                    </span>
                    <span>{t('ফলাফল', 'Results')}</span>
                  </Link>
                </li>
                <li>
                  <Link className="card" to="/calendar">
                    <span className="ic">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <rect x="3" y="4" width="18" height="17" rx="2" />
                        <path d="M3 9h18M8 2v4M16 2v4" />
                      </svg>
                    </span>
                    <span>{t('একাডেমিক ক্যালেন্ডার', 'Academic calendar')}</span>
                  </Link>
                </li>
                <li>
                  <Link className="card" to="/routine">
                    <span className="ic">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                    </span>
                    <span>{t('ক্লাস রুটিন', 'Class routine')}</span>
                  </Link>
                </li>
                <li>
                  <Link className="card" to="/fees">
                    <span className="ic">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <rect x="2" y="5" width="20" height="14" rx="2" />
                        <path d="M2 10h20" />
                      </svg>
                    </span>
                    <span>{t('ফি পরিশোধ', 'Fee payment')}</span>
                  </Link>
                </li>
                <li>
                  <Link className="card" to="/downloads">
                    <span className="ic">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M12 3v12M7 10l5 5 5-5" />
                        <path d="M4 21h16" />
                      </svg>
                    </span>
                    <span>{t('ফরম ডাউনলোড', 'Download forms')}</span>
                  </Link>
                </li>
                <li>
                  <Link className="card" to="/teachers">
                    <span className="ic">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <circle cx="9" cy="8" r="3" />
                        <path d="M3 20c0-3 2.7-5 6-5s6 2 6 5" />
                        <circle cx="17" cy="9" r="2.5" />
                        <path d="M15.5 15c3 0 5.5 1.7 5.5 4.5" />
                      </svg>
                    </span>
                    <span>{t('শিক্ষকমণ্ডলী', 'Teachers')}</span>
                  </Link>
                </li>
                <li>
                  <Link className="card" to="/grs">
                    <span className="ic">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      </svg>
                    </span>
                    <span>{t('অভিযোগ (জিআরএস)', 'Complaint (GRS)')}</span>
                  </Link>
                </li>
              </ul>
            </section>
            {/* notice board */}
            <section id="notices" aria-labelledby="h-notices">
              <div className="sec-title">
                <h2 id="h-notices">{t('নোটিশ বোর্ড', 'Notice board')}</h2>
                <Link to="/notices">{t('সকল নোটিশ →', 'All notices →')}</Link>
              </div>
              <ul className="notices card" id="home-notices">
                {list.length ? (
                  list.slice(0, 5).map((n) => <NoticeItem key={n.id} n={n} />)
                ) : (
                  <li>
                    <T en="No notices right now.">এখন কোনো নোটিশ নেই।</T>
                  </li>
                )}
              </ul>
            </section>
            {/* principal */}
            <section id="principal" aria-labelledby="h-principal">
              <div className="sec-title">
                <h2 id="h-principal">{t('অধ্যক্ষের বাণী', 'Message from the Principal')}</h2>
              </div>
              <div className="card principal">
                <div className="avatar" style={{ padding: '0', border: '0', overflow: 'hidden' }}>
                  <svg
                    viewBox="0 0 150 200"
                    role="img"
                    aria-label={t('অধ্যক্ষের প্রতিকৃতি (চিত্রণ)', 'Principal portrait (illustration)')}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <rect width="150" height="200" fill="#dcebe5" />
                    <circle cx="75" cy="78" r="34" fill="#6b8f80" />
                    <path d="M15 200c0-42 27-68 60-68s60 26 60 68z" fill="#006a4e" />
                    <path d="M62 132l13 26 13-26z" fill="#fff" />
                  </svg>
                </div>
                <div>
                  <blockquote>
                    <p>
                      {t(
                        'শিক্ষার্থীদের দক্ষ, নৈতিক ও দেশপ্রেমিক নাগরিক হিসেবে গড়ে তোলাই আমাদের লক্ষ্য। শিক্ষক, অভিভাবক ও সমাজের সম্মিলিত প্রচেষ্টায় আমরা মানসম্মত শিক্ষা ও নিরাপদ ক্যাম্পাস নিশ্চিত করতে প্রতিশ্রুতিবদ্ধ।',
                        'Our aim is to build students into skilled, ethical and patriotic citizens. Together with teachers, guardians and the community, we are committed to quality education and a safe campus.',
                      )}
                    </p>
                  </blockquote>
                  <cite>
                    <span className="ph">{t('প্রফেসর মোঃ আব্দুল করিম', 'Prof. Md. Abdul Karim')}</span>
                  </cite>
                  <br />
                  <span style={{ color: 'var(--muted)' }}>
                    {t('অধ্যক্ষ, শিক্ষা মডেল কলেজ', 'Principal, Shikkha Model College')}
                  </span>
                  <br />
                  <Link to="/principal">{t('পূর্ণ বাণী পড়ুন →', 'Read full message →')}</Link>
                </div>
              </div>
            </section>
            {/* stats */}
            <section aria-labelledby="h-stats">
              <div className="sec-title">
                <h2 id="h-stats">{t('এক নজরে', 'At a glance')}</h2>
              </div>
              <ul className="stats">
                <li className="card">
                  <b className="ph">{t('২,৫০০+', '2,500+')}</b>
                  <span>{t('শিক্ষার্থী', 'Students')}</span>
                </li>
                <li className="card">
                  <b className="ph">{t('৮০+', '80+')}</b>
                  <span>{t('শিক্ষক', 'Teachers')}</span>
                </li>
                <li className="card">
                  <b className="ph">{t('১২', '12')}</b>
                  <span>{t('বিভাগ', 'Departments')}</span>
                </li>
                <li className="card">
                  <b className="ph">{t('৯৫%', '95%')}</b>
                  <span>{t('এইচএসসি পাসের হার ২০২৬', 'HSC pass rate 2026')}</span>
                </li>
              </ul>
            </section>
            {/* programs */}
            <section id="programs" aria-labelledby="h-programs">
              <div className="sec-title">
                <h2 id="h-programs">{t('একাডেমিক প্রোগ্রাম', 'Academic programs')}</h2>
                <Link to="/departments">{t('বিস্তারিত →', 'Details →')}</Link>
              </div>
              <div className="programs">
                <article className="card">
                  <h3>{t('উচ্চ মাধ্যমিক (এইচএসসি)', 'Higher Secondary (HSC)')}</h3>
                  <p>
                    {t(
                      'মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ড, ঢাকা',
                      'Board of Intermediate and Secondary Education, Dhaka',
                    )}
                  </p>
                  <ul>
                    <li>{t('বিজ্ঞান', 'Science')}</li>
                    <li>{t('মানবিক', 'Humanities')}</li>
                    <li>{t('ব্যবসায় শিক্ষা', 'Business Studies')}</li>
                  </ul>
                </article>
                <article className="card">
                  <h3>{t('ডিগ্রি (পাস)', 'Degree (Pass)')}</h3>
                  <p>{t('জাতীয় বিশ্ববিদ্যালয়, গাজীপুর', 'National University, Gazipur')}</p>
                  <ul>
                    <li>{t('বিএ', 'BA')}</li>
                    <li>{t('বিএসএস', 'BSS')}</li>
                    <li>{t('বিবিএস', 'BBS')}</li>
                    <li>{t('বিএসসি', 'BSc')}</li>
                  </ul>
                </article>
                <article className="card">
                  <h3>{t('অনার্স', 'Honours')}</h3>
                  <p>{t('জাতীয় বিশ্ববিদ্যালয়, গাজীপুর', 'National University, Gazipur')}</p>
                  <ul>
                    <li>{t('বাংলা', 'Bangla')}</li>
                    <li>{t('হিসাববিজ্ঞান', 'Accounting')}</li>
                    <li>{t('ব্যবস্থাপনা', 'Management')}</li>
                    <li>{t('রাষ্ট্রবিজ্ঞান', 'Political Science')}</li>
                  </ul>
                </article>
              </div>
            </section>
            {/* events */}
            <section aria-labelledby="h-events">
              <div className="sec-title">
                <h2 id="h-events">{t('সংবাদ ও অনুষ্ঠান', 'News & events')}</h2>
                <Link to="/gallery">{t('গ্যালারি →', 'Gallery →')}</Link>
              </div>
              <div className="events">
                <article className="card">
                  <img
                    src={asset("/images/victory-day.jpg")}
                    alt={t('আলোকসজ্জিত কলেজ ভবন', 'College building lit up at night')}
                    loading="lazy"
                  />
                  <div className="body">
                    <h3>
                      <Link to="/gallery#victory-day">
                        {t('আলোকসজ্জায় মহান বিজয় দিবস ২০২৫ উদযাপিত', 'Victory Day 2025 celebrated with lighting')}
                      </Link>
                    </h3>
                    <time dateTime="2025-12-16">{t('১৬ ডিসেম্বর ২০২৫', '16 Dec 2025')}</time>
                  </div>
                </article>
                <article className="card">
                  <img
                    src={asset("/images/sciencefair.jpg")}
                    alt={t(
                      'বিজ্ঞান মেলায় নিজেদের প্রকল্প দেখাচ্ছে শিক্ষার্থীরা',
                      'Students presenting their projects at the science fair',
                    )}
                    loading="lazy"
                  />
                  <div className="body">
                    <h3>
                      <Link to="/gallery#science-fair">{t('বিজ্ঞান মেলা ২০২৬ অনুষ্ঠিত', 'Science fair 2026 held')}</Link>
                    </h3>
                    <time dateTime="2026-10-22">{t('২২ অক্টোবর ২০২৬', '22 Oct 2026')}</time>
                  </div>
                </article>
                <article className="card">
                  <img
                    src={asset("/images/festival.jpg")}
                    alt={t(
                      'নবীনবরণ অনুষ্ঠানে রঙিন ধোঁয়ার মাঝে শিক্ষার্থীরা',
                      "Students at the freshers' celebration with coloured smoke",
                    )}
                    loading="lazy"
                  />
                  <div className="body">
                    <h3>
                      <Link to="/gallery#freshers">
                        {t('নবীন শিক্ষার্থীদের বরণ উৎসব', "Freshers' reception for new students")}
                      </Link>
                    </h3>
                    <time dateTime="2026-08-03">{t('৩ আগস্ট ২০২৬', '3 Aug 2026')}</time>
                  </div>
                </article>
              </div>
            </section>
            {/* gallery */}
            <section aria-labelledby="h-gallery">
              <div className="sec-title">
                <h2 id="h-gallery">{t('ক্যাম্পাস জীবন', 'Campus life')}</h2>
                <Link to="/gallery">{t('ফটো গ্যালারি →', 'Photo gallery →')}</Link>
              </div>
              <ul className="gallery">
                <li>
                  <figure>
                    <img
                      src={asset("/images/classroom.jpg")}
                      alt={t('মাল্টিমিডিয়া ক্লাসরুমে পাঠদান', 'Lesson in a multimedia classroom')}
                      loading="lazy"
                    />
                    <figcaption>{t('মাল্টিমিডিয়া ক্লাসরুম', 'Multimedia classroom')}</figcaption>
                  </figure>
                </li>
                <li>
                  <figure>
                    <img src={asset("/images/lab.jpg")} alt={t('রসায়ন গবেষণাগার', 'Chemistry laboratory')} loading="lazy" />
                    <figcaption>{t('বিজ্ঞান গবেষণাগার', 'Science lab')}</figcaption>
                  </figure>
                </li>
                <li>
                  <figure>
                    <img
                      src={asset("/images/library.jpg")}
                      alt={t('কেন্দ্রীয় গ্রন্থাগারের পাঠকক্ষ', 'Central library reading room')}
                      loading="lazy"
                    />
                    <figcaption>{t('কেন্দ্রীয় গ্রন্থাগার', 'Central library')}</figcaption>
                  </figure>
                </li>
                <li>
                  <figure>
                    <img
                      src={asset("/images/campus.jpg")}
                      alt={t('কলেজ ক্যাম্পাস ও খেলার মাঠ', 'College campus and playground')}
                      loading="lazy"
                    />
                    <figcaption>{t('ক্যাম্পাস ও খেলার মাঠ', 'Campus & playground')}</figcaption>
                  </figure>
                </li>
              </ul>
            </section>
            {/* contact */}
            <section id="contact" aria-labelledby="h-contact">
              <div className="sec-title">
                <h2 id="h-contact">{t('যোগাযোগ', 'Contact')}</h2>
              </div>
              <div className="contact">
                <address className="card" style={{ fontStyle: 'normal' }}>
                  <strong>{t('শিক্ষা মডেল কলেজ', 'Shikkha Model College')}</strong>
                  <br />
                  <span className="ph">
                    {t('রোড ৭, সেকশন ১২, পল্লবী, মিরপুর, ঢাকা-১২১৬', 'Road 7, Section 12, Pallabi, Mirpur, Dhaka-1216')}
                  </span>
                  <br />
                  <span>{t('ফোন:', 'Phone:')}</span>{' '}
                  <a className="ph" href="tel:+8801700000111">
                    {t('০১৭০০-০০০১১১', '01700-000111')}
                  </a>
                  <br />
                  <span>{t('ইমেইল:', 'Email:')}</span>{' '}
                  <a className="ph" href="mailto:info@shikkhacollege.edu.bd">
                    info@shikkhacollege.edu.bd
                  </a>
                  <br />
                  <span>
                    {t('অফিস সময়: শনি–বৃহস্পতি, সকাল ৯টা – বিকাল ৪টা', 'Office hours: Sat–Thu, 9:00 am – 4:00 pm')}
                  </span>
                </address>
                <div className="card map">
                  <svg
                    viewBox="0 0 400 220"
                    role="img"
                    aria-label={t(
                      'অবস্থান: রোড ৭, সেকশন ১২, পল্লবী, মিরপুর',
                      'Location: Road 7, Section 12, Pallabi, Mirpur',
                    )}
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
                    <a href="https://www.openstreetmap.org/#map=16/23.8250/90.3650">
                      {t('ওপেনস্ট্রিটম্যাপ', 'OpenStreetMap')}
                    </a>
                    {' · '}
                    <a href="https://maps.google.com/?q=Pallabi,+Mirpur,+Dhaka">{t('গুগল ম্যাপস', 'Google Maps')}</a>{' '}
                    <span>{t('(নমুনা অবস্থান)', '(sample location)')}</span>
                  </small>
                </div>
              </div>
            </section>
          </div>
          {/* sidebar */}
          <aside aria-label={t('পার্শ্ব তথ্য', 'Side information')}>
            <div className="card" id="rti">
              <h2>{t('দায়িত্বপ্রাপ্ত তথ্য কর্মকর্তা', 'Information officer (RTI)')}</h2>
              <div className="side-body officer">
                <dl>
                  <dt>{t('নাম', 'Name')}</dt>
                  <dd className="ph">{t('মোছাঃ নাসরিন আক্তার', 'Mst. Nasrin Akter')}</dd>
                  <dt>{t('পদবি', 'Title')}</dt>
                  <dd className="ph">{t('সহকারী অধ্যাপক, বাংলা', 'Assistant Professor, Bangla')}</dd>
                  <dt>{t('ফোন', 'Phone')}</dt>
                  <dd className="ph">{t('০১৭০০-০০০২২২', '01700-000222')}</dd>
                  <dt>{t('ইমেইল', 'Email')}</dt>
                  <dd className="ph">rti@shikkhacollege.edu.bd</dd>
                </dl>
                <p style={{ margin: '10px 0 0' }}>
                  <Link to="/rti">{t('তথ্য প্রাপ্তির আবেদন ফরম →', 'RTI application form →')}</Link>
                </p>
              </div>
            </div>
            <div className="card">
              <h2>{t('অভিযোগ প্রতিকার ব্যবস্থা', 'Grievance redress (GRS)')}</h2>
              <div className="side-body officer">
                <dl>
                  <dt>{t('অনিক কর্মকর্তা', 'Focal point')}</dt>
                  <dd className="ph">{t('মোঃ রফিকুল ইসলাম', 'Md. Rafiqul Islam')}</dd>
                  <dt>{t('ফোন', 'Phone')}</dt>
                  <dd className="ph">{t('০১৭০০-০০০৩৩৩', '01700-000333')}</dd>
                </dl>
                <p style={{ margin: '10px 0 0' }}>
                  <a href="https://www.grs.gov.bd">
                    {t('grs.gov.bd-এ অনলাইনে অভিযোগ →', 'Submit online at grs.gov.bd →')}
                  </a>
                </p>
              </div>
            </div>
            <div className="card">
              <h2>{t('গুরুত্বপূর্ণ লিংক', 'Important links')}</h2>
              <div className="side-body">
                <ul className="links">
                  <li>
                    <a href="https://moedu.gov.bd">{t('শিক্ষা মন্ত্রণালয়', 'Ministry of Education')}</a>
                  </li>
                  <li>
                    <a href="https://dshe.gov.bd">
                      {t('মাধ্যমিক ও উচ্চ শিক্ষা অধিদপ্তর', 'Directorate of Secondary & Higher Education')}
                    </a>
                  </li>
                  <li>
                    <a href="https://dhakaeducationboard.gov.bd">{t('ঢাকা শিক্ষা বোর্ড', 'Dhaka Education Board')}</a>
                  </li>
                  <li>
                    <a href="https://www.nu.ac.bd">{t('জাতীয় বিশ্ববিদ্যালয়', 'National University')}</a>
                  </li>
                  <li>
                    <a href="https://www.banbeis.gov.bd">{t('ব্যানবেইস', 'BANBEIS')}</a>
                  </li>
                  <li>
                    <a href="https://xiclassadmission.gov.bd">
                      {t('একাদশ শ্রেণিতে অনলাইন ভর্তি', 'Class XI online admission')}
                    </a>
                  </li>
                  <li>
                    <a href="https://bangladesh.gov.bd">
                      {t('বাংলাদেশ জাতীয় তথ্য বাতায়ন', 'Bangladesh National Portal')}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="card">
              <h2>{t('জরুরি হটলাইন', 'Emergency hotlines')}</h2>
              <div className="hotline">
                <a href="tel:999">
                  <b>{t('৯৯৯', '999')}</b>
                  <small>{t('জরুরি সেবা', 'Emergency')}</small>
                </a>{' '}
                <a href="tel:333">
                  <b>{t('৩৩৩', '333')}</b>
                  <small>{t('সরকারি তথ্য ও সেবা', 'Govt information')}</small>
                </a>{' '}
                <a href="tel:109">
                  <b>{t('১০৯', '109')}</b>
                  <small>{t('নারী ও শিশু নির্যাতন প্রতিরোধ', 'Violence against women & children')}</small>
                </a>{' '}
                <a href="tel:1098">
                  <b>{t('১০৯৮', '1098')}</b>
                  <small>{t('শিশু সহায়তা', 'Child helpline')}</small>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
}
