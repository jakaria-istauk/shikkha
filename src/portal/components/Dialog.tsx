/* A modal <dialog>, open while `open` is true. Escape or the × button calls onClose. */
import { useEffect, useRef, type CSSProperties, type FormEvent, type ReactNode } from 'react';

interface Props { open: boolean; onClose: () => void; children: ReactNode; style?: CSSProperties; labelledBy?: string }

export function Dialog({ open, onClose, children, style, labelledBy }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return <dialog ref={ref} style={style} aria-labelledby={labelledBy} onClose={onClose}>{open && children}</dialog>;
}

export function DialogHead({ title, onClose, children, id }: { title: ReactNode; onClose: () => void; children?: ReactNode; id?: string }) {
  const x = <button className="x" type="button" aria-label="Close" onClick={onClose}>×</button>;
  return (
    <div className="card-h">
      <h2 id={id}>{title}</h2>
      {children ? <div className="toolbar">{children}{x}</div> : x}
    </div>
  );
}

export type FormValues = Record<string, string>;

/** Title, form fields, Cancel and Save. onSubmit gets the form's values; return false to keep it open. */
export function FormDialog({ open, title, onClose, onSubmit, children }: {
  open: boolean; title: string; onClose: () => void; onSubmit: (v: FormValues, form: HTMLFormElement) => boolean | void; children: ReactNode;
}) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const o: FormValues = {};
    new FormData(e.currentTarget).forEach((v, k) => { o[k] = typeof v === 'string' ? v : v.name; });
    if (onSubmit(o, e.currentTarget) !== false) onClose();
  }
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogHead title={title} onClose={onClose} />
      <form method="dialog" onSubmit={submit}>
        {children}
        <div className="actions">
          <button className="btn" type="button" onClick={onClose}>Cancel</button>
          <button className="btn btn-p" type="submit">Save</button>
        </div>
      </form>
    </Dialog>
  );
}
