/* The demo is served under a base path (/demo/ on GitHub Pages; see vite.config.ts).
   Links to static files and between the two apps go through asset() so they follow it. */
export const BASE = import.meta.env.BASE_URL;

/** '/files/x.pdf' -> '/demo/files/x.pdf' */
export function asset(path: string): string {
  return BASE + path.replace(/^\//, '');
}
