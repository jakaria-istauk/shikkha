import { useState, type Dispatch, type SetStateAction } from 'react';

/* Filters and choices that last while the portal is open (a page keeps its filter when you
   come back to it), as module-level state. */
const store = new Map<string, unknown>();

export function useSticky<T>(key: string, init: T | (() => T)): [T, Dispatch<SetStateAction<T>>] {
  const [v, setV] = useState<T>(() => (store.has(key) ? (store.get(key) as T) : typeof init === 'function' ? (init as () => T)() : init));
  const set: Dispatch<SetStateAction<T>> = (a) => setV((prev) => {
    const next = typeof a === 'function' ? (a as (p: T) => T)(prev) : a;
    store.set(key, next);
    return next;
  });
  return [v, set];
}
