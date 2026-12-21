import { useLocation } from 'react-router';
import { BY, PARENT, type PageInfo } from './pages';

/** The page the address points at, and the page it sits under (a notice under Notices). */
export function useCurrentPage(): { page: PageInfo | undefined; parent: PageInfo | undefined } {
  const path = useLocation().pathname.replace(/\/+$/, '') || '/';
  const id = path === '/' ? 'home' : path.startsWith('/notices/') ? 'notice' : path.slice(1);
  const page = BY[id];
  return { page, parent: PARENT[id] ? BY[PARENT[id]] : undefined };
}

export function isCurrent(id: string, page?: PageInfo, parent?: PageInfo): boolean {
  return id === page?.id || id === parent?.id;
}
