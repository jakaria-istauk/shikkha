import { usePortal } from '../state';

/** The principal approves a pending expense voucher. */
export function ApproveButton({ id }: { id: string }) {
  const { db, commit, toast } = usePortal();
  return (
    <button className="btn btn-sm" onClick={() => {
      const t = db.txns.find((x) => x.id === id); if (!t) return;
      t.status = 'Approved'; commit(); toast(t.id + ' approved');
    }}>Approve</button>
  );
}
