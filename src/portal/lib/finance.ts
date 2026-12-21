/* Money: balances, monthly totals, tuition dues and new transactions. */
import type { DB } from '../../data/store';
import type { Account, Student, Txn } from '../../data/types';
import { fyMonth, pad } from './format';

export const ACCOUNTS: Account[] = ['Cash', 'Bank', 'Mobile'];
export const ACCT: Record<Account, string> = { Cash: 'Cash in hand', Bank: 'Sonali Bank, Pallabi branch', Mobile: 'bKash / Nagad merchant' };
export const ACCT_SHORT: Record<Account, string> = { Cash: 'Cash', Bank: 'Bank', Mobile: 'bKash/Nagad' };
export const INC_HEADS = ['Tuition fee', 'Admission fee', 'Session charge', 'Exam fee', 'Form fill-up', 'Govt. grant', 'Other income'];
export const EXP_HEADS = ['Salary', 'Utilities', 'Maintenance', 'Exam expenses', 'Board fees', 'Stationery & printing', 'Events', 'Other expense'];

/** income always counts; expenses and contras only once approved */
export function counted(t: Txn): boolean { return t.type === 'income' || t.status === 'Approved'; }

/* Contra vouchers (type "contra") move money from one of the college's accounts to another.
   They change both accounts' balances but are neither income nor expense. */
export function flow(t: Txn, acc: Account): number {
  if (t.type === 'contra') return t.to === acc ? t.amount : t.from === acc ? -t.amount : 0;
  return t.account !== acc ? 0 : t.type === 'income' ? t.amount : -t.amount;
}

export interface Balance { opening: number; inc: number; exp: number; tin: number; tout: number; closing: number }

export function balances(db: DB): Record<Account, Balance> {
  const b = {} as Record<Account, Balance>;
  (Object.keys(db.opening) as Account[]).forEach((k) => { b[k] = { opening: db.opening[k], inc: 0, exp: 0, tin: 0, tout: 0, closing: 0 }; });
  db.txns.forEach((t) => {
    if (!counted(t)) return;
    if (t.type === 'contra') { b[t.from!].tout += t.amount; b[t.to!].tin += t.amount; }
    else b[t.account!][t.type === 'income' ? 'inc' : 'exp'] += t.amount;
  });
  (Object.keys(b) as Account[]).forEach((k) => { b[k].closing = b[k].opening + b[k].inc - b[k].exp + b[k].tin - b[k].tout; });
  return b;
}

/** income and expense per fiscal month, July to December */
export function monthly(db: DB): { inc: number[]; exp: number[] } {
  const inc = [0, 0, 0, 0, 0, 0], exp = [0, 0, 0, 0, 0, 0];
  db.txns.forEach((t) => {
    if (!counted(t) || t.type === 'contra') return;
    const m = fyMonth(t.date); if (m > 5) return;
    (t.type === 'income' ? inc : exp)[m] += t.amount;
  });
  return { inc, exp };
}

export function dueMonths(db: DB, s: Student): number { return Math.max(0, fyMonth(db.today) - s.paidThrough); }
export function feeStatus(db: DB, s: Student): [string, 'good' | 'warn' | 'bad'] {
  const d = dueMonths(db, s);
  return d === 0 ? ['Paid', 'good'] : d === 1 ? ['1 month due', 'warn'] : [d + ' months due', 'bad'];
}

export interface TxnInput { date: string; head?: string; desc: string; amount: string | number; account?: Account; from?: Account; to?: Account; sid?: string }

/** Adds a receipt (income), payment (expense) or contra voucher; a payment by anyone but the principal waits for approval. */
export function addTxn(db: DB, type: Txn['type'], o: TxnInput, isAdmin: boolean): Txn {
  const t: Txn = { id: '', date: o.date, type, head: o.head ?? '', desc: o.desc.trim(), amount: Math.round(+o.amount), account: o.account, status: 'Approved' };
  if (type === 'contra') { delete t.account; t.head = 'Contra'; t.from = o.from; t.to = o.to; t.id = 'CV-' + pad(db.counters.cv = (db.counters.cv || 0) + 1, 4); }
  else if (type === 'income') t.id = 'MR-' + pad(++db.counters.mr, 4);
  else { t.id = 'DV-' + pad(++db.counters.dv, 4); t.status = isAdmin ? 'Approved' : 'Pending'; }
  if (o.sid) t.sid = o.sid;
  db.txns.push(t);
  db.txns.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  return t;
}
