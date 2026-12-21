import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { LangProvider } from '../i18n/lang';
import { BASE } from '../shared/base';
import { Layout } from './components/Layout';
import { PAGES } from './pages';
import { COMPONENTS } from './routes';
import './styles/site.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LangProvider>
      <BrowserRouter basename={BASE.replace(/\/$/, '') || '/'}>
        <Routes>
          <Route element={<Layout />}>
            {PAGES.map((p) => {
              const C = COMPONENTS[p.id];
              return <Route key={p.id} path={p.path} element={<C />} />;
            })}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LangProvider>
  </StrictMode>,
);
