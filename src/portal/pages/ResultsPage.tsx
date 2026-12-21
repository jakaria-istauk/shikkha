/* Result sheet: a ranked tabulation sheet with inline marks, or marks entry for one subject. */
import { useMemo, useState } from 'react';
import { grade, result, type DB } from '../../data/store';
import type { ClassName, Group, Student, Subject } from '../../data/types';
import { GradePill, Kpi, Sel } from '../components/Bits';
import { GradeChart } from '../components/GradeChart';
import { MarksEntry, type SaveState } from '../components/MarksEntry';
import { csv } from '../lib/csv';
import { sum } from '../lib/format';
import { parseMark, showMark } from '../lib/marks';
import { useSticky } from '../lib/sticky';
import { usePortal } from '../state';

const SCALE = [['80–100', 'A+', '5.00'], ['70–79', 'A', '4.00'], ['60–69', 'A-', '3.50'], ['50–59', 'B', '3.00'], ['40–49', 'C', '2.00'], ['33–39', 'D', '1.00'], ['0–32', 'F', '0.00'], ['Absent (AB)', 'F', '0.00']];

/** A mark in the tabulation sheet: saved on Enter or when leaving the box, never half-typed. */
function MarkInput({ s, sub }: { s: Student; sub: Subject }) {
  const { db, commit } = usePortal();
  const stored = db.marks[s.id][sub.code];
  const [value, setValue] = useState(showMark(stored));
  const [bad, setBad] = useState(false);
  function save() {
    const v = parseMark(value);
    if (v !== null && v !== '') { db.marks[s.id][sub.code] = v; commit(); }
  }
  const g = grade(stored);
  return (
    <td>
      <label className="sr-only" htmlFor={'m-' + s.id + sub.code}>{s.name}, {sub.name}</label>
      <input id={'m-' + s.id + sub.code} type="text" inputMode="numeric" maxLength={3} autoComplete="off" data-sub={sub.code} value={value} aria-invalid={bad || undefined}
        onChange={(e) => { setValue(e.target.value); setBad(parseMark(e.target.value) === null); }}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); save(); } }}
        onBlur={() => { save(); setValue(showMark(db.marks[s.id][sub.code])); setBad(false); }} />
      <span className={'gp' + (g[1] === 0 && !sub.fourth ? ' f' : '')}>{g[0]}</span>
    </td>
  );
}

function SheetHead({ cls, group }: { cls: ClassName; group: Group }) {
  return (
    <div className="sheet-head">
      <h2>Shikkha Model College, Pallabi, Mirpur, Dhaka-1216</h2>
      <p>Tabulation sheet · Half-yearly exam 2026 · Class {cls}, {group} group · Session {cls === 'XI' ? '2026-27' : '2025-26'}</p>
    </div>
  );
}

