import { useRef, useState } from 'react';
import { bnNum, T, useLang } from '../../i18n/lang';
import { Page } from '../components/Page';
import { asset } from '../../shared/base';

type Bi = [string, string];
interface Photo {
  src: string;
  alt: Bi;
  label: Bi;
}
interface Album {
  id: string;
  hid: string;
  title: Bi;
  text: Bi;
  photos: Photo[];
}

const ALBUMS: Album[] = [
  {
    id: 'victory-day',
    hid: 'h-vd',
    title: ['মহান বিজয় দিবস ২০২৫', 'Victory Day 2025'],
    text: [
      '১৬ ডিসেম্বর ২০২৫ · কলেজ ভবন আলোকসজ্জিত করা হয় এবং শিক্ষার্থীরা শহীদ মিনারে পুষ্পস্তবক অর্পণ করে।',
      '16 December 2025 · The college building was lit up and students placed wreaths at the Shaheed Minar.',
    ],
    photos: [
      {
        src: asset('/images/victory-day.jpg'),
        alt: ['বিজয় দিবসে আলোকসজ্জিত কলেজ ভবন', 'College building lit up for Victory Day'],
        label: ['রাতে আলোকসজ্জিত কলেজ ভবন', 'College building lit up at night'],
      },
      {
        src: asset('/images/campus.jpg'),
        alt: ['বিজয় দিবসের সকালে ক্যাম্পাস', 'Campus on the morning of Victory Day'],
        label: ['বিজয় দিবসের সকালে ক্যাম্পাস', 'Campus on the morning of Victory Day'],
      },
    ],
  },
  {
    id: 'science-fair',
    hid: 'h-sf',
    title: ['বিজ্ঞান মেলা ২০২৬', 'Science fair 2026'],
    text: [
      '২২ অক্টোবর ২০২৬ · একাদশ ও দ্বাদশ শ্রেণির শিক্ষার্থীদের ৩৪টি প্রকল্প; তিনটি প্রকল্প ঢাকা জেলা মেলার জন্য নির্বাচিত।',
      '22 October 2026 · 34 projects by Class XI and XII students; three were selected for the Dhaka district fair.',
    ],
    photos: [
      {
        src: asset('/images/sciencefair.jpg'),
        alt: [
          'বিজ্ঞান মেলায় নিজেদের প্রকল্প দেখাচ্ছে শিক্ষার্থীরা',
          'Students presenting their projects at the science fair',
        ],
        label: ['নিজেদের প্রকল্প উপস্থাপন করছে শিক্ষার্থীরা', 'Students presenting their projects'],
      },
      {
        src: asset('/images/lab.jpg'),
        alt: ['মেলার আগে রসায়ন গবেষণাগারে প্রস্তুতি', 'Getting ready in the chemistry lab before the fair'],
        label: ['রসায়ন গবেষণাগারে প্রস্তুতি', 'Getting ready in the chemistry lab'],
      },
    ],
  },
  {
    id: 'freshers',
    hid: 'h-fr',
    title: ['নবীনবরণ ২০২৬', "Freshers' reception 2026"],
    text: [
      '৩ আগস্ট ২০২৬ · ২০২৬–২৭ শিক্ষাবর্ষের একাদশ শ্রেণির শিক্ষার্থীদের বরণ অনুষ্ঠান।',
      '3 August 2026 · Welcome programme for Class XI students of session 2026–27.',
    ],
    photos: [
      {
        src: asset('/images/festival.jpg'),
        alt: [
          'নবীনবরণ অনুষ্ঠানে রঙিন ধোঁয়ার মাঝে শিক্ষার্থীরা',
          "Students at the freshers' celebration with coloured smoke",
        ],
        label: ['খেলার মাঠে উদযাপন', 'Celebration on the playground'],
      },
      {
        src: asset('/images/classroom.jpg'),
        alt: ['নবীন শিক্ষার্থীদের প্রথম ক্লাস', 'First class for new students'],
        label: ['নবীন শিক্ষার্থীদের প্রথম ক্লাস', 'First class for new students'],
      },
    ],
  },
  {
    id: 'campus',
    hid: 'h-ca',
    title: ['ক্যাম্পাস', 'Campus'],
    text: ['শ্রেণিকক্ষ, গবেষণাগার, গ্রন্থাগার ও খেলার মাঠ।', 'Classrooms, laboratories, library and playground.'],
    photos: [
      {
        src: asset('/images/campus.jpg'),
        alt: ['কলেজ ক্যাম্পাস ও খেলার মাঠ', 'College campus and playground'],
        label: ['ক্যাম্পাস ও খেলার মাঠ', 'Campus and playground'],
      },
      {
        src: asset('/images/library.jpg'),
        alt: ['কেন্দ্রীয় গ্রন্থাগারের পাঠকক্ষ', 'Central library reading room'],
        label: ['কেন্দ্রীয় গ্রন্থাগার', 'Central library'],
      },
      {
        src: asset('/images/classroom.jpg'),
        alt: ['মাল্টিমিডিয়া ক্লাসরুমে পাঠদান', 'Lesson in a multimedia classroom'],
        label: ['মাল্টিমিডিয়া ক্লাসরুম', 'Multimedia classroom'],
      },
      {
        src: asset('/images/lab.jpg'),
        alt: ['রসায়ন গবেষণাগার', 'Chemistry laboratory'],
        label: ['বিজ্ঞান গবেষণাগার', 'Science lab'],
      },
    ],
  },
];
const ALL = ALBUMS.flatMap((a) => a.photos);

