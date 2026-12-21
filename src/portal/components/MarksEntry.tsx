/* Marks entry: one subject, one box per student in roll order. A mark is saved as soon as it is
   valid and the teacher presses Enter, an arrow key or leaves the box. */
import { useEffect, useRef, useState } from 'react';
import { ABSENT, grade } from '../../data/store';
import type { ClassName, Group, Mark, Student, Subject } from '../../data/types';
import { stamp } from '../lib/format';
import { PARTIAL_AB, parseMark, showMark } from '../lib/marks';
import { usePortal } from '../state';
import { GradeCell } from './Bits';

export interface SaveState { text: string; cls: '' | 'good' | 'warn' | 'bad' }

interface RowState { value: string; err: string; preview?: Mark; saved: boolean }

export function MarksEntry({ list, sub, cls, group, setState }: { list: Student[]; sub: Subject; cls: ClassName; group: Group; setState: (s: SaveState) => void }) {
  const { db, commit: save } = usePortal();
  const rows = list.slice().sort((a, b) => a.roll - b.roll);
  const stored = (sid: string): Mark | undefined => db.marks[sid][sub.code];
  const [st, setSt] = useState<Record<string, RowState>>(() => Object.fromEntries(rows.map((s) => [s.id, { value: showMark(stored(s.id)), err: '', saved: false }])));
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const timers = useRef<Record<string, number>>({});
  const row = (sid: string) => st[sid];
  const patch = (sid: string, p: Partial<RowState>) => setSt((o) => ({ ...o, [sid]: { ...o[sid], ...p } }));

  function go(i: number) { const n = inputs.current[i]; if (n) { n.focus(); n.select(); } }
  useEffect(() => { go(0); }, []);

  function commit(s: Student, v: Mark | null): boolean {
    if (v === null || v === '') {
      patch(s.id, { err: v === '' ? 'Enter a mark or tick Absent' : 'Use 0–100 or AB' });
      setState({ text: 'Roll ' + s.roll + ': not saved', cls: 'bad' });
      return false;
    }
    patch(s.id, { err: '', preview: undefined });
    if (stored(s.id) === v) return true;
    db.marks[s.id][sub.code] = v; save();
    patch(s.id, { value: showMark(v), saved: true });
    clearTimeout(timers.current[s.id]);
    timers.current[s.id] = window.setTimeout(() => patch(s.id, { saved: false }), 1600);
    setState({ text: 'All marks saved · ' + stamp(), cls: 'good' });
    return true;
  }

  const vals = rows.map((s) => stored(s.id));
  const ab = vals.filter((v) => v === ABSENT).length;
  const f = vals.filter((v) => v !== ABSENT && v !== '' && v != null && +v < 33).length;
  const done = vals.filter((v) => v !== '' && v != null).length;

  return (
    <div className="card">
      <div className="card-h">
        <h2>{sub.name}{sub.fourth && <> <span className="pill neutral">4th subject</span></>} · Class {cls}, {group}</h2>
        <span className="muted" id="mprog">{done} of {rows.length} entered · {ab} absent · {f + (sub.fourth ? 0 : ab)} F</span>
      </div>
      <p className="card-b muted" id="mhelp" style={{ margin: 0, paddingBottom: 0, fontSize: '.88rem' }}>
        Full marks 100, pass mark 33. Type a whole number from 0 to 100, then press <kbd>Enter</kbd> or <kbd>↓</kbd> for the next student (<kbd>↑</kbd> goes back).
        Tick <b>Absent</b> or type <b>AB</b> for an absent student; absent counts as F. Each mark is saved as soon as it is valid.
      </p>
      <div className="tbl-wrap">
        <table className="entry">
          <thead><tr><th className="num">Roll</th><th>Name</th><th>Mark</th><th>Absent</th><th>Grade</th><th><span className="sr-only">Save status</span></th></tr></thead>
          <tbody>
            {rows.map((s, i) => {
              const r = row(s.id), m = stored(s.id), shown = r.preview !== undefined ? r.preview : m;
              return (
                <tr key={s.id} data-sid={s.id} className={r.err ? 'bad' : undefined}>
                  <td className="num">{s.roll}</td>
                  <td><b>{s.name}</b><div className="muted" style={{ fontSize: '.8rem' }}>{s.id}</div></td>
                  <td>
                    <label className="sr-only" htmlFor={'e-' + s.id}>Mark for {s.name}, roll {s.roll}</label>
                    <input className="mark-in" id={'e-' + s.id} ref={(el) => { inputs.current[i] = el; }} type="text" inputMode="numeric" maxLength={6} autoComplete="off"
                      aria-describedby={'mhelp err-' + s.id} aria-invalid={r.err ? true : undefined} value={r.value}
                      onChange={(e) => {
                        const t = e.target.value.trim(), v = parseMark(t), bad = v === null && !PARTIAL_AB.test(t);
                        patch(s.id, { value: e.target.value, err: bad ? 'Use 0–100 or AB' : '', ...(v !== null && v !== '' ? { preview: v } : {}) });
                        if (!bad && v !== m) setState({ text: 'Unsaved change, roll ' + s.roll, cls: 'warn' });
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                          e.preventDefault();
                          if (commit(s, parseMark(r.value))) go(i + (e.key === 'ArrowUp' ? -1 : 1));
                        }
                      }}
                      onBlur={() => {
                        const v = parseMark(r.value), cur = stored(s.id);
                        if (v !== null && v !== '') { commit(s, v); patch(s.id, { value: showMark(v) }); return; }
                        if (cur === '' || cur == null) return; /* keep the error visible until a mark is entered */
                        patch(s.id, { value: showMark(cur), err: '', preview: undefined });
                        if (v === null) setState({ text: 'Roll ' + s.roll + ': invalid mark discarded, kept ' + showMark(cur), cls: 'bad' });
                      }} />
                    <span className="err" id={'err-' + s.id}>{r.err}</span>
                  </td>
                  <td>
                    <label className="ab">
                      <input type="checkbox" checked={m === ABSENT} onChange={(e) => {
                        if (e.target.checked) { patch(s.id, { value: 'AB' }); commit(s, ABSENT); return; }
                        db.marks[s.id][sub.code] = ''; save();
                        patch(s.id, { value: '', preview: undefined });
                        commit(s, '');
                        inputs.current[i]?.focus();
                      }} />
                      <span>Absent<span className="sr-only">: {s.name}</span></span>
                    </label>
                  </td>
                  <td className="g"><GradeCell g={grade(shown)} fourth={sub.fourth} absent={shown === ABSENT} /></td>
                  <td className="st">{r.saved && <span className="saved">✓ Saved</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
