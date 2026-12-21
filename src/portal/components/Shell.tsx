/* The signed-in portal frame: side navigation (a drawer on phones), top bar with the page title
   and user, the page itself, the phones' tab bar, and the print area. */
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { clearSession } from '../lib/session';
import { PAGE_IDS, PAGES, SHORT, TABS, type PageId } from '../pages';
import { usePortal } from '../state';
import { Icon, MoreIcon } from './Icon';
import { asset } from '../../shared/base';

/* phones: each table cell carries its column name, so CSS can show rows as cards */
function useCardTables(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const c = ref.current; if (!c) return;
    function label(root: HTMLElement) {
      root.querySelectorAll('table').forEach((t) => {
        if (t.closest('.marks,.doc,#print-area')) return;
        const heads = Array.from(t.querySelectorAll('thead th')).map((th) => (th.textContent ?? '').trim());
        if (!heads.length) return;
        t.classList.add('cards');
        t.querySelectorAll<HTMLTableRowElement>('tbody tr, tfoot tr').forEach((tr) => {
          let col = 0;
          Array.from(tr.cells).forEach((td) => {
            if (!td.hasAttribute('data-label')) td.setAttribute('data-label', td.colSpan > 1 ? '' : heads[col] || '');
            col += td.colSpan || 1;
          });
        });
      });
    }
    let pending = false;
    const mo = new MutationObserver(() => {
      if (pending) return; pending = true;
      Promise.resolve().then(() => { pending = false; label(c); });
    });
    mo.observe(c, { childList: true, subtree: true });
    label(c);
    return () => mo.disconnect();
  }, [ref]);
}

export function Shell({ page, children, printDoc, toast }: { page: PageId; children: ReactNode; printDoc: ReactNode; toast: string | null }) {
  const { db, user, allowed, session, reset, toast: showToast } = usePortal();
  const [side, setSide] = useState(false);
  const sideRef = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const mainRef = useRef<HTMLElement>(null);
  useCardTables(mainRef);

  const info = PAGES[page];
  useEffect(() => {
    document.title = info.title + ' · Shikkha Model College portal';
    setSide(false);
    window.scrollTo(0, 0);
  }, [page, info.title]);

  /* opening the drawer focuses the current page's link; closing it returns focus to the button */
  const wasOpen = useRef(false);
  useEffect(() => {
    const s = sideRef.current; if (!s) return;
    if (side) {
      const cur = s.querySelector<HTMLElement>('a.nav[aria-current]') || s.querySelector<HTMLElement>('a.nav');
      cur?.focus();
    } else if (wasOpen.current && opener.current && document.activeElement && s.contains(document.activeElement)) opener.current.focus();
    wasOpen.current = side;
  }, [side]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setSide(false); };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, []);
  function toggle(e: React.MouseEvent<HTMLElement>) {
    if (!side) opener.current = e.currentTarget;
    setSide((o) => !o);
  }

  const groups: string[] = [];
  PAGE_IDS.forEach((k) => { if (allowed(k) && !groups.includes(PAGES[k].grp)) groups.push(PAGES[k].grp); });
  const initials = user.name.replace(/^(Prof\.|Md\.|Mst\.)\s*/g, '').replace(/^(Md\.|Mst\.)\s*/, '').split(' ').map((w) => w[0]).slice(0, 2).join('');
  const cur = (k: PageId) => (k === page ? 'page' : undefined);

  return (
    <>
      <a className="sr-only" href="#content">Skip to content</a>
      <div className="app">
        <aside className={'side' + (side ? ' open' : '')} id="side" aria-label="Portal navigation" ref={sideRef}>
          <a className="brand" href={asset("/")}><span className="logo" aria-hidden="true">শ</span><span><b>Shikkha Model College</b><small>Management portal</small></span></a>
          <nav>
            {groups.map((g) => (
              <Fragment key={g}>
                <div className="grp">{g}</div>
                {PAGE_IDS.filter((k) => allowed(k) && PAGES[k].grp === g).map((k) => (
                  <Link key={k} className="nav" to={'/' + k} aria-current={cur(k)} onClick={() => setSide(false)}>
                    <Icon name={PAGES[k].icon} />{PAGES[k].title}
                  </Link>
                ))}
              </Fragment>
            ))}
          </nav>
          <div className="foot">
            <div className="muted" style={{ color: '#9fbab0' }}>FY {db.fy} · sample data</div>
            <a href="#" id="reset" onClick={(e) => { e.preventDefault(); reset(); showToast('Demo data reset'); }}>Reset demo data</a>
            {' · '}
            <Link to="/login" id="logout" onClick={clearSession}>Log out</Link>
          </div>
        </aside>
        <div>
          <header className="top">
            <button className="burger" id="burger" aria-controls="side" aria-expanded={side} aria-label="Open menu" onClick={toggle}>☰</button>
            <h1 id="title"><span className="crumb">{info.grp}</span>{info.title}</h1>
            <div className="user">
              <span className="av" aria-hidden="true">{initials}</span>
              <div><b>{user.name}</b><small>{user.label}</small></div>
            </div>
          </header>
          <main className="content" id="content" tabIndex={-1} ref={mainRef}>{children}</main>
        </div>
      </div>
      <nav className="ptabs" aria-label="Quick navigation">
        <ul>
          {TABS[session.role].filter((k) => allowed(k)).map((k) => (
            <li key={k}><Link to={'/' + k} aria-current={cur(k)}><Icon name={PAGES[k].icon} /><span>{SHORT[k]}</span></Link></li>
          ))}
          <li>
            <button type="button" id="tab-more" aria-controls="side" aria-expanded={side} onClick={toggle}><MoreIcon /><span>More</span></button>
          </li>
        </ul>
      </nav>
      <div className="side-backdrop" id="sideback" hidden={!side} onClick={() => setSide(false)} />
      <div id="print-area" className="doc-wrap">{printDoc}</div>
      <div className="toast" id="toast" role="status" style={toast ? { display: 'block' } : undefined}>{toast}</div>
    </>
  );
}
