/* Fee collection: find a student, choose months and method, collect and print the receipt. */
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import type { Account, Student } from '../../data/types';
import { Receipt, type ReceiptData } from '../components/Docs';
import { StudentPicker } from '../components/StudentPicker';
import { addTxn, dueMonths, feeStatus } from '../lib/finance';
import { dt, FY_MONTHS, FY_MON_SHORT, sum, tk } from '../lib/format';
import { useSticky } from '../lib/sticky';
import { usePortal } from '../state';

const METHODS: [Account, string][] = [['Cash', 'Cash'], ['Mobile', 'bKash / Nagad'], ['Bank', 'Bank deposit']];

function Payment({ s, months, setMonths, fine, setFine, method, setMethod, monRef }: {
  s: Student; months: number; setMonths: (n: number) => void; fine: boolean; setFine: (b: boolean) => void;
  method: Account; setMethod: (a: Account) => void; monRef: React.RefObject<HTMLSelectElement | null>;
}) {
  const { db } = usePortal();
  const due = dueMonths(db, s), f = feeStatus(db, s), maxM = 11 - s.paidThrough;
  const fineAmt = fine ? 50 * Math.max(0, due - 1) : 0;
  return (
    <div id="finfo">
      <div className="card" style={{ padding: '12px 14px', background: '#fafcfb' }}>
        <b>{s.name}</b> <span className={'pill ' + f[1]}>{f[0]}</span>
        <div className="muted" style={{ fontSize: '.9rem' }}>{s.id} · Class {s.cls}, {s.group} · Roll {s.roll} · Guardian: {s.guardian}</div>
        <div className="muted" style={{ fontSize: '.9rem' }}>
          Monthly tuition {tk(s.fee)} · Paid through <b style={{ color: 'var(--ink)' }}>{s.paidThrough >= 0 ? FY_MONTHS[s.paidThrough] : '—'} 2026</b>
        </div>
      </div>
      <div className="toolbar">
        <label className="field">Months to pay
          <select id="fmon" ref={monRef} value={months} onChange={(e) => setMonths(+e.target.value)}>
            {Array.from({ length: Math.max(1, maxM) }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
          </select>
        </label>
        <label className="field">Payment method
          <select id="fpay" value={method} onChange={(e) => setMethod(e.target.value as Account)}>
            {METHODS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <label className="field" style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingBottom: 6 }}>
          <input type="checkbox" id="ffine" checked={fine} onChange={(e) => setFine(e.target.checked)} /> Late fine (৳ 50 × {Math.max(0, due - 1)})
        </label>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <span>Total payable: <b id="ftot" style={{ fontSize: '1.3rem' }}>{tk(months * s.fee + fineAmt)}</b></span>
        <button className="btn btn-p" type="submit">Collect &amp; print receipt</button>
      </div>
    </div>
  );
}

export default function FeesPage() {
  const { db, commit, isAdmin, toast, print } = usePortal();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [lastReceipt, setLastReceipt] = useSticky<ReceiptData | null>('receipt', null);
  const [selected, setSelected] = useState<Student | null>(null);
  const [months, setMonths] = useState(1);
  const [fine, setFine] = useState(false);
  const [method, setMethod] = useState<Account>('Cash');
  const [pickerKey, setPickerKey] = useState(0);
  const monRef = useRef<HTMLSelectElement>(null);

  function choose(s: Student | null) {
    setSelected(s);
    if (!s) return;
    const due = dueMonths(db, s);
    setMonths(Math.max(1, due)); setFine(due > 1); setMethod('Cash');
    setTimeout(() => monRef.current?.focus());
  }
  /* /fees?sid=… from the students list picks the student */
  const pre = params.get('sid');
  useEffect(() => {
    const s = pre ? db.students.find((x) => x.id === pre) : undefined;
    if (s) choose(s);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pre]);

  function submit(e: FormEvent) {
    e.preventDefault();
    const s = selected; if (!s) return;
    const due = dueMonths(db, s), fineAmt = fine ? 50 * Math.max(0, due - 1) : 0, amt = months * s.fee + fineAmt;
    const from = s.paidThrough + 1;
    const period = FY_MON_SHORT[from] + (months > 1 ? '–' + FY_MON_SHORT[from + months - 1] : '');
    const tx = addTxn(db, 'income', { date: db.today, head: 'Tuition fee', desc: 'Tuition ' + period + (fineAmt ? ' + late fine' : '') + ', ' + s.name + ' (' + s.id + ')', amount: amt, account: method, sid: s.id }, isAdmin);
    s.paidThrough += months;
    commit();
    setLastReceipt({ tx, s: { ...s }, period, months, fine: fineAmt, method: METHODS.find((m) => m[0] === method)![1] });
    setSelected(null); setPickerKey((k) => k + 1);
    navigate('/fees', { replace: true });
    toast('Receipt ' + tx.id + ' saved');
  }

  const today = db.txns.filter((t) => t.date === db.today && t.type === 'income' && t.sid);
  return (
    <div className="grid g-21">
      <div>
        <div className="card mb">
          <div className="card-h"><h2>Collect tuition fee</h2></div>
          <form className="card-b" id="ff" style={{ display: 'grid', gap: 12 }} onSubmit={submit}>
            <StudentPicker key={pickerKey} selected={selected} onChoose={choose} />
            {selected ? <Payment s={selected} months={months} setMonths={setMonths} fine={fine} setFine={setFine} method={method} setMethod={setMethod} monRef={monRef} /> : <div id="finfo" />}
          </form>
        </div>
        <div id="receipt">
          {lastReceipt && (
            <div className="card">
              <div className="card-h"><h2>Receipt {lastReceipt.tx.id}</h2><button type="button" className="btn btn-sm btn-p" id="rcp" onClick={() => print(<Receipt r={lastReceipt} />)}>Print</button></div>
              <Receipt r={lastReceipt} />
            </div>
          )}
        </div>
      </div>
      <div className="card">
        <div className="card-h"><h2>Collected today</h2><span className="muted">{dt(db.today)}</span></div>
        <div className="card-b" id="ftoday">
          {today.length ? (
            <>
              {today.map((t) => (
                <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 8, padding: '6px 0', borderBottom: '1px solid var(--line)' }}>
                  <span>{t.id}<div className="muted" style={{ fontSize: '.85rem' }}>{t.desc}</div></span><b className="num in">{tk(t.amount)}</b>
                </div>
              ))}
              <p style={{ textAlign: 'right', margin: '10px 0 0' }}>Total: <b>{tk(sum(today, (t) => t.amount))}</b></p>
            </>
          ) : <div className="empty">No receipts yet today.</div>}
        </div>
      </div>
    </div>
  );
}
