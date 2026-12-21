/* Text size and high contrast, kept in localStorage and applied to <html>. */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

const SIZES = [87.5, 100, 112.5, 125, 137.5];

function read(k: string): string | null { try { return localStorage.getItem(k); } catch { return null; } }
function write(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* not kept */ } }

interface Display { resize: (step: -1 | 0 | 1) => void; contrast: boolean; toggleContrast: () => void }
const Ctx = createContext<Display | null>(null);

export function DisplayProvider({ children }: { children: ReactNode }) {
  const [size, setSize] = useState(() => { const i = +(read('pc-size') ?? 1); return i >= 0 && i < SIZES.length ? i : 1; });
  const [contrast, setContrast] = useState(() => read('pc-hc') === '1');
  useEffect(() => { document.documentElement.style.fontSize = SIZES[size] + '%'; write('pc-size', String(size)); }, [size]);
  useEffect(() => { document.documentElement.classList.toggle('hc', contrast); write('pc-hc', contrast ? '1' : '0'); }, [contrast]);
  const value = useMemo<Display>(() => ({
    resize: (step) => setSize((i) => (step === 0 ? 1 : Math.min(SIZES.length - 1, Math.max(0, i + step)))),
    contrast,
    toggleContrast: () => setContrast((c) => !c),
  }), [contrast]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useDisplay(): Display {
  const v = useContext(Ctx);
  if (!v) throw new Error('useDisplay needs a DisplayProvider');
  return v;
}