/** The sheet as printed: marks as text in place of the boxes. */
function PrintSheet({ db, ids, cls, group }: { db: DB; ids: string[]; cls: ClassName; group: Group }) {
  const subs = db.subjects[group];
  return (
    <div className="card" id="sheet">
      <SheetHead cls={cls} group={group} />
      <div className="tbl-wrap">
        <table className="marks">
          <thead><tr><th>Merit</th><th>Name</th><th>Roll</th>{subs.map((s) => <th key={s.code}>{s.code}{s.fourth && <span className="gp">4th</span>}</th>)}<th>Total</th><th>GPA</th><th>Grade</th></tr></thead>
          <tbody>
            {ids.map((id, i) => {
              const s = db.students.find((x) => x.id === id)!, r = result(db, s), mk = db.marks[id];
              return (
                <tr key={id}>
                  <td>{i + 1}</td><td>{s.name}</td><td>{s.roll}</td>
                  {subs.map((sub) => { const g = grade(mk[sub.code]); return <td key={sub.code}><input type="text" readOnly value={showMark(mk[sub.code])} /><span className={'gp' + (g[1] === 0 && !sub.fourth ? ' f' : '')}>{g[0]}</span></td>; })}
                  <td className="tot">{r.total}</td><td className="gpa"><b>{r.gpa.toFixed(2)}</b></td><td className="lt"><GradePill letter={r.letter} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Tabulation({ list, subs, cls, group, rank }: { list: Student[]; subs: Subject[]; cls: ClassName; group: Group; rank: number }) {
  const { db, showMarksheet } = usePortal();
  /* merit order is fixed until "Re-rank merit", so a row does not jump while marks are typed */
  const ids = useMemo(() => list.map((s) => ({ s, r: result(db, s) }))
    .sort((a, b) => b.r.gpa - a.r.gpa || b.r.total - a.r.total || a.s.roll - b.s.roll).map((x) => x.s.id),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  [db, cls, group, rank]);
  const res = list.map((s) => result(db, s)), p = res.filter((r) => !r.fail).length;
  return (
    <>
      <div className="grid g-4 mb no-print" id="rsum">
        <Kpi label="Examinees" value={list.length} note={'Class ' + cls + ', ' + group} />
        <Kpi label="Passed" value={p} note={(list.length - p) + ' failed'} />
        <Kpi label="Pass rate" value={((p / list.length) * 100).toFixed(1) + '%'} note="half-yearly 2026" />
        <Kpi label="GPA 5.00" value={res.filter((r) => r.gpa === 5).length} note={'average GPA ' + (sum(res, (r) => r.gpa) / res.length).toFixed(2)} />
      </div>
      <div className="grid g-21 mb no-print">
        <div className="card"><div className="card-h"><h2>Grade distribution</h2></div><div className="card-b" id="rgd"><GradeChart res={res} /></div></div>
        <div className="card">
          <div className="card-h"><h2>Grading scale</h2></div>
          <div className="tbl-wrap">
            <table>
              <thead><tr><th>Marks</th><th>Grade</th><th className="num">Point</th></tr></thead>
              <tbody>{SCALE.map((g) => <tr key={g[0]}><td>{g[0]}</td><td>{g[1]}</td><td className="num">{g[2]}</td></tr>)}</tbody>
            </table>
            <p className="muted" style={{ fontSize: '.82rem', padding: '0 12px' }}>4th subject: points above 2.00 are added. Fail or absent in any main subject = F.</p>
          </div>
        </div>
      </div>
      <div className="card" id="sheet">
        <SheetHead cls={cls} group={group} />
        <p className="muted no-print" style={{ margin: 0, padding: '0 18px 8px', fontSize: '.85rem' }}>Type a mark from 0 to 100, or AB for absent. A mark is saved when you press Enter or leave the box.</p>
        <div className="tbl-wrap">
          <table className="marks">
            <thead>
              <tr>
                <th>Merit</th><th>Name</th><th>Roll</th>
                {subs.map((s) => <th key={s.code} title={s.name}>{s.code}{s.fourth && <span className="gp">4th</span>}</th>)}
                <th>Total</th><th>GPA</th><th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {ids.map((id, i) => {
                const s = db.students.find((x) => x.id === id)!, r = result(db, s);
                return (
                  <tr key={id} data-sid={id}>
                    <td>{i + 1}</td>
                    <td><a href="#" onClick={(e) => { e.preventDefault(); showMarksheet(id); }}>{s.name}</a></td>
                    <td>{s.roll}</td>
                    {subs.map((sub) => <MarkInput key={sub.code} s={s} sub={sub} />)}
                    <td className="tot">{r.total}</td><td className="gpa"><b>{r.gpa.toFixed(2)}</b></td><td className="lt"><GradePill letter={r.letter} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default function ResultsPage() {
  const { db, toast, print } = usePortal();
  const [f, setF] = useSticky<{ cls: ClassName; group: Group; mode: 'sheet' | 'entry'; sub: string }>('results', { cls: 'XI', group: 'Science', mode: 'sheet', sub: 'BAN' });
  const [rank, setRank] = useState(0);
  const [saveState, setSaveState] = useState<SaveState>({ text: 'All marks saved', cls: '' });
  const subs = db.subjects[f.group];
  const sub = subs.some((s) => s.code === f.sub) ? f.sub : subs[0].code;
  const list = db.students.filter((s) => s.cls === f.cls && s.group === f.group);
  const modes = [['sheet', 'Tabulation sheet'], ['entry', 'Marks entry']] as const;

  function rankedIds() {
    return list.map((s) => ({ s, r: result(db, s) })).sort((a, b) => b.r.gpa - a.r.gpa || b.r.total - a.r.total || a.s.roll - b.s.roll);
  }
  function exportCsv() {
    csv('tabulation-' + f.cls + '-' + f.group + '.csv', [['Merit', 'Roll', 'Name', ...subs.map((s) => s.name), 'Total', 'GPA', 'Grade'],
      ...rankedIds().map((x, i) => [i + 1, x.s.roll, x.s.name, ...subs.map((s) => showMark(db.marks[x.s.id][s.code])), x.r.total, x.r.gpa.toFixed(2), x.r.letter])]);
  }

  return (
    <>
      <div className="toolbar mb no-print" role="tablist" aria-label="Result sheet view">
        {modes.map(([m, label]) => (
          <button key={m} className={'btn' + (f.mode === m ? ' btn-p' : '')} role="tab" aria-selected={f.mode === m}
            onClick={() => { setF((o) => ({ ...o, mode: m })); setSaveState({ text: 'All marks saved', cls: '' }); }}>{label}</button>
        ))}
      </div>
      <div className="card mb no-print">
        <div className="card-h">
          <div className="toolbar">
            <Sel id="rcls" label="Class" opts={['XI', 'XII']} value={f.cls} onChange={(v) => setF((o) => ({ ...o, cls: v as ClassName }))} />
            <Sel id="rgrp" label="Group" opts={['Science', 'Humanities', 'Business']} value={f.group} onChange={(v) => setF((o) => ({ ...o, group: v as Group }))} />
            {f.mode === 'entry' && (
              <Sel id="rsub" label="Subject" opts={subs.map((s) => s.code)} value={sub}
                names={Object.fromEntries(subs.map((s) => [s.code, s.name + (s.fourth ? ' (4th subject)' : '')]))} onChange={(v) => setF((o) => ({ ...o, sub: v }))} />
            )}
            <label className="field">Exam<select><option>Half-yearly exam 2026</option><option disabled>Test exam 2027 (not started)</option></select></label>
          </div>
          {f.mode === 'entry'
            ? <span className={'save-state' + (saveState.cls ? ' ' + saveState.cls : '')} id="mstate" role="status">{saveState.text}</span>
            : (
              <div className="toolbar">
                <button className="btn" id="rerank" onClick={() => { setRank((r) => r + 1); toast('Merit positions updated'); }}>Re-rank merit</button>
                <button className="btn" id="rcsv" onClick={exportCsv}>Export CSV</button>
                <button className="btn btn-p" id="rprint" onClick={() => print(<PrintSheet db={db} ids={rankedIds().map((x) => x.s.id)} cls={f.cls} group={f.group} />)}>Print tabulation sheet</button>
              </div>
            )}
        </div>
      </div>
      <div id="rbody">
        {f.mode === 'entry'
          ? <MarksEntry key={f.cls + f.group + sub} list={list} sub={subs.find((s) => s.code === sub)!} cls={f.cls} group={f.group} setState={setSaveState} />
          : <Tabulation key={f.cls + f.group} list={list} subs={subs} cls={f.cls} group={f.group} rank={rank} />}
      </div>
    </>
  );
}
