/* Student self-service: class, GPA, fees, marksheet and payments. */
import { result } from '../../data/store';
import { Kpi } from '../components/Bits';
import { Marksheet } from '../components/Docs';
import { NoticeCard } from '../components/NoticeCard';
import { dueMonths, feeStatus } from '../lib/finance';
import { dt, tk } from '../lib/format';
import { usePortal } from '../state';

export default function MePage() {
  const { db, session, print } = usePortal();
  const s = db.students.find((x) => x.id === session.sid)!, f = feeStatus(db, s), r = result(db, s), due = dueMonths(db, s);
  const pays = db.txns.filter((t) => t.sid === s.id);
  return (
    <>
      <div className="grid g-4 mb">
        <Kpi label="Class" value={s.cls + ', ' + s.group} note={'Roll ' + s.roll + ' · Session ' + s.session} />
        <Kpi label="Half-yearly GPA" value={r.gpa.toFixed(2)} note={'Grade ' + r.letter} />
        <Kpi label="Tuition fee" value={f[0]} note={due ? tk(due * s.fee) + ' outstanding' : 'Thank you'} />
        <Kpi label="Monthly tuition" value={tk(s.fee)} note="Pay at the office or by bKash / Nagad" />
      </div>
      <div className="grid g-21">
        <div className="card">
          <div className="card-h"><h2>Marksheet</h2><button className="btn btn-sm btn-p" id="myp" onClick={() => print(<Marksheet db={db} sid={s.id} />)}>Print</button></div>
          <Marksheet db={db} sid={s.id} />
        </div>
        <div>
          <div className="card mb">
            <div className="card-h"><h2>My payments</h2></div>
            <div className="card-b">
              {pays.length ? pays.map((t) => (
                <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--line)' }}>
                  <span>{t.id}<div className="muted" style={{ fontSize: '.85rem' }}>{dt(t.date)}</div></span><b>{tk(t.amount)}</b>
                </div>
              )) : <div className="empty">Older payments are in the office register.</div>}
            </div>
          </div>
          <NoticeCard />
        </div>
      </div>
    </>
  );
}
