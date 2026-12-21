/* Small shared pieces: KPI card, select field, grade pills, horizontal bars. */
import type { ReactNode } from 'react';

export function Kpi({ label, value, note }: { label: string; value: ReactNode; note: ReactNode }) {
  return <div className="card kpi"><small>{label}</small><b>{value}</b><span className="delta">{note}</span></div>;
}

export function Sel({ id, label, opts, value, names, onChange, name }: {
  id?: string; label: string; opts: string[]; value: string; names?: Record<string, string>; onChange: (v: string) => void; name?: string;
}) {
  return (
    <label className="field">{label}
      <select id={id} name={name} value={value} onChange={(e) => onChange(e.target.value)}>
        {opts.map((o) => <option key={o} value={o}>{names?.[o] ?? o}</option>)}
      </select>
    </label>
  );
}

export function GradePill({ letter }: { letter: string }) {
  return <span className={'pill ' + (letter === 'F' ? 'bad' : letter === 'A+' ? 'good' : 'neutral')}>{letter}</span>;
}

export function GradeCell({ g, fourth, absent }: { g: [string, number]; fourth?: boolean; absent: boolean }) {
  if (absent) return <span className="pill bad">Absent · F</span>;
  return <span className={g[1] === 0 && !fourth ? 'gp f' : 'gp'} style={{ display: 'inline', fontSize: '.9rem' }}>{g[0]} ({g[1].toFixed(2)})</span>;
}

export function HBars({ items, color, fmt }: { items: { label: string; value: number }[]; color: string; fmt: (v: number) => string }) {
  if (!items.length) return <div className="empty">No data for this filter.</div>;
  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <div className="hb">
      {items.map((i) => (
        <div className="hb-row" key={i.label}>
          <span className="hb-l">{i.label}</span>
          <span className="hb-track"><span className="hb-bar" style={{ width: Math.max(1.5, (i.value / max) * 100) + '%', background: color }} /></span>
          <span className="hb-v num">{fmt(i.value)}</span>
        </div>
      ))}
    </div>
  );
}

export function Row({ children }: { children: ReactNode }) {
  return <div style={{ padding: '6px 0', borderBottom: '1px solid var(--line)' }}>{children}</div>;
}
