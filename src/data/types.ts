/* Shapes of the college data shared by the public site and the portal. */
export type Group = 'Science' | 'Humanities' | 'Business';
export type ClassName = 'XI' | 'XII';
export type Account = 'Cash' | 'Bank' | 'Mobile';
export type NoticeCat = 'General' | 'Exam' | 'Result' | 'Admission' | 'Holiday' | 'Event';

export interface Subject { code: string; name: string; fourth?: boolean }

export interface Student {
  id: string;
  roll: number;
  name: string;
  cls: ClassName;
  group: Group;
  session: string;
  guardian: string;
  phone: string;
  fee: number;
  /** fiscal month index paid up to: 0 = July ... 5 = December */
  paidThrough: number;
}

/** subject code to marks; ABSENT ('AB') marks an absence, '' or missing means not entered */
export type Mark = number | 'AB' | '';
export type Marks = Record<string, Mark>;

export interface Txn {
  id: string;
  date: string;
  type: 'income' | 'expense' | 'contra';
  head: string;
  desc: string;
  amount: number;
  account?: Account;
  from?: Account;
  to?: Account;
  status: 'Approved' | 'Pending' | 'Rejected';
  [extra: string]: unknown;
}

export interface Notice {
  id: number;
  date: string;
  cat: NoticeCat | string;
  published: boolean;
  memo?: string;
  pdf?: string;
  title: string;
  titleBn?: string;
  body?: string[] | string;
  bodyBn?: string[] | string;
}

export interface Seed {
  version: number;
  today: string;
  fy: string;
  fyStart: string;
  monthNames: string[];
  opening: Record<Account, number>;
  subjects: Record<Group, Subject[]>;
  students: Student[];
  marks: Record<string, Marks>;
  txns: Txn[];
  notices: Notice[];
  counters: { mr: number; dv: number; cv: number };
}
