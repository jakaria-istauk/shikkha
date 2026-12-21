/* Portal state: the college data (changed in place, then committed to localStorage), the
   signed-in user, and app-wide actions: toast, print, marksheet dialog. */
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react';
import { SEED } from '../data/seed';
import { clone, load, save, type DB } from '../data/store';
import type { Student } from '../data/types';
import { ROLES, type Session } from './lib/session';
import { allowed as allowedFor, type PageId } from './pages';

export interface Portal {
  db: DB;
  /** save the data after changing it in place, and re-render */
  commit: () => void;
  /** put back the sample data */
  reset: () => void;
  session: Session;
  user: { label: string; name: string };
  isAdmin: boolean;
  allowed: (page: string) => page is PageId;
  student: (id: string) => Student | undefined;
  toast: (msg: string) => void;
  print: (doc: ReactNode) => void;
  showMarksheet: (sid: string) => void;
}

const Ctx = createContext<Portal | null>(null);

interface UI { toast: (m: string) => void; print: (d: ReactNode) => void; showMarksheet: (sid: string) => void }

export function PortalProvider({ session, ui, children }: { session: Session; ui: UI; children: ReactNode }) {
  const ref = useRef<DB>(null as unknown as DB);
  if (!ref.current) ref.current = load();
  const [tick, setTick] = useState(0);
  const commit = useCallback(() => { save(ref.current); setTick((t) => t + 1); }, []);
  const reset = useCallback(() => { ref.current = clone(SEED); save(ref.current); setTick((t) => t + 1); }, []);
  const value = useMemo<Portal>(() => {
    const db = ref.current;
    let s = session, user = ROLES[session.role];
    if (session.role === 'student') {
      const me = db.students.find((x) => x.id === session.sid) || db.students[0];
      s = { ...session, sid: me.id }; user = { ...user, name: me.name };
    }
    return {
      db, commit, reset, session: s, user, isAdmin: s.role === 'admin',
      allowed: (p: string): p is PageId => allowedFor(p, s.role),
      student: (id) => db.students.find((x) => x.id === id),
      ...ui,
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick, session, commit, reset, ui]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePortal(): Portal {
  const v = useContext(Ctx);
  if (!v) throw new Error('usePortal needs a PortalProvider');
  return v;
}
