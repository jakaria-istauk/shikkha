/* "Want a portal like this?" note on every page of the site and the portal. It opens a WhatsApp
   chat with the developer, with a ready-made message in the reader's language. */
import './dev-contact.css';

const PHONE = '8801886160957';

const TEXT = {
  bn: {
    ask: 'এমন ওয়েবসাইট ও পোর্টাল চান?',
    cta: 'হোয়াটসঅ্যাপে ডেভেলপারকে লিখুন',
    short: 'এমন পোর্টাল চান?',
    label: 'এমন ওয়েবসাইট ও পোর্টাল বানাতে হোয়াটসঅ্যাপে ডেভেলপারকে লিখুন (হোয়াটসঅ্যাপ খুলবে)',
    message: 'হ্যালো! আমি শিক্ষা মডেল কলেজের ওয়েবসাইট ও ম্যানেজমেন্ট পোর্টালের ডেমো দেখেছি। আমার প্রতিষ্ঠানের জন্য এমন একটি ওয়েবসাইট ও পোর্টাল বানাতে চাই। বিস্তারিত জানাবেন?',
  },
  en: {
    ask: 'Want a website and portal like this?',
    cta: 'Message the developer on WhatsApp',
    short: 'Want a portal like this?',
    label: 'Message the developer on WhatsApp about a website and portal like this (opens WhatsApp)',
    message: "Hello! I saw the Shikkha Model College website and management portal demo. I'd like a website and portal like this for my institution. Could you share the details?",
  },
};

export function DevContact({ lang, app }: { lang: 'bn' | 'en'; app: 'site' | 'portal' }) {
  const t = TEXT[lang];
  return (
    <a className="dev-cta" data-app={app} href={'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(t.message)}
      target="_blank" rel="noopener" aria-label={t.label} lang={lang}>
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.2-.2-.4-.3Z" />
      </svg>
      <span className="dev-cta-text">
        <small>{t.ask}</small>
        <b>{t.cta}</b>
      </span>
      <span className="dev-cta-short">{t.short}</span>
    </a>
  );
}
