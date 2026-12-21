/* Voucher entry: receipt (income), payment (expense) or contra (transfer between accounts). */
import { useState } from 'react';
import type { Account, Txn } from '../../data/types';
import { ACCOUNTS, ACCT, ACCT_SHORT, addTxn, balances } from '../lib/finance';
import { tk } from '../lib/format';
import { usePortal } from '../state';
import { FormDialog } from './Dialog';
import { TxnFields } from './TxnFields';

const VTYPES: [Txn['type'], string, string][] = [
  ['income', 'Receipt', 'Money received (income)'],
  ['expense', 'Payment', 'Money paid out (expense)'],
  ['contra', 'Contra', 'Transfer between Cash, Bank and bKash/Nagad'],
];

function AccSelect({ name, value }: { name: string; value: Account }) {
  return <select name={name} required defaultValue={value}>{ACCOUNTS.map((k) => <option key={k} value={k}>{ACCT[k]}</option>)}</select>;
}

export function VoucherDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { db, commit, isAdmin, toast } = usePortal();
  const [vt, setVt] = useState<Txn['type']>('income');
  const [err, setErr] = useState('');
  const bal = balances(db);
  function close() { onClose(); setVt('income'); setErr(''); }
  return (
    <FormDialog open={open} title="New voucher" onClose={close}
      onSubmit={(o) => {
        const type = o.vt as Txn['type'], amt = Math.round(+o.amount);
        setErr('');
        if (type === 'contra' && o.from === o.to) { setErr('From and To must be different accounts.'); return false; }
        const src = (type === 'contra' ? o.from : type === 'expense' ? o.account : null) as Account | null;
        if (src && amt > bal[src].closing) { setErr(ACCT[src] + ' has only ' + tk(bal[src].closing) + '. Enter ' + tk(bal[src].closing) + ' or less.'); return false; }
        const t = addTxn(db, type, { date: o.date, head: o.head, desc: o.desc, amount: o.amount, account: o.account as Account, from: o.from as Account, to: o.to as Account }, isAdmin);
        commit();
        toast(t.id + ' saved' + (t.status === 'Pending' ? ", awaiting principal's approval" : ''));
        setVt('income');
      }}>
      <fieldset className="vtype">
        <legend>Voucher type</legend>
        {VTYPES.map(([v, name, note]) => (
          <label key={v}>
            <input type="radio" name="vt" value={v} checked={vt === v} onChange={() => { setVt(v); setErr(''); }} />
            <span><b>{name}</b><small>{note}</small></span>
          </label>
        ))}
      </fieldset>
      {VTYPES.map(([v]) => (
        <div key={v} data-vt={v} className="vpanel" hidden={vt !== v}>
          {v !== 'contra' ? <TxnFields type={v as 'income' | 'expense'} disabled={vt !== v} /> : (
            <fieldset disabled={vt !== 'contra'} style={{ border: 0, padding: 0, margin: 0, minWidth: 0, display: 'contents' }}>
              <div className="row">
                <label className="field">Date<input type="date" name="date" required defaultValue={db.today} min={db.fyStart} /></label>
                <label className="field">Amount (৳)<input type="number" name="amount" required min="1" step="1" inputMode="numeric" /></label>
              </div>
              <div className="row">
                <label className="field">From account<AccSelect name="from" value="Cash" /></label>
                <label className="field">To account<AccSelect name="to" value="Bank" /></label>
              </div>
              <label className="field">Narration<input name="desc" required maxLength={120} placeholder="e.g. Cash deposited to Sonali Bank, slip no. 4471" /></label>
              <p className="muted" style={{ margin: 0, fontSize: '.85rem' }}>A contra voucher only moves money between the college's own accounts. It is not income or expense and appears in both accounts' cash books.</p>
            </fieldset>
          )}
        </div>
      ))}
      <p className="muted vbal" style={{ margin: 0, fontSize: '.85rem' }}>Balances now: {ACCOUNTS.map((k) => ACCT_SHORT[k] + ' ' + tk(bal[k].closing)).join(' · ')}</p>
      <p className="form-err" role="alert" id="verr">{err}</p>
    </FormDialog>
  );
}
