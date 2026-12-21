/* Shared header: prototype note, top bar with accessibility tools, masthead with search, main
   menu (a full-screen drawer on phones) and the phones' bottom tab bar. */
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { T, useLang } from '../../i18n/lang';
import { BY, GROUPS, MENU, PAGES, type Group } from '../pages';
import { isCurrent, useCurrentPage } from '../current';
import { useDisplay } from '../display';
import { Icon, type IconName } from './Icon';
import { PageLink } from './PageLink';
import { asset } from '../../shared/base';

function SizeButtons() {
  const { t } = useLang();
  const { resize } = useDisplay();
  return (
    <>
      <button type="button" onClick={() => resize(-1)} aria-label={t('লেখা ছোট করুন', 'Decrease text size')}>অ-</button>
      <button type="button" onClick={() => resize(0)} aria-label={t('স্বাভাবিক লেখা', 'Default text size')}>অ</button>
      <button type="button" onClick={() => resize(1)} aria-label={t('লেখা বড় করুন', 'Increase text size')}>অ+</button>
    </>
  );
}

function ContrastButton({ id }: { id?: string }) {
  const { contrast, toggleContrast } = useDisplay();
  return (
    <button type="button" id={id} aria-pressed={contrast} onClick={toggleContrast}>
      <T en="High contrast">উচ্চ কনট্রাস্ট</T>
    </button>
  );
}

function LangButton({ short, id }: { short?: boolean; id?: string }) {
  const { en, setLang } = useLang();
  const label = short ? (en ? 'বাং' : 'EN') : en ? 'বাংলা' : 'English';
  return (
    <button type="button" id={id} className={short ? 'ab-btn ab-lang' : undefined} lang={en ? 'bn' : 'en'}
      aria-label={en ? 'বাংলায় দেখুন' : 'Switch to English'} onClick={() => setLang(en ? 'bn' : 'en')}>
      {label}
    </button>
  );
}

