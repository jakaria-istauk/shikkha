import { Link } from 'react-router';
import { result } from '../../data/store';
import type { Account } from '../../data/types';
import { ApproveButton } from '../components/ApproveButton';
import { BarChart } from '../components/BarChart';
import { HBars, Kpi } from '../components/Bits';
import { GradeChart } from '../components/GradeChart';
import { NoticeCard } from '../components/NoticeCard';
import { balances, dueMonths, monthly } from '../lib/finance';
import { dt, sum, tk, tkShort } from '../lib/format';
import { usePortal } from '../state';

function TeacherDashboard() {
  const { db } = usePortal();
  const st = db.students, xi = st.filter((s) => s.cls === 'XI').length;
  const res = st.map((s) => result(db, s)), passed = res.filter((r) => !r.fail).length;
  const a5 = res.filter((r) => r.gpa === 5).length;
  return (
    <>
      <div className="grid g-4 mb">
        <Kpi label="Students" value={st.length} note={'XI: ' + xi + ' · XII: ' + (st.length - xi)} />
        <Kpi label="Half-yearly pass rate" value={((passed / st.length) * 100).toFixed(1) + '%'} note={passed + ' of ' + st.length + ' passed'} />
        <Kpi label="GPA 5.00" value={a5} note="across all groups" />
        <Kpi label="Published notices" value={db.notices.filter((n) => n.published).length} note="on the public website" />
      </div>
      <div className="grid g-2">
        <div className="card"><div className="card-h"><h2>Grade distribution, half-yearly 2026</h2></div><div className="card-b" id="gd"><GradeChart res={res} /></div></div>
        <NoticeCard />
      </div>
    </>
  );
}

export default function DashboardPage() {
  const { db, session, isAdmin } = usePortal();
  if (session.role === 'teacher') return <TeacherDashboard />;
  const st = db.students, xi = st.filter((s) => s.cls === 'XI').length;
  const bal = balances(db), mo = monthly(db), totInc = sum(mo.inc), totExp = sum(mo.exp);
  const closing = sum((Object.keys(bal) as Account[]).map((k) => bal[k].closing));
  const dues = { paid: 0, one: 0, over: 0 };
  st.forEach((s) => { const d = dueMonths(db, s); if (d === 0) dues.paid++; else if (d === 1) dues.one++; else dues.over++; });
  const pending = db.txns.filter((t) => t.status === 'Pending');
  const cats = db.monthNames.map((m) => m.slice(0, 3));
  return (
    <>
      <div className="grid g-4 mb">
        <Kpi label="Students enrolled" value={st.length} note={'XI: ' + xi + ' · XII: ' + (st.length - xi)} />
        <Kpi label={'Income, FY ' + db.fy} value={tk(totInc)} note={'Jul – ' + dt(db.today)} />
        <Kpi label={'Expense, FY ' + db.fy} value={tk(totExp)} note={pending.length + ' voucher' + (pending.length === 1 ? '' : 's') + ' awaiting approval'} />
        <Kpi label="Closing balance" value={tk(closing)} note={'Cash ' + tkShort(bal.Cash.closing) + ' · Bank ' + tkShort(bal.Bank.closing) + ' · Mobile ' + tkShort(bal.Mobile.closing)} />
      </div>
      <div className="grid g-21 mb">
        <div className="card">
          <div className="card-h"><h2>Income vs expense by month</h2><span className="muted">FY {db.fy} (December to date)</span></div>
          <div className="card-b">
            <div id="ie">
              <BarChart label="Monthly income and expense" cats={cats} fmt={tk} short={tkShort} height={250}
                tipTitle={(i) => db.monthNames[i] + ' 2026'}
                tipExtra={(i) => <div style={{ marginTop: 2, opacity: 0.8 }}>Net: {tk(mo.inc[i] - mo.exp[i])}</div>}
                series={[{ name: 'Income', color: 'var(--income)', values: mo.inc }, { name: 'Expense', color: 'var(--expense)', values: mo.exp }]} />
            </div>
            <details style={{ marginTop: 8 }}>
              <summary className="muted" style={{ cursor: 'pointer' }}>Show as table</summary>
              <div className="tbl-wrap">
                <table>
                  <thead><tr><th>Month</th><th className="num">Income</th><th className="num">Expense</th><th className="num">Net</th></tr></thead>
                  <tbody>
                    {db.monthNames.map((m, i) => {
                      const n = mo.inc[i] - mo.exp[i];
                      return <tr key={m}><td>{m}</td><td className="num">{tk(mo.inc[i])}</td><td className="num">{tk(mo.exp[i])}</td><td className={'num ' + (n < 0 ? 'out' : 'in')}>{tk(n)}</td></tr>;
                    })}
                  </tbody>
                </table>
              </div>
            </details>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><h2>Tuition fee status</h2><Link to="/students?fee=due">View dues</Link></div>
          <div className="card-b">
            <HBars items={[{ label: 'Paid up', value: dues.paid }, { label: '1 month due', value: dues.one }, { label: '2+ months due', value: dues.over }]} color="var(--income)" fmt={String} />
            <p className="muted" style={{ margin: '12px 0 0', fontSize: '.88rem' }}>
              Expected tuition outstanding: <b style={{ color: 'var(--ink)' }}>{tk(sum(st, (s) => dueMonths(db, s) * s.fee))}</b>
            </p>
          </div>
        </div>
      </div>
      <div className="grid g-21">
        <div className="card">
          <div className="card-h"><h2>Recent transactions</h2><Link to="/accounts">Cash book</Link></div>
          <div className="tbl-wrap">
            <table>
              <thead><tr><th>Date</th><th>Voucher</th><th>Description</th><th className="num">Amount</th></tr></thead>
              <tbody>
                {db.txns.slice(-8).reverse().map((t) => (
                  <tr key={t.id}>
                    <td className="muted">{dt(t.date)}</td><td>{t.id}</td>
                    <td>{t.desc}{t.status === 'Pending' && <> <span className="pill warn">Pending</span></>}</td>
                    {t.type === 'contra'
                      ? <td className="num muted" title="Transfer between accounts">⇄ {tk(t.amount)}</td>
                      : <td className={'num ' + (t.type === 'income' ? 'in' : 'out')}>{t.type === 'income' ? '+' : '−'}{tk(t.amount)}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><h2>Awaiting approval</h2></div>
          <div className="card-b">
            {pending.length ? pending.map((t) => (
              <div key={t.id} style={{ display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--line)' }}>
                <div><b>{t.id}</b> · {tk(t.amount)}<div className="muted" style={{ fontSize: '.85rem' }}>{t.desc}</div></div>
                {isAdmin ? <ApproveButton id={t.id} /> : <span className="pill warn">Pending</span>}
              </div>
            )) : <div className="empty">Nothing pending.</div>}
          </div>
        </div>
      </div>
    </>
  );
}
