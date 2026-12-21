/* Form checking shared by the contact, feedback and results forms: errors per field, an error
   summary whose links move focus to the field, and live re-checking once the summary shows. */
import { useRef, useState, type FormEvent } from 'react';
import { T } from '../i18n/lang';

/** field id to [Bangla, English] message */
export type Errors = Record<string, [string, string]>;

export function useFormCheck(check: (form: HTMLFormElement) => Errors) {
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const shown = Object.keys(errors).length > 0;
  return {
    formRef,
    summaryRef,
    errors,
    /** true when the form is valid; otherwise shows the errors and focuses the summary */
    submit(e: FormEvent): boolean {
      e.preventDefault();
      const errs = check(formRef.current!);
      setErrors(errs);
      if (Object.keys(errs).length) {
        setTimeout(() => summaryRef.current?.focus());
        return false;
      }
      return true;
    },
    /** call on input/change: re-checks while the summary is showing */
    recheck() {
      if (shown) setErrors(check(formRef.current!));
    },
    clear() {
      setErrors({});
    },
    /** props for a field: aria-invalid when it has an error */
    invalid(id: string) {
      return errors[id] ? true : undefined;
    },
  };
}

export function ErrorSummary({
  errors,
  focus,
  summaryRef,
  heading = ['অনুগ্রহ করে নিচের বিষয়গুলো ঠিক করুন', 'Please fix the following'],
}: {
  errors: Errors;
  focus?: (id: string) => void;
  summaryRef: React.RefObject<HTMLDivElement | null>;
  heading?: [string, string];
}) {
  const ids = Object.keys(errors);
  return (
    <div className="err-summary" id="err-sum" role="alert" tabIndex={-1} hidden={!ids.length} ref={summaryRef}>
      <h2>
        <T en={heading[1]}>{heading[0]}</T>
      </h2>
      <ul id="err-list">
        {ids.map((id) => (
          <li key={id}>
            <a
              href={'#' + id}
              onClick={(ev) => {
                ev.preventDefault();
                focus ? focus(id) : document.getElementById(id)?.focus();
              }}
            >
              <T en={errors[id][1]}>{errors[id][0]}</T>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The error text under a field. */
export function FieldError({ id, errors }: { id: string; errors: Errors }) {
  const e = errors[id];
  return (
    <span className="error" id={id + '-err'}>
      {e && <T en={e[1]}>{e[0]}</T>}
    </span>
  );
}

/** A reference number like PC-20261221-4821. */
export function refNo(prefix: string): string {
  const d = new Date();
  return (
    prefix +
    '-' +
    d.getFullYear() +
    String(d.getMonth() + 1).padStart(2, '0') +
    String(d.getDate()).padStart(2, '0') +
    '-' +
    String(Math.floor(1000 + Math.random() * 9000))
  );
}

export const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
