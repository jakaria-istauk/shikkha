/* Accounts: balances per account, cash book per account, and the receipts & payments account. */
import { useState } from 'react';
import type { Account } from '../../data/types';
import { Sel } from '../components/Bits';
import { DocHead } from '../components/Docs';
import { VoucherDialog } from '../components/VoucherDialog';
import { csv } from '../lib/csv';
import { ACCOUNTS, ACCT, ACCT_SHORT, balances, counted, flow } from '../lib/finance';
import { dt, sum, tk } from '../lib/format';
import { useSticky } from '../lib/sticky';
import { usePortal } from '../state';

type Tab = 'balances' | 'cashbook' | 'rp';
const TABS: [Tab, string][] = [['balances', 'Account balances'], ['cashbook', 'Cash book'], ['rp', 'Receipts & payments']];
const COLS = ['opening', 'inc', 'exp', 'tin', 'tout', 'closing'] as const;

function Balances() {
  const { db } = usePortal();
  const bal = balances(db);
  return (
    <div className="card">
      <div className="card-h"><h2>Account balances, FY {db.fy}</h2><span className="muted">1 Jul 2026 – {dt(db.today)}</span></div>
      <div className="tbl-wrap">
        <table>
          <thead><tr><th>Account</th><th className="num">Opening</th><th className="num">Receipts</th><th className="num">Payments</th><th className="num">Transfers in</th><th className="num">Transfers out</th><th className="num">Closing</th></tr></thead>
          <tbody>
            {ACCOUNTS.map((k) => {
              const b = bal[k];
              return (
                <tr key={k}>
                  <td><b>{ACCT[k]}</b></td><td className="num">{tk(b.opening)}</td><td className="num in">{tk(b.inc)}</td><td className="num out">{tk(b.exp)}</td>
                  <td className="num">{tk(b.tin)}</td><td className="num">{tk(b.tout)}</td><td className="num"><b>{tk(b.closing)}</b></td>
                </tr>
              );
            })}
          </tbody>
          <tfoot><tr><td>Total</td>{COLS.map((c) => <td key={c} className="num">{tk(sum(ACCOUNTS, (k) => bal[k][c]))}</td>)}</tr></tfoot>
        </table>
      </div>
      <p className="muted card-b" style={{ margin: 0, fontSize: '.88rem' }}>
        Transfers (contra vouchers) move money between these accounts, so they add up to the same total in and out and do not change the overall balance.
        Pending expense vouchers are not deducted until approved: {tk(sum(db.txns.filter((t) => t.status === 'Pending'), (t) => t.amount))} pending.
      </p>
    </div>
  );
}

