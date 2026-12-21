import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { useLang } from '../../i18n/lang';
import { DevContact } from '../../shared/DevContact';
import { DisplayProvider } from '../display';
import { Footer } from './Footer';
import { Header } from './Header';

/** Header, the routed page and footer; scrolls to the top when the page changes. */
export function Layout() {
  const { pathname, hash } = useLocation();
  const { lang } = useLang();
  useEffect(() => { if (!hash) window.scrollTo(0, 0); }, [pathname, hash]);
  return (
    <DisplayProvider>
      <Header />
      <Outlet />
      <Footer />
      <DevContact lang={lang} app="site" />
    </DisplayProvider>
  );
}
