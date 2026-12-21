/* Income or expense ledger: filters, totals by head, the list, CSV export and new entries. */
import { useState } from 'react';
import type { Account } from '../../data/types';
import { ApproveButton } from '../components/ApproveButton';
import { HBars, Sel } from '../components/Bits';
import { FormDialog } from '../components/Dialog';
import { TxnFields } from '../components/TxnFields';
import { csv } from '../lib/csv';
import { addTxn, EXP_HEADS, INC_HEADS } from '../lib/finance';
import { dt, sum, tk } from '../lib/format';
import { useSticky } from '../lib/sticky';
import { usePortal } from '../state';

export default function LedgerPage({ type }: { type: 'income' | 'expense' }) {
  const { db, commit, isAdmin, toast } = usePortal();
  const [f, setF] = useSticky('ledger-' + type, () => ({ from: db.fyStart, to: db.today, head: '', acc: '', q: '', st: '' }));
  const [adding, setAdding] = useState(false);
  const heads = type === 'income' ? INC_HEADS : EXP_HEADS, isExp = type === 'expense';
  const set = (k: keyof typeof f) => (v: string) => setF((o) => ({ ...o, [k]: v }));

  const q = f.q.toLowerCase();
  const rs = db.txns.filter((t) => t.type === type && t.date >= f.from && t.date <= f.to && (!f.head || t.head === f.head) && (!f.acc || t.account === f.acc) &&
    (!f.st || t.status === f.st) && (!q || (t.desc + ' ' + t.id).toLowerCase().includes(q))).slice().reverse();
  const tot = sum(rs, (t) => t.amount);
  const by: Record<string, number> = {};
  rs.forEach((t) => { by[t.head] = (by[t.head] || 0) + t.amount; });

  return (
    <>
      <div className="card mb">
        <div className="card-h">
          <div className="toolbar">
            <label className="field">From<input type="date" id="lfrom" value={f.from} onChange={(e) => set('from')(e.target.value)} /></label>
            <label className="field">To<input type="date" id="lto" value={f.to} onChange={(e) => set('to')(e.target.value)} /></label>
            <Sel id="lhead" label="Head" opts={['', ...heads]} value={f.head} names={{ '': 'All heads' }} onChange={set('head')} />
            <Sel id="lacc" label="Account" opts={['', 'Cash', 'Bank', 'Mobile']} value={f.acc} names={{ '': 'All accounts', Cash: 'Cash', Bank: 'Bank', Mobile: 'bKash / Nagad' }} onChange={set('acc')} />
            {isExp && <Sel id="lst" label="Status" opts={['', 'Approved', 'Pending']} value={f.st} names={{ '': 'Any status' }} onChange={set('st')} />}
            <label className="field">Search<input type="search" id="lq" value={f.q} placeholder="Description or voucher" onChange={(e) => set('q')(e.target.value)} /></label>
          </div>
          <div className="toolbar">
            <button className="btn" id="lcsv" onClick={() => csv(type + '.csv', [['Date', 'Voucher', 'Head', 'Description', 'Account', 'Status', 'Amount'], ...rs.map((t) => [t.date, t.id, t.head, t.desc, t.account, t.status, t.amount])])}>Export CSV</button>
            <button className="btn btn-p" id="ladd" onClick={() => setAdding(true)}>+ Add {type}</button>
          </div>
        </div>
      </div>
      <div className="card mb">
        <div className="card-h"><h2>By head</h2><span className="muted">for the filter above</span></div>
        <div className="card-b" id="lby">
          <HBars items={Object.keys(by).map((k) => ({ label: k, value: by[k] })).sort((a, b) => b.value - a.value)} color={isExp ? 'var(--expense)' : 'var(--income)'} fmt={tk} />
        </div>
      </div>
      <div className="card">
        <div className="card-h"><h2 id="lttl">{rs.length} {isExp ? 'vouchers' : 'receipts'} · {tk(tot)}</h2></div>
        <div className="tbl-wrap" id="ltbl">
          <table>
            <thead><tr><th>Date</th><th>Voucher</th><th>Head</th><th>Description</th><th>Account</th>{isExp && <th>Status</th>}<th className="num">Amount</th></tr></thead>
            <tbody>
              {rs.length ? rs.map((t) => (
                <tr key={t.id}>
                  <td className="muted" style={{ whiteSpace: 'nowrap' }}>{dt(t.date)}</td><td>{t.id}</td><td>{t.head}</td><td>{t.desc}</td>
                  <td className="muted">{t.account === 'Mobile' ? 'bKash/Nagad' : t.account}</td>
                  {isExp && <td>{t.status === 'Pending' ? (isAdmin ? <ApproveButton id={t.id} /> : <span className="pill warn">Pending</span>) : <span className="pill good">Approved</span>}</td>}
                  <td className={'num ' + (isExp ? 'out' : 'in')}>{tk(t.amount)}</td>
                </tr>
              )) : <tr><td colSpan={7} className="empty">No entries for this filter.</td></tr>}
            </tbody>
            <tfoot><tr><td colSpan={isExp ? 6 : 5}>Total</td><td className="num">{tk(tot)}</td></tr></tfoot>
          </table>
        </div>
      </div>
      <FormDialog open={adding} title={'Add ' + type} onClose={() => setAdding(false)}
        onSubmit={(o) => {
          const t = addTxn(db, type, { date: o.date, head: o.head, desc: o.desc, amount: o.amount, account: o.account as Account }, isAdmin);
          commit();
          toast(t.id + ' saved' + (t.status === 'Pending' ? ", awaiting principal's approval" : ''));
        }}>
        <TxnFields type={type} />
      </FormDialog>
    </>
  );
}
