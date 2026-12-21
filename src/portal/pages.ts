/* The portal's pages, who may open them, and the phones' tab bar. */
import type { Role } from './lib/session';
import type { IconName } from './components/Icon';

export type PageId = 'dashboard' | 'me' | 'students' | 'results' | 'notices' | 'fees' | 'income' | 'expense' | 'accounts';

export const PAGES: Record<PageId, { title: string; grp: string; icon: IconName; roles: Role[] }> = {
  dashboard: { title: 'Dashboard', grp: 'Overview', icon: 'dash', roles: ['admin', 'accountant', 'teacher'] },
  me: { title: 'My dashboard', grp: 'Overview', icon: 'me', roles: ['student'] },
  students: { title: 'Students', grp: 'Academic', icon: 'students', roles: ['admin', 'accountant', 'teacher'] },
  results: { title: 'Result sheet', grp: 'Academic', icon: 'results', roles: ['admin', 'teacher'] },
  notices: { title: 'Notices', grp: 'Academic', icon: 'notices', roles: ['admin', 'teacher'] },
  fees: { title: 'Fee collection', grp: 'Finance', icon: 'fees', roles: ['admin', 'accountant'] },
  income: { title: 'Income', grp: 'Finance', icon: 'income', roles: ['admin', 'accountant'] },
  expense: { title: 'Expense', grp: 'Finance', icon: 'expense', roles: ['admin', 'accountant'] },
  accounts: { title: 'Accounts', grp: 'Finance', icon: 'accounts', roles: ['admin', 'accountant'] },
};
export const PAGE_IDS = Object.keys(PAGES) as PageId[];

export function allowed(page: string, role: Role): page is PageId {
  return page in PAGES && PAGES[page as PageId].roles.includes(role);
}

/** phones: a bottom tab bar with the role's main pages; "More" opens the full menu */
export const TABS: Record<Role, PageId[]> = {
  admin: ['dashboard', 'students', 'fees', 'accounts'],
  accountant: ['dashboard', 'fees', 'expense', 'accounts'],
  teacher: ['dashboard', 'students', 'results', 'notices'],
  student: ['me'],
};
export const SHORT: Record<PageId, string> = { dashboard: 'Home', me: 'Home', students: 'Students', results: 'Results', notices: 'Notices', fees: 'Fees', income: 'Income', expense: 'Expense', accounts: 'Accounts' };
