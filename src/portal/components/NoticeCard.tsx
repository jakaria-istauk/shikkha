import { Link } from 'react-router';
import { dt } from '../lib/format';
import { usePortal } from '../state';

/** The five newest notices, drafts included. */
export function NoticeCard() {
  const { db } = usePortal();
  const list = db.notices.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5);
  return (
    <div className="card">
      <div className="card-h"><h2>Latest notices</h2><Link to="/notices">Manage</Link></div>
      <div className="card-b">
        {list.map((n) => (
          <div key={n.id} style={{ padding: '6px 0', borderBottom: '1px solid var(--line)' }}>
            {n.title}
            <div className="muted" style={{ fontSize: '.85rem' }}>{dt(n.date)} · {n.cat}{n.published ? '' : ' · draft'}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
