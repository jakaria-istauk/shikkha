import { Link } from 'react-router';
import { useLang } from '../../i18n/lang';
import { BY } from '../pages';
import { isCurrent, useCurrentPage } from '../current';

/** A link to a site page by id, named in the reader's language, marked when it is the current page. */
export function PageLink({ id, className }: { id: string; className?: string }) {
  const { t } = useLang();
  const { page, parent } = useCurrentPage();
  const p = BY[id];
  return (
    <Link to={p.path} className={className} aria-current={isCurrent(id, page, parent) ? 'page' : undefined}>
      {t(p.bn, p.en)}
    </Link>
  );
}
