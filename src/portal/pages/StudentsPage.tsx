import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Sel } from '../components/Bits';
import { csv } from '../lib/csv';
import { dueMonths, feeStatus } from '../lib/finance';
import { useSticky } from '../lib/sticky';
import { usePortal } from '../state';

const PER = 20;

export default function StudentsPage() {
  const { db, allowed, showMarksheet } = usePortal();
  const [params, setParams] = useSearchParams();
  const [f, setF] = useSticky('students', { q: '', cls: '', group: '', fee: '', page: 0 });
  /* /students?fee=due from the dashboard sets the fee filter once */
  useEffect(() => {
    const fee = params.get('fee');
    if (fee !== null) { setF((o) => ({ ...o, fee, page: 0 })); setParams({}, { replace: true }); }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);
  const set = (k: 'q' | 'cls' | 'group' | 'fee') => (v: string) => setF((o) => ({ ...o, [k]: v, page: 0 }));

  const q = f.q.trim().toLowerCase();
  const rows = db.students.filter((s) =>
    (!q || s.name.toLowerCase().includes(q) || s.id.includes(q) || String(s.roll) === q) && (!f.cls || s.cls === f.cls) && (!f.group || s.group === f.group) &&
    (!f.fee || (f.fee === 'paid' ? dueMonths(db, s) === 0 : dueMonths(db, s) > 0)));
  const pages = Math.max(1, Math.ceil(rows.length / PER)), page = Math.min(f.page, pages - 1);
  const canFee = allowed('fees'), canRes = allowed('results');

  function exportCsv() {
    csv('students.csv', [['ID', 'Roll', 'Name', 'Class', 'Group', 'Session', 'Guardian', 'Phone', 'Months due'],
      ...rows.map((s) => [s.id, s.roll, s.name, s.cls, s.group, s.session, s.guardian, s.phone, dueMonths(db, s)])]);
  }

  return (
    <div className="card">
      <div className="card-h">
        <div className="toolbar">
          <label className="field">Search<input id="sq" type="search" placeholder="Name, ID or roll" value={f.q} onChange={(e) => set('q')(e.target.value)} /></label>
          <Sel id="scls" label="Class" opts={['', 'XI', 'XII']} value={f.cls} names={{ '': 'All classes' }} onChange={set('cls')} />
          <Sel id="sgrp" label="Group" opts={['', 'Science', 'Humanities', 'Business']} value={f.group} names={{ '': 'All groups' }} onChange={set('group')} />
          <Sel id="sfee" label="Tuition fee" opts={['', 'paid', 'due']} value={f.fee} names={{ '': 'Any status', paid: 'Paid up', due: 'Has dues' }} onChange={set('fee')} />
        </div>
        <button className="btn" id="sexp" onClick={exportCsv}>Export CSV</button>
      </div>
      <div id="slist">
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Student ID</th><th>Roll</th><th>Name</th><th>Class</th><th>Group</th><th>Guardian</th><th>Phone</th><th>Tuition fee</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {rows.length ? rows.slice(page * PER, page * PER + PER).map((s) => {
                const fs = feeStatus(db, s);
                return (
                  <tr key={s.id}>
                    <td>{s.id}</td><td>{s.roll}</td><td><b>{s.name}</b></td><td>{s.cls}</td><td>{s.group}</td>
                    <td className="muted">{s.guardian}</td><td className="muted">{s.phone}</td>
                    <td><span className={'pill ' + fs[1]}>{fs[0]}</span></td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      {canFee && dueMonths(db, s) > 0 && <><Link className="btn btn-sm" to={'/fees?sid=' + s.id}>Collect</Link> </>}
                      {canRes && <button className="btn btn-sm" onClick={() => showMarksheet(s.id)}>Marksheet</button>}
                    </td>
                  </tr>
                );
              }) : <tr><td colSpan={9} className="empty">No students match.</td></tr>}
            </tbody>
          </table>
        </div>
        <div className="card-h" style={{ border: 0, borderTop: '1px solid var(--line)' }}>
          <span className="muted">{rows.length} students</span>
          <div className="toolbar">
            <button className="btn btn-sm" id="pprev" disabled={!page} onClick={() => setF((o) => ({ ...o, page: page - 1 }))}>‹ Prev</button>
            <span className="muted">Page {page + 1} of {pages}</span>
            <button className="btn btn-sm" id="pnext" disabled={page >= pages - 1} onClick={() => setF((o) => ({ ...o, page: page + 1 }))}>Next ›</button>
          </div>
        </div>
      </div>
    </div>
  );
}
