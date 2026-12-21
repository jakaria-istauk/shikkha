import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import { BASE } from '../shared/base';
import { DevContact } from '../shared/DevContact';
import { App, OldHashRedirect } from './App';
import LoginPage from './pages/LoginPage';
import './portal.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={BASE + 'portal'}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/:page" element={<App />} />
        <Route path="*" element={<OldHashRedirect />} />
      </Routes>
    </BrowserRouter>
    <DevContact lang="en" app="portal" />
  </StrictMode>,
);
