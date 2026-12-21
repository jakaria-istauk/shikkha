/* Printable documents: marksheet, money receipt and their letterhead. */
import type { ReactNode } from 'react';
import { ABSENT, grade, result, type DB } from '../../data/store';
import type { Student, Txn } from '../../data/types';
import { dt, tk } from '../lib/format';
import { showMark } from '../lib/marks';

export function DocHead({ sub, right }: { sub: ReactNode; right?: ReactNode }) {
  return (
    <div className="hd">
      <span className="logo" aria-hidden="true">শ</span>
      <div><h3>Shikkha Model College</h3><div className="muted">{sub}</div></div>
      {right && <div style={{ marginLeft: 'auto', textAlign: 'right' }}>{right}</div>}
    </div>
  );
}

export function Marksheet({ db, sid }: { db: DB; sid: string }) {
  const s = db.students.find((x) => x.id === sid)!, r = result(db, s), mk = db.marks[sid];
  return (
    <div className="doc">
      <DocHead sub="Pallabi, Mirpur, Dhaka-1216 · EIIN 108742" right={<><b>Academic transcript</b><div className="muted">Half-yearly exam 2026</div></>} />
      <dl>
        <dt>Name</dt><dd>{s.name}</dd><dt>Student ID</dt><dd>{s.id}</dd><dt>Class</dt><dd>{s.cls}</dd>
        <dt>Roll</dt><dd>{s.roll}</dd><dt>Group</dt><dd>{s.group}</dd><dt>Session</dt><dd>{s.session}</dd>
      </dl>
      <table>
        <thead><tr><th>Subject</th><th className="num">Marks</th><th>Grade</th><th className="num">Point</th></tr></thead>
        <tbody>
          {db.subjects[s.group].map((sub) => {
            const g = grade(mk[sub.code]);
            return (
              <tr key={sub.code}>
                <td>{sub.name}{sub.fourth && <> <span className="muted">(4th subject)</span></>}</td>
                <td className="num">{mk[sub.code] === ABSENT ? 'Absent' : showMark(mk[sub.code])}</td>
                <td>{g[0]}</td><td className="num">{g[1].toFixed(2)}</td>
              </tr>
            );
          })}
        </tbody>
        <tfoot><tr><td>Total</td><td className="num">{r.total}</td><td>{r.letter}</td><td className="num">GPA {r.gpa.toFixed(2)}</td></tr></tfoot>
      </table>
      <p style={{ marginTop: 14 }}>Result: <b className={r.fail ? 'out' : 'in'}>{r.fail ? 'Failed' : 'Passed'}</b></p>
      <div className="sign"><span>Class teacher</span><span>Controller of exams</span><span>Principal</span></div>
    </div>
  );
}

export interface ReceiptData { tx: Txn; s: Student; period: string; months: number; fine: number; method: string }

export function Receipt({ r }: { r: ReceiptData }) {
  return (
    <div className="doc">
      <DocHead sub="Pallabi, Mirpur, Dhaka-1216" right={<><b>Money receipt</b><div className="muted">{r.tx.id}</div></>} />
      <dl>
        <dt>Name</dt><dd>{r.s.name}</dd><dt>Date</dt><dd>{dt(r.tx.date)}</dd><dt>Student ID</dt><dd>{r.s.id}</dd>
        <dt>Class</dt><dd>{r.s.cls}, {r.s.group}</dd><dt>Roll</dt><dd>{r.s.roll}</dd><dt>Paid by</dt><dd>{r.method}</dd>
      </dl>
      <table>
        <thead><tr><th>Particulars</th><th className="num">Amount</th></tr></thead>
        <tbody>
          <tr><td>Tuition fee, {r.period} ({r.months} × {tk(r.s.fee)})</td><td className="num">{tk(r.months * r.s.fee)}</td></tr>
          {r.fine > 0 && <tr><td>Late fine</td><td className="num">{tk(r.fine)}</td></tr>}
        </tbody>
        <tfoot><tr><td>Total</td><td className="num">{tk(r.tx.amount)}</td></tr></tfoot>
      </table>
      <div className="sign"><span>Received by</span><span>Accountant</span></div>
    </div>
  );
}