export default function GalleryPage() {
  const { t } = useLang();
  /* photo viewer: Enter/Space or click opens, arrow keys move, Esc or Close returns focus to the thumbnail */
  const dlg = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [cur, setCur] = useState(0);
  const move = (d: number) => setCur((c) => (c + d + ALL.length) % ALL.length);
  const open = (i: number, btn: HTMLButtonElement) => {
    opener.current = btn;
    setCur(i);
    dlg.current?.showModal();
    closeRef.current?.focus();
  };
  const photo = ALL[cur];
  const count = cur + 1 + ' / ' + ALL.length;
  return (
    <Page
      id="gallery"
      description="শিক্ষা মডেল কলেজের অনুষ্ঠান ও ক্যাম্পাসের ছবি (প্রোটোটাইপ)"
      lead={
        <p className="lead">
          {t(
            'অনুষ্ঠান ও ক্যাম্পাস জীবনের ছবি। বড় করে দেখতে ছবিতে ক্লিক করুন; অ্যারো কী দিয়ে পরের ছবিতে যান।',
            'Photos from events and campus life. Select a photo to see it larger; use the arrow keys to move between photos.',
          )}
        </p>
      }
    >
      <div className="callout warn">
        <p style={{ margin: '0' }}>
          <T
            en={
              <>
                {'These are stock placeholder photos from Wikimedia Commons, not photos of the college. See the '}
                <a href={asset("/images/CREDITS.md")}>photo credits</a>.
              </>
            }
          >
            {'এগুলো উইকিমিডিয়া কমন্সের স্টক ছবি, কলেজের নিজস্ব ছবি নয়। '}
            <a href={asset("/images/CREDITS.md")}>ছবি কৃতজ্ঞতা</a>
            {' দেখুন।'}
          </T>
        </p>
      </div>
      <nav aria-label={t('অ্যালবাম', 'Albums')} style={{ marginBottom: '20px' }}>
        <a className="btn btn-outline" href="#victory-day">
          {t('বিজয় দিবস ২০২৫', 'Victory Day 2025')}
        </a>{' '}
        <a className="btn btn-outline" href="#science-fair">
          {t('বিজ্ঞান মেলা ২০২৬', 'Science fair 2026')}
        </a>{' '}
        <a className="btn btn-outline" href="#freshers">
          {t('নবীনবরণ', "Freshers' reception")}
        </a>{' '}
        <a className="btn btn-outline" href="#campus">
          {t('ক্যাম্পাস', 'Campus')}
        </a>
      </nav>
      {ALBUMS.map((a) => (
        <section className="album" id={a.id} aria-labelledby={a.hid} key={a.id}>
          <h2 id={a.hid}>{t(a.title[0], a.title[1])}</h2>
          <p>{t(a.text[0], a.text[1])}</p>
          <ul className="thumbs">
            {a.photos.map((p) => {
              const i = ALL.indexOf(p);
              return (
                <li key={i}>
                  <button type="button" className="thumb" onClick={(e) => open(i, e.currentTarget)}>
                    <img src={p.src} alt={t(p.alt[0], p.alt[1])} loading="lazy" />
                    <span>{t(p.label[0], p.label[1])}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <dialog
        className="lightbox"
        id="lb"
        aria-labelledby="lb-cap"
        ref={dlg}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            move(-1);
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            move(1);
          }
        }}
        onClick={(e) => {
          if (e.target === dlg.current) dlg.current?.close();
        }}
        onClose={() => opener.current?.focus()}
      >
        <img id="lb-img" src={photo.src} alt={t(photo.alt[0], photo.alt[1])} />
        <div className="lb-bar">
          <p>
            <span id="lb-cap">{t(photo.label[0], photo.label[1])}</span>
            <small id="lb-count">
              <T en={count}>{bnNum(count)}</T>
            </small>
          </p>
          <button type="button" id="lb-prev" aria-label={t('আগের ছবি', 'Previous photo')} onClick={() => move(-1)}>
            ‹
          </button>
          <button type="button" id="lb-next" aria-label={t('পরের ছবি', 'Next photo')} onClick={() => move(1)}>
            ›
          </button>
          <button type="button" id="lb-close" ref={closeRef} onClick={() => dlg.current?.close()}>
            {t('বন্ধ করুন', 'Close')}
          </button>
        </div>
      </dialog>
    </Page>
  );
}