function CashBook({ acc, setAcc }: { acc: Account; setAcc: (a: Account) => void }) {
  const { db } = usePortal();
  const rs = db.txns.filter((t) => counted(t) && flow(t, acc) !== 0);
  const din = sum(rs, (t) => Math.max(0, flow(t, acc))), dout = sum(rs, (t) => Math.max(0, -flow(t, acc)));
  let run = db.opening[acc];
  function exportCsv() {
    let b = db.opening[acc];
    csv('cashbook-' + acc + '.csv', [['Date', 'Voucher', 'Particulars', 'Debit', 'Credit', 'Balance'], ['2026-07-01', '', 'Opening balance', '', '', b],
      ...rs.map((t) => { const f = flow(t, acc); b += f; return [t.date, t.id, t.desc + (t.type === 'contra' ? ' (Contra ' + ACCT_SHORT[t.from!] + ' to ' + ACCT_SHORT[t.to!] + ')' : ''), f > 0 ? f : '', f < 0 ? -f : '', b]; })]);
  }
  return (
    <div className="card">
      <div className="card-h">
        <div className="toolbar"><Sel id="aacc" label="Account" opts={ACCOUNTS} value={acc} names={ACCT} onChange={(v) => setAcc(v as Account)} /></div>
        <button className="btn" id="acsv" onClick={exportCsv}>Export CSV</button>
      </div>
      <div className="tbl-wrap">
        <table>
          <thead><tr><th>Date</th><th>Voucher</th><th>Particulars</th><th className="num">Debit (in)</th><th className="num">Credit (out)</th><th className="num">Balance</th></tr></thead>
          <tbody>
            <tr><td className="muted">1 Jul 2026</td><td></td><td><b>Opening balance</b></td><td></td><td></td><td className="num"><b>{tk(run)}</b></td></tr>
            {rs.map((t) => {
              const f = flow(t, acc); run += f;
              return (
                <tr key={t.id}>
                  <td className="muted" style={{ whiteSpace: 'nowrap' }}>{dt(t.date)}</td><td>{t.id}</td>
                  <td>{t.desc}{t.type === 'contra' && <> <span className="pill neutral">Contra: {ACCT_SHORT[t.from!]} → {ACCT_SHORT[t.to!]}</span></>}</td>
                  <td className="num in">{f > 0 ? tk(f) : ''}</td><td className="num out">{f < 0 ? tk(-f) : ''}</td><td className="num">{tk(run)}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot><tr><td colSpan={3}>Closing balance</td><td className="num">{tk(din)}</td><td className="num">{tk(dout)}</td><td className="num">{tk(run)}</td></tr></tfoot>
        </table>
      </div>
    </div>
  );
}

function RpBody() {
  const { db } = usePortal();
  const inc: Record<string, number> = {}, exp: Record<string, number> = {};
  db.txns.forEach((t) => { if (!counted(t) || t.type === 'contra') return; const o = t.type === 'income' ? inc : exp; o[t.head] = (o[t.head] || 0) + t.amount; });
  const ti = sum(Object.values(inc)), te = sum(Object.values(exp)), openT = sum(Object.values(db.opening));
  const side = (o: Record<string, number>) => Object.keys(o).sort((a, b) => o[b] - o[a]).map((k) => <tr key={k}><td>{k}</td><td className="num">{tk(o[k])}</td></tr>);
  return (
    <>
      <div>
        <h3 style={{ margin: '0 0 6px', fontSize: '1rem' }} className="in">Receipts</h3>
        <table>
          <tbody><tr><td>Opening balance (all accounts)</td><td className="num">{tk(openT)}</td></tr>{side(inc)}</tbody>
          <tfoot><tr><td>Total</td><td className="num">{tk(openT + ti)}</td></tr></tfoot>
        </table>
      </div>
      <div>
        <h3 style={{ margin: '0 0 6px', fontSize: '1rem' }} className="out">Payments</h3>
        <table>
          <tbody>{side(exp)}<tr><td>Closing balance (all accounts)</td><td className="num">{tk(openT + ti - te)}</td></tr></tbody>
          <tfoot><tr><td>Total</td><td className="num">{tk(openT + ti)}</td></tr></tfoot>
        </table>
      </div>
    </>
  );
}

function ReceiptsPayments() {
  const { db, print } = usePortal();
  const inc = sum(db.txns.filter((t) => counted(t) && t.type === 'income'), (t) => t.amount);
  const exp = sum(db.txns.filter((t) => counted(t) && t.type === 'expense'), (t) => t.amount);
  return (
    <div className="card">
      <div className="card-h">
        <h2>Receipts &amp; payments account</h2>
        <button className="btn" id="aprint" onClick={() => print(<div className="doc"><DocHead sub={<>Receipts &amp; payments, FY {db.fy} (to {dt(db.today)})</>} /><RpBody /></div>)}>Print</button>
      </div>
      <div className="grid g-2 card-b" id="rpbody"><RpBody /></div>
      <p className="card-b muted" style={{ margin: 0, fontSize: '.88rem' }}>Surplus of receipts over payments this year: <b style={{ color: 'var(--ink)' }}>{tk(inc - exp)}</b></p>
    </div>
  );
}

export default function AccountsPage() {
  const [f, setF] = useSticky<{ tab: Tab; acc: Account }>('accounts', { tab: 'balances', acc: 'Cash' });
  const [voucher, setVoucher] = useState(false);
  return (
    <>
      <div className="acc-bar mb no-print">
        <div className="toolbar" role="tablist">
          {TABS.map(([t, label]) => (
            <button key={t} className={'btn' + (f.tab === t ? ' btn-p' : '')} role="tab" aria-selected={f.tab === t} onClick={() => setF((o) => ({ ...o, tab: t }))}>{label}</button>
          ))}
        </div>
        <button className="btn btn-p" id="avou" onClick={() => setVoucher(true)}>+ New voucher</button>
      </div>
      <div id="atab">
        {f.tab === 'balances' ? <Balances /> : f.tab === 'cashbook' ? <CashBook acc={f.acc} setAcc={(acc) => setF((o) => ({ ...o, acc }))} /> : <ReceiptsPayments />}
      </div>
      <VoucherDialog open={voucher} onClose={() => setVoucher(false)} />
    </>
  );
}
