/* Grouped bar chart in SVG with a tooltip on hover or keyboard focus. */
import { useRef, useState, type ReactNode } from 'react';

export interface Series { name: string; color: string; values: number[] }
interface Props {
  label: string; cats: string[]; series: Series[]; fmt: (v: number) => string; short?: (v: number) => string | number;
  height?: number; tipTitle?: (i: number) => string; tipExtra?: (i: number) => ReactNode;
}

function niceMax(v: number): number {
  const p = Math.pow(10, Math.floor(Math.log10(v || 1))), f = v / p;
  const steps = [1, 1.2, 1.6, 2, 2.4, 3, 4, 5, 6, 8, 10]; /* each divides cleanly into 4 ticks */
  for (const s of steps) if (f <= s) return s * p;
  return 10 * p;
}
function barPath(x: number, y: number, w: number, hgt: number, r: number): string {
  r = Math.min(r, w / 2, hgt); if (hgt <= 0) return '';
  return 'M' + x + ',' + (y + hgt) + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + hgt) + 'Z';
}

export function BarChart({ label, cats, series, fmt, short = String, height = 240, tipTitle, tipExtra }: Props) {
  const W = 640, H = height, pl = 52, pr = 8, pt = 10, pb = 26;
  const max = niceMax(Math.max(...series.flatMap((s) => s.values), 1)), ih = H - pt - pb, gw = (W - pl - pr) / cats.length;
  const ns = series.length, bw = Math.min(30, (gw * 0.62 - (ns - 1) * 2) / ns);
  const y = (v: number) => pt + ih - (v / max) * ih;
  const svgRef = useRef<SVGSVGElement>(null);
  const [tip, setTip] = useState<{ i: number; left: number; top: number } | null>(null);

  function show(ci: number) {
    const sv = svgRef.current; if (!sv) return;
    const sc = sv.clientWidth / W;
    const top = Math.min(...series.map((s) => y(s.values[ci])));
    setTip({ i: ci, left: Math.max(70, Math.min(sv.clientWidth - 70, (pl + gw * ci + gw / 2) * sc)), top: top * sc });
  }

  return (
    <>
      {ns > 1 && (
        <div className="legend">
          {series.map((s) => <span key={s.name}><i style={{ background: s.color }} />{s.name}</span>)}
        </div>
      )}
      <div className="chart">
        <svg viewBox={'0 0 ' + W + ' ' + H} role="img" aria-label={label} ref={svgRef}>
          {[0, 1, 2, 3, 4].map((i) => {
            const v = (max * i) / 4, yy = y(v);
            return (
              <g key={i}>
                <line className="grid-line" x1={pl} x2={W - pr} y1={yy} y2={yy} />
                <text className="axis" x={pl - 8} y={yy + 4} textAnchor="end">{short(v)}</text>
              </g>
            );
          })}
          {cats.map((c, ci) => {
            const gx = pl + gw * ci + (gw - (bw * ns + (ns - 1) * 2)) / 2;
            return (
              <g key={c}>
                {series.map((s, si) => {
                  const v = s.values[ci], yy = y(v);
                  return <path key={s.name} className="mark" d={barPath(gx + si * (bw + 2), yy, bw, pt + ih - yy, 4)} fill={s.color} />;
                })}
                <text className="axis" x={pl + gw * ci + gw / 2} y={H - 8} textAnchor="middle">{c}</text>
                <rect className="hit" x={pl + gw * ci} y={pt} width={gw} height={ih} tabIndex={0}
                  aria-label={c + ': ' + series.map((s) => s.name + ' ' + fmt(s.values[ci])).join(', ')}
                  onMouseEnter={() => show(ci)} onFocus={() => show(ci)} onMouseLeave={() => setTip(null)} onBlur={() => setTip(null)} />
              </g>
            );
          })}
          <line x1={pl} x2={W - pr} y1={pt + ih} y2={pt + ih} stroke="#b9c4bf" />
        </svg>
        <div className="tip" style={tip ? { display: 'block', left: tip.left + 'px', top: tip.top + 'px' } : undefined}>
          {tip && (
            <>
              <b>{tipTitle ? tipTitle(tip.i) : cats[tip.i]}</b>
              {series.map((s) => <div key={s.name}><i style={{ background: s.color }} />{s.name}: {fmt(s.values[tip.i])}</div>)}
              {tipExtra?.(tip.i)}
            </>
          )}
        </div>
      </div>
    </>
  );
}
