/* Form fields for a receipt (income) or payment (expense). */
import { ACCOUNTS, ACCT, EXP_HEADS, INC_HEADS } from '../lib/finance';
import { usePortal } from '../state';

export function TxnFields({ type, disabled }: { type: 'income' | 'expense'; disabled?: boolean }) {
  const { db } = usePortal();
  const heads = type === 'income' ? INC_HEADS : EXP_HEADS;
  return (
    <>
      <div className="row">
        <label className="field">Date<input type="date" name="date" required defaultValue={db.today} min={db.fyStart} disabled={disabled} /></label>
        <label className="field">Head<select name="head" required disabled={disabled}>{heads.map((x) => <option key={x}>{x}</option>)}</select></label>
      </div>
      <label className="field">Description
        <input name="desc" required maxLength={120} disabled={disabled} placeholder={type === 'income' ? 'e.g. Auditorium rent, cultural club' : 'e.g. DESCO electricity bill, December'} />
      </label>
      <div className="row">
        <label className="field">Amount (৳)<input type="number" name="amount" required min="1" step="1" inputMode="numeric" disabled={disabled} /></label>
        <label className="field">{type === 'income' ? 'Received in' : 'Paid from'}
          <select name="account" disabled={disabled}>{ACCOUNTS.map((k) => <option key={k} value={k}>{ACCT[k]}</option>)}</select>
        </label>
      </div>
    </>
  );
}
