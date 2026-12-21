/* Builds the site search index in the browser: renders every page in Bangla and in English and
   keeps the text of its main content. Loaded only by the search page. */
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { LangProvider, type Lang } from '../i18n/lang';
import { DisplayProvider } from './display';
import { PAGES, type PageInfo } from './pages';
import { COMPONENTS } from './routes';

export interface Indexed {
  page: PageInfo;
  bn: string;
  en: string;
}

function text(id: string, lang: Lang): string {
  const C = COMPONENTS[id];
  const html = renderToStaticMarkup(
    <LangProvider fixed={lang}>
      <DisplayProvider>
        <MemoryRouter>
          <C />
        </MemoryRouter>
      </DisplayProvider>
    </LangProvider>,
  );
  const main = new DOMParser().parseFromString(html, 'text/html').querySelector('main');
  if (!main) return '';
  /* only the page's own content: not the breadcrumb, title or section menu */
  main.querySelectorAll('script,style,.crumbs,#page-title,.side-nav').forEach((x) => x.remove());
  /* join text nodes with spaces so words in neighbouring blocks stay apart */
  const walk = document.createTreeWalker(main, NodeFilter.SHOW_TEXT), bits: string[] = [];
  for (let n = walk.nextNode(); n; n = walk.nextNode()) bits.push(n.nodeValue ?? '');
  return bits.join(' ').replace(/\s+/g, ' ').trim();
}

export function buildIndex(): Indexed[] {
  return PAGES.filter((p) => p.extra !== 2 && p.id !== 'search').map((page) => ({
    page,
    bn: text(page.id, 'bn'),
    en: text(page.id, 'en'),
  }));
}
