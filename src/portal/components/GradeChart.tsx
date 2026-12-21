import type { Result } from '../../data/store';
import { BarChart } from './BarChart';

const GS = ['A+', 'A', 'A-', 'B', 'C', 'D', 'F'];

/** Number of students by grade. */
export function GradeChart({ res }: { res: Result[] }) {
  const counts = GS.map((g) => res.filter((r) => r.letter === g).length);
  return (
    <BarChart label="Number of students by grade" cats={GS} fmt={(v) => v + ' students'} short={(v) => Math.round(v)} height={220}
      tipTitle={(i) => 'Grade ' + GS[i]} series={[{ name: 'Students', color: 'var(--income)', values: counts }]} />
  );
}
