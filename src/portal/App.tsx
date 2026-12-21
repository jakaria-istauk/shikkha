/* A signed-in page: checks the session and the role's access, then shows the page in the shell. */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Navigate, useLocation, useParams } from 'react-router';
import { Dialog, DialogHead } from './components/Dialog';
import { Marksheet } from './components/Docs';
import { Shell } from './components/Shell';
import { homeOf, readSession } from './lib/session';
import { allowed, type PageId } from './pages';
import { PortalProvider, usePortal } from './state';
import AccountsPage from './pages/AccountsPage';
import DashboardPage from './pages/DashboardPage';
import FeesPage from './pages/FeesPage';
import LedgerPage from './pages/LedgerPage';
import MePage from './pages/MePage';
import NoticesPage from './pages/NoticesPage';
import ResultsPage from './pages/ResultsPage';
import StudentsPage from './pages/StudentsPage';

const VIEWS: Record<PageId, () => ReactNode> = {
  dashboard: () => <DashboardPage />,
  me: () => <MePage />,
  students: () => <StudentsPage />,
  results: () => <ResultsPage />,
  notices: () => <NoticesPage />,
  fees: () => <FeesPage />,
  income: () => <LedgerPage key="income" type="income" />,
  expense: () => <LedgerPage key="expense" type="expense" />,
  accounts: () => <AccountsPage />,
};

/** Old links: /portal/#fees?sid=1 (or /portal/index.html#fees) to /fees?sid=1. */
export function OldHashRedirect() {
  const { hash } = useLocation();
  const session = readSession();
  if (!session) return <Navigate to="/login" replace />;
  const [page, query] = hash.slice(1).split('?');
  const to = allowed(page, session.role) ? '/' + page + (query ? '?' + query : '') : '/' + homeOf(session.role);
  return <Navigate to={to} replace />;
}

function MarksheetDialog({ sid, onClose, onPrint }: { sid: string | null; onClose: () => void; onPrint: (sid: string) => void }) {
  const { db } = usePortal();
  return (
    <Dialog open={!!sid} onClose={onClose} style={{ width: 'min(760px, calc(100vw - 32px))' }}>
      {sid && (
        <>
          <DialogHead title="Marksheet" onClose={onClose}>
            <button className="btn btn-p btn-sm" id="msp" onClick={() => { onClose(); onPrint(sid); }}>Print</button>
          </DialogHead>
          <Marksheet db={db} sid={sid} />
        </>
      )}
    </Dialog>
  );
}

function PrintMarksheet({ sid }: { sid: string }) {
  const { db } = usePortal();
  return <Marksheet db={db} sid={sid} />;
}

export function App() {
  const { page = '' } = useParams();
  const session = useMemo(readSession, []);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [printDoc, setPrintDoc] = useState<{ doc: ReactNode } | null>(null);
  const [msid, setMsid] = useState<string | null>(null);
  const timer = useRef<number>(0);

  const toast = useCallback((m: string) => {
    setToastMsg(m);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToastMsg(null), 2600);
  }, []);
  const print = useCallback((doc: ReactNode) => setPrintDoc({ doc }), []);
  /* the document is in the print area before the print dialog opens */
  useEffect(() => {
    if (!printDoc) return;
    document.body.classList.add('printing');
    const t = setTimeout(() => { window.print(); document.body.classList.remove('printing'); }, 50);
    return () => clearTimeout(t);
  }, [printDoc]);
  const ui = useMemo(() => ({ toast, print, showMarksheet: setMsid }), [toast, print]);

  if (!session) return <Navigate to="/login" replace />;
  /* unknown or forbidden page (or /portal/index.html#fees from an old link) */
  if (!allowed(page, session.role)) return <OldHashRedirect />;
  return (
    <PortalProvider session={session} ui={ui}>
      <Shell page={page} printDoc={printDoc?.doc} toast={toastMsg}>{VIEWS[page]()}</Shell>
      <MarksheetDialog sid={msid} onClose={() => setMsid(null)} onPrint={(sid) => print(<PrintMarksheet sid={sid} />)} />
    </PortalProvider>
  );
}