function Today() {
  const { en } = useLang();
  const d = new Date();
  return (
    <time id="today" dateTime={d.toISOString().slice(0, 10)}>
      {d.toLocaleDateString(en ? 'en-GB' : 'bn-BD', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
    </time>
  );
}

export function Header() {
  const { t } = useLang();
  const { page, parent } = useCurrentPage();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [openSub, setOpenSub] = useState<Group | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState(page?.id === 'search' ? params.get('q') ?? '' : '');
  const navRef = useRef<HTMLElement>(null);
  const tabMenuRef = useRef<HTMLButtonElement>(null);
  const qRef = useRef<HTMLInputElement>(null);
  const firstDrawer = useRef(true);
  const isHome = page?.id === 'home';

  /* close menus when the page changes */
  useEffect(() => { setOpenSub(null); setMenuOpen(false); setDrawer(false); setSearchOpen(false); }, [page?.id, parent?.id]);
  useEffect(() => { if (page?.id === 'search') setQ(params.get('q') ?? ''); }, [page?.id, params]);

  /* any click outside a submenu, or Escape, closes it */
  useEffect(() => {
    const click = () => setOpenSub(null);
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const open = document.querySelector<HTMLButtonElement>('.menu>li>button[aria-expanded="true"]');
      setOpenSub(null);
      open?.focus();
    };
    document.addEventListener('click', click);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('click', click); document.removeEventListener('keydown', key); };
  }, []);

  /* phones: the drawer makes the rest of the page inert while it is open */
  useEffect(() => {
    const nav = navRef.current;
    document.body.classList.toggle('drawer-open', drawer);
    const root = document.getElementById('root');
    if (root) Array.from(root.children).forEach((el) => { if (el !== nav) (el as HTMLElement).inert = drawer; });
    if (firstDrawer.current) { firstDrawer.current = false; return; }
    if (drawer) nav?.querySelector<HTMLButtonElement>('.drawer-close')?.focus();
    else tabMenuRef.current?.focus();
  }, [drawer]);
  useEffect(() => {
    const phone = window.matchMedia('(max-width: 760px)');
    const change = (m: MediaQueryListEvent) => { if (!m.matches) setDrawer(false); };
    phone.addEventListener('change', change);
    return () => phone.removeEventListener('change', change);
  }, []);
  useEffect(() => { if (searchOpen) qRef.current?.focus(); }, [searchOpen]);

  function search(e: FormEvent) {
    e.preventDefault();
    if (q.trim()) navigate('/search?q=' + encodeURIComponent(q.trim()));
  }

  function tab(id: string, icon: IconName) {
    const p = BY[id];
    return (
      <li key={id}>
        <Link to={p.path} aria-current={isCurrent(id, page, parent) ? 'page' : undefined}>
          <Icon name={icon} /><span>{t(p.bn, p.en)}</span>
        </Link>
      </li>
    );
  }

  const brandName = t('শিক্ষা মডেল কলেজ', 'Shikkha Model College');

  return (
    <>
      <a className="skip" href="#main"><T en="Skip to main content">মূল বিষয়বস্তুতে যান</T></a>
      <div className="proto" role="note"><T en="Prototype with sample data and stock photos — not the official website.">প্রোটোটাইপ — নমুনা তথ্য ও স্টক ছবি ব্যবহৃত; এটি অফিসিয়াল ওয়েবসাইট নয়।</T></div>
      <div className="topbar">
        <div className="wrap">
          <div><T en="Today:">আজ:</T> <Today /></div>
          <div className="tools" role="group" aria-label={t('অ্যাক্সেসিবিলিটি সরঞ্জাম', 'Accessibility tools')}>
            <SizeButtons />
            <span className="sep" aria-hidden="true" />
            <ContrastButton id="contrast" />
            <span className="sep" aria-hidden="true" />
            <a href={asset("/portal/login")} className="portal-link"><T en="Staff &amp; student portal">পোর্টাল লগইন</T></a>
            <span className="sep" aria-hidden="true" />
            <LangButton id="lang" />
          </div>
        </div>
      </div>
      <header className="masthead">
        <div className="wrap">
          <Link className="brand" to="/">
            <div className="logo" aria-hidden="true">শ</div>
            <div>
              {isHome ? <h1 className="brand-name">{brandName}</h1> : <p className="brand-name">{brandName}</p>}
              <p>
                <T en="Pallabi, Mirpur, Dhaka-1216">পল্লবী, মিরপুর, ঢাকা-১২১৬</T> · <T en="EIIN:">ইআইআইএন:</T>{' '}
                <span className="ph"><T en="108742">১০৮৭৪২</T></span> · <T en="Est.">স্থাপিত:</T> <span className="ph"><T en="1995">১৯৯৫</T></span>
              </p>
            </div>
          </Link>
          <div className="appbar-actions">
            <button type="button" className="ab-btn" id="ab-search" aria-expanded={searchOpen} aria-controls="site-search"
              aria-label={t('খুঁজুন', 'Search')} onClick={() => setSearchOpen((o) => !o)}>
              <Icon name="search" />
            </button>
            <LangButton short />
          </div>
          <form className={'search' + (searchOpen ? ' open' : '')} id="site-search" role="search" action="/search" method="get" onSubmit={search}>
            <label htmlFor="q" className="sr-only"><T en="Search the site">সাইটে খুঁজুন</T></label>
            <input id="q" name="q" type="search" required placeholder={t('খুঁজুন…', 'Search…')} ref={qRef} value={q} onChange={(e) => setQ(e.target.value)} />
            <button type="submit"><T en="Search">খুঁজুন</T></button>
          </form>
        </div>
      </header>
      <nav className={'site-nav' + (drawer ? ' open' : '')} id="site-nav" aria-label={t('প্রধান মেনু', 'Main menu')} ref={navRef}
        onKeyDown={(e) => { if (e.key === 'Escape' && drawer && !openSub) { e.stopPropagation(); setDrawer(false); } }}>
        <div className="wrap">
          <div className="drawer-head">
            <span className="drawer-title"><T en="Menu">মেনু</T></span>
            <button type="button" className="ab-btn drawer-close" aria-label={t('মেনু বন্ধ করুন', 'Close menu')} onClick={() => setDrawer(false)}>
              <Icon name="close" />
            </button>
          </div>
          <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="menu" onClick={() => setMenuOpen((o) => !o)}>
            <T en="☰ Menu">☰ মেনু</T>
          </button>
          <ul className={'menu' + (menuOpen ? ' open' : '')} id="menu">
            {MENU.map((m) => {
              if (BY[m]) return <li key={m}><PageLink id={m} /></li>;
              const g = m as Group;
              const here = page?.grp === g || parent?.grp === g;
              return (
                <li key={g}>
                  <button type="button" aria-expanded={openSub === g} aria-controls={'m-' + g} className={here ? 'has-current' : undefined}
                    onClick={(e) => { e.stopPropagation(); setOpenSub((o) => (o === g ? null : g)); }}>
                    {t(GROUPS[g][0], GROUPS[g][1])}
                  </button>
                  <ul className={'sub' + (openSub === g ? ' open' : '')} id={'m-' + g}>
                    {PAGES.filter((p) => p.grp === g).map((p) => <li key={p.id}><PageLink id={p.id} /></li>)}
                  </ul>
                </li>
              );
            })}
          </ul>
          <div className="drawer-tools">
            <p className="drawer-label"><T en="Text size &amp; display">লেখার আকার ও প্রদর্শন</T></p>
            <div className="tools" role="group" aria-label={t('অ্যাক্সেসিবিলিটি সরঞ্জাম', 'Accessibility tools')}>
              <SizeButtons />
              <ContrastButton />
            </div>
            <a href={asset("/portal/login")} className="portal-link"><T en="Staff &amp; student portal">পোর্টাল লগইন</T></a>
          </div>
        </div>
      </nav>
      <nav className="tabbar" aria-label={t('দ্রুত নেভিগেশন', 'Quick navigation')}>
        <ul>
          {tab('home', 'home')}{tab('notices', 'notices')}{tab('results', 'results')}{tab('admission', 'admission')}
          <li>
            <button type="button" className="tab-menu" aria-expanded={drawer} aria-controls="site-nav" ref={tabMenuRef} onClick={() => setDrawer(true)}>
              <Icon name="menu" /><span><T en="Menu">মেনু</T></span>
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
