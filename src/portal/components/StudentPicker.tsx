/* Student search combobox: every typed word must match the student's ID, name, class, group or
   "roll N". Arrow keys move, Enter picks, Escape closes. */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Student } from '../../data/types';
import { feeStatus } from '../lib/finance';
import { escapeRe } from '../lib/format';
import { usePortal } from '../state';

function search(students: Student[], q: string): Student[] {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const hits = students.filter((s) => {
    const hay = (s.id + ' ' + s.name + ' ' + s.cls + ' ' + s.group + ' roll ' + s.roll).toLowerCase();
    return words.every((w) => {
      if (w === 'xi' || w === 'xii') return s.cls.toLowerCase() === w; /* "xi" must not match "XII" */
      return hay.includes(w) || String(s.roll) === w;
    });
  });
  const q0 = words[0];
  const rank = (s: Student) => (s.id === q0 ? 0 : s.name.toLowerCase().indexOf(q0) === 0 ? 1 : 2);
  return hits.sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
}

/** the text with every typed word of two letters or more in <mark> */
function Marked({ text, q }: { text: string; q: string }): ReactNode {
  const words = q.toLowerCase().split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return text;
  const parts = text.split(new RegExp('(' + words.map(escapeRe).join('|') + ')', 'ig'));
  return <>{parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p))}</>;
}

export function StudentPicker({ selected, onChoose }: { selected: Student | null; onChoose: (s: Student | null) => void }) {
  const { db } = usePortal();
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const listRef = useRef<HTMLUListElement>(null);
  const q = text.trim();
  const matches = search(db.students, q), shown = matches.slice(0, 8);

  useEffect(() => { if (selected) { setText(selected.name + ' (' + selected.id + ')'); setOpen(false); } }, [selected]);
  useEffect(() => { listRef.current?.querySelector('#fstu-o' + active)?.scrollIntoView({ block: 'nearest' }); }, [active]);

  function show() { if (!q) { setOpen(false); return; } setActive(shown.length ? 0 : -1); setOpen(true); }
  function choose(s: Student) { setOpen(false); setActive(-1); onChoose(s); }
  const expanded = open && !!q;

  return (
    <div className="field picker">
      <label htmlFor="fstu">Find student</label>
      <input id="fstu" type="search" role="combobox" aria-autocomplete="list" aria-expanded={expanded} aria-controls="fstu-list" aria-describedby="fstu-hint"
        aria-activedescendant={expanded && active > -1 ? 'fstu-o' + active : undefined}
        placeholder="Name, student ID, roll, class or group" autoComplete="off" spellCheck={false} value={text}
        onChange={(e) => {
          if (selected) onChoose(null);
          setText(e.target.value);
          const nq = e.target.value.trim(), n = search(db.students, nq).slice(0, 8).length;
          setOpen(!!nq); setActive(nq && n ? 0 : -1);
        }}
        onFocus={() => { if (!selected && q) show(); }}
        onBlur={() => setTimeout(() => { setOpen(false); setActive(-1); }, 120)}
        onKeyDown={(e) => {
          const n = shown.length;
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            if (!expanded) { show(); return; }
            if (!n) return;
            setActive((a) => (a + (e.key === 'ArrowDown' ? 1 : -1) + n) % n);
          } else if (e.key === 'Enter' && expanded) {
            e.preventDefault();
            if (active > -1 && matches[active]) choose(matches[active]);
          } else if (e.key === 'Escape' && expanded) { e.stopPropagation(); setOpen(false); setActive(-1); }
        }} />
      <ul id="fstu-list" className="pick-list" role="listbox" aria-label="Matching students" hidden={!expanded} ref={listRef}
        onMouseDown={(e) => { /* mousedown keeps focus from leaving before the pick */
          const li = (e.target as HTMLElement).closest<HTMLElement>('[role=option]'); if (!li) return;
          e.preventDefault(); choose(shown[+li.dataset.i!]);
        }}>
        {expanded && (shown.length ? (
          <>
            {shown.map((s, i) => {
              const f = feeStatus(db, s);
              return (
                <li key={s.id} id={'fstu-o' + i} role="option" data-i={i} aria-selected={i === active}>
                  <span className="pick-name"><Marked text={s.name} q={q} /></span><span className={'pill ' + f[1]}>{f[0]}</span>
                  <span className="pick-meta"><Marked text={s.id} q={q} /> · Class {s.cls}, {s.group} · Roll {s.roll}</span>
                </li>
              );
            })}
            {matches.length > 8 && <li className="pick-more" role="presentation">{matches.length - 8} more. Keep typing to narrow down.</li>}
          </>
        ) : <li className="pick-more" role="presentation">No student matches “{q}”.</li>)}
      </ul>
      <span id="fstu-hint" className="pick-hint">Try “Nusrat”, “261014”, or “XI science 12”. Use ↑ ↓ and Enter to pick.</span>
    </div>
  );
}
