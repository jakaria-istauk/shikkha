/* Notices shown on the public website: add, publish or unpublish, delete. */
import { useState } from 'react';
import type { Notice } from '../../data/types';
import { FormDialog } from '../components/Dialog';
import { dt } from '../lib/format';
import { usePortal } from '../state';

const CATS = ['General', 'Exam', 'Result', 'Admission', 'Holiday', 'Event'];
function paras(t: string | undefined): string[] { return String(t || '').split(/\n+/).map((x) => x.trim()).filter(Boolean); }

export default function NoticesPage() {
  const { db, commit, toast } = usePortal();
  const [adding, setAdding] = useState(false);
  const list = db.notices.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <>
      <div className="card">
        <div className="card-h"><h2>Notices on the public website</h2><button className="btn btn-p" id="nadd" onClick={() => setAdding(true)}>+ New notice</button></div>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Date</th><th>Title</th><th>Category</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {list.map((n) => (
                <tr key={n.id}>
                  <td className="muted" style={{ whiteSpace: 'nowrap' }}>{dt(n.date)}</td><td>{n.title}</td><td>{n.cat}</td>
                  <td>{n.published ? <span className="pill good">Published</span> : <span className="pill neutral">Draft</span>}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <button className="btn btn-sm" onClick={() => { n.published = !n.published; commit(); }}>{n.published ? 'Unpublish' : 'Publish'}</button>{' '}
                    <button className="btn btn-sm btn-danger" aria-label={'Delete notice: ' + n.title}
                      onClick={() => { db.notices = db.notices.filter((x) => x.id !== n.id); commit(); toast('Notice deleted'); }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <FormDialog open={adding} title="New notice" onClose={() => setAdding(false)}
        onSubmit={(o) => {
          const n: Notice = { id: Date.now(), date: o.date, title: o.title.trim(), cat: o.cat, published: !!o.pub };
          if (o.titleBn.trim()) n.titleBn = o.titleBn.trim();
          if (paras(o.body).length) n.body = paras(o.body);
          if (paras(o.bodyBn).length) n.bodyBn = paras(o.bodyBn);
          db.notices.push(n); commit();
          toast('Notice saved' + (n.published ? ', shown on the website' : ''));
        }}>
        <label className="field">Title (English)<input name="title" required maxLength={140} /></label>
        <label className="field">Title (Bangla, optional)<input name="titleBn" maxLength={140} lang="bn" /></label>
        <div className="row">
          <label className="field">Date<input type="date" name="date" required defaultValue={db.today} /></label>
          <label className="field">Category<select name="cat">{CATS.map((c) => <option key={c}>{c}</option>)}</select></label>
        </div>
        <label className="field">Details (English, optional)<textarea name="body" maxLength={2000} placeholder="One paragraph per line" /></label>
        <label className="field">Details (Bangla, optional)<textarea name="bodyBn" maxLength={2000} lang="bn" /></label>
        <label className="field">Attachment (PDF)<input type="file" name="file" accept="application/pdf" /><span style={{ fontSize: '.8rem' }}>Prototype: the file is not uploaded.</span></label>
        <label className="field" style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}><input type="checkbox" name="pub" defaultChecked /> Publish now</label>
      </FormDialog>
    </>
  );
}
