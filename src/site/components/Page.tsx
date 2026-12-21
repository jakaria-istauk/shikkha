/* Frame of an inner page: breadcrumb, title, lead text, the page body and the section menu. */
import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router';
import { T, useLang } from '../../i18n/lang';
import { BY, COLLEGE, GROUPS, PAGES } from '../pages';
import { PageLink } from './PageLink';

interface Props {
  id: string;
  children?: ReactNode;
  /** the lead paragraph shown under the title */
  lead?: ReactNode;
  /** replaces the page's name in the title and breadcrumb (a notice's own title) */
  title?: { bn: string; en: string };
  /** meta description */
  description?: string;
  /** hide the section menu */
  noSide?: boolean;
}

/** Sets the document title and meta description. */
export function useDocumentTitle(name: { bn: string; en: string } | null, description?: string) {
  const { en } = useLang();
  useEffect(() => {
    document.title = name ? (en ? name.en : name.bn) + ' | ' + (en ? COLLEGE.en : COLLEGE.bn) : en ? COLLEGE.en : COLLEGE.bn + ' | ' + COLLEGE.en;
  }, [name?.bn, name?.en, en]);
  useEffect(() => {
    if (description === undefined) return;
    let m = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m); }
    m.content = description;
  }, [description]);
}

export function Page({ id, children, lead, title, description, noSide }: Props) {
  const { t } = useLang();
  const page = BY[id];
  const parent = id === 'notice' ? BY.notices : undefined;
  const name = title ?? { bn: page.bn, en: page.en };
  useDocumentTitle(name, description);
  const grp = page.grp || parent?.grp || '';
  const side = grp && !noSide ? PAGES.filter((p) => p.grp === grp) : null;
  return (
    <main id="main" tabIndex={-1} className="inner">
      <div className="page-head">
        <div className="wrap">
          <nav className="crumbs" aria-label={t('অবস্থান', 'Breadcrumb')}>
            <ol>
              <li><Link to="/"><T en="Home">প্রথম পাতা</T></Link></li>
              {grp && <li>{t(GROUPS[grp][0], GROUPS[grp][1])}</li>}
              {parent && <li><PageLink id={parent.id} /></li>}
              <li aria-current="page" id="crumb-cur">{t(name.bn, name.en)}</li>
            </ol>
          </nav>
          <h1 id="page-title">{t(name.bn, name.en)}</h1>
          {lead}
        </div>
      </div>
      <div className={'wrap page-grid' + (side ? '' : ' full')}>
        <div className="page-body">{children}</div>
        {side && (
          <aside className="side-nav card" aria-labelledby="side-h">
            <h2 id="side-h">{t(GROUPS[grp as keyof typeof GROUPS][0], GROUPS[grp as keyof typeof GROUPS][1])}</h2>
            <ul>{side.map((p) => <li key={p.id}><PageLink id={p.id} /></li>)}</ul>
          </aside>
        )}
      </div>
    </main>
  );
}
