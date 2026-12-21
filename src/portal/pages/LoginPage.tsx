/* Sign in: pick a role; any password works in the prototype. Forgot password shows what would
   happen and sends nothing. */
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { Dialog } from '../components/Dialog';
import { homeOf, keptSession, writeSession, type Role } from '../lib/session';
import './login.css';
import { asset } from '../../shared/base';

const USERS: Record<Role, [string, string, string]> = {
  admin: ['Principal', 'User ID', 'principal'],
  accountant: ['Accounts', 'User ID', 'accounts'],
  teacher: ['Teacher', 'User ID', 't.nasrin'],
  student: ['Student', 'Student ID', '263022'],
};

function ForgotDialog({ open, onClose, uid0 }: { open: boolean; onClose: () => void; uid0: string }) {
  const [uid, setUid] = useState(uid0);
  const [mob, setMob] = useState('');
  const [errs, setErrs] = useState<{ uid: string; mob: string }>({ uid: '', mob: '' });
  const [done, setDone] = useState<{ who: string; end: string } | null>(null);
  const uidRef = useRef<HTMLInputElement>(null), mobRef = useRef<HTMLInputElement>(null), doneRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (open) { setUid(uid0); setMob(''); setErrs({ uid: '', mob: '' }); setDone(null); setTimeout(() => uidRef.current?.focus()); } }, [open, uid0]);
  useEffect(() => { if (done) doneRef.current?.focus(); }, [done]);

  function submit(e: FormEvent) {
    e.preventDefault();
    const u = uid.trim(), m = mob.replace(/[\s-]/g, '');
    const next = {
      uid: u ? '' : 'Enter your user ID or student ID.',
      mob: !m ? 'Enter your registered mobile number.' : /^(\+?88)?01[3-9]\d{8}$/.test(m) ? '' : 'Enter an 11-digit mobile number starting with 01, for example 01712345678.',
    };
    setErrs(next);
    if (next.uid) { uidRef.current?.focus(); return; }
    if (next.mob) { mobRef.current?.focus(); return; }
    setDone({ who: '“' + u + '”', end: m.slice(-3) });
  }

  return (
    <Dialog open={open} onClose={onClose} labelledBy="fp-h">
      <div className="card-h"><h2 id="fp-h">Reset your password</h2><button className="x" type="button" aria-label="Close" onClick={onClose}>×</button></div>
      <form id="fpf" noValidate onSubmit={submit}>
        <div id="fp-step" hidden={!!done}>
          <p style={{ margin: '0 0 12px' }} className="muted">Enter your user ID (staff) or student ID and the mobile number registered with the college office. We send a 6-digit reset code by SMS.</p>
          <label className="field">User ID or student ID
            <input name="uid" id="fp-uid" ref={uidRef} autoComplete="username" required aria-describedby="fp-uid-e" aria-invalid={errs.uid ? 'true' : 'false'} value={uid} onChange={(e) => setUid(e.target.value)} />
            <span className="ferr" id="fp-uid-e">{errs.uid}</span>
          </label>
          <label className="field">Registered mobile
            <input name="mob" id="fp-mob" ref={mobRef} type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX" required aria-describedby="fp-mob-e" aria-invalid={errs.mob ? 'true' : 'false'} value={mob} onChange={(e) => setMob(e.target.value)} />
            <span className="ferr" id="fp-mob-e">{errs.mob}</span>
          </label>
          <div className="actions"><button className="btn" type="button" onClick={onClose}>Cancel</button><button className="btn btn-p" type="submit">Send reset code</button></div>
        </div>
        <div id="fp-done" hidden={!done} tabIndex={-1} ref={doneRef}>
          <p style={{ margin: '0 0 10px' }}><b>Check your phone.</b> If <span id="fp-who">{done?.who}</span> matches our records, a reset code has been sent to the mobile number ending in <span id="fp-end">{done?.end}</span>. The code is valid for 10 minutes.</p>
          <p className="note" style={{ margin: '0 0 12px' }}>Prototype: no SMS is sent and nothing leaves this browser. Any password works on the sign-in page. Forgot your user ID? Ask the college office (Room 101) or call 01700-000111.</p>
          <div className="actions"><button className="btn btn-p" type="button" onClick={onClose}>Back to sign in</button></div>
        </div>
      </form>
    </Dialog>
  );
}

export default function LoginPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>('admin');
  const [user, setUser] = useState(USERS.admin[2]);
  const [keep, setKeep] = useState(false);
  const [forgot, setForgot] = useState(false);
  const forgotRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { document.title = 'Portal login · Shikkha Model College'; }, []);

  /* already signed in with "keep me signed in": go straight to the portal */
  const kept = keptSession();
  if (kept) return <Navigate to={'/' + homeOf(kept.role)} replace />;

  function submit(e: FormEvent) {
    e.preventDefault();
    writeSession({ role, sid: role === 'student' ? user.trim() : '' }, keep);
    navigate('/' + homeOf(role));
  }

  return (
    <div className="login-page">
      <div className="art" aria-hidden="true">
        <h1>Shikkha Model College portal</h1>
        <p>Results, fees, income, expense and accounts in one place for the principal, accounts office, teachers and students.</p>
      </div>
      <main className="pane">
        <div className="box">
          <a className="brand" href={asset("/")}><span className="logo" aria-hidden="true">শ</span><span><b>Shikkha Model College</b><span className="muted">Management portal</span></span></a>
          <h2 style={{ margin: '0 0 14px' }}>Sign in</h2>
          <form id="login" noValidate onSubmit={submit}>
            <fieldset className="roles">
              <legend>I am</legend>
              {(Object.keys(USERS) as Role[]).map((r) => (
                <label key={r}>
                  <input type="radio" name="role" value={r} checked={role === r} onChange={() => { setRole(r); setUser(USERS[r][2]); }} />
                  <span>{USERS[r][0]}</span>
                </label>
              ))}
            </fieldset>
            <label className="field"><span id="ulabel">{USERS[role][1]}</span><input name="user" id="user" autoComplete="username" required value={user} onChange={(e) => setUser(e.target.value)} /></label>
            <label className="field">Password<input name="pass" type="password" autoComplete="current-password" required defaultValue="demo1234" /></label>
            <div className="row2">
              <label style={{ display: 'flex', gap: 6, alignItems: 'center' }}><input type="checkbox" name="keep" id="keep" aria-describedby="keep-h" checked={keep} onChange={(e) => setKeep(e.target.checked)} /> Keep me signed in</label>
              <button type="button" className="linkbtn" id="forgot" aria-haspopup="dialog" ref={forgotRef} onClick={() => setForgot(true)}>Forgot password?</button>
            </div>
            <p className="hint" id="keep-h">On a shared computer, leave this off. You stay signed in only until you close the browser.</p>
            <button className="btn btn-p" type="submit" style={{ width: '100%', justifyContent: 'center', padding: 10 }}>Sign in</button>
            <p className="note">Prototype: any password works and nothing is sent anywhere. A live portal needs server-side login, HTTPS and role checks.</p>
          </form>
        </div>
      </main>
      <ForgotDialog open={forgot} uid0={user} onClose={() => { setForgot(false); forgotRef.current?.focus(); }} />
    </div>
  );
}
