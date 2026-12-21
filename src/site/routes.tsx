/* The site's routes. Each page id in pages.ts is served at /<id>; a notice at /notices/<id>. */
import type { ComponentType } from 'react';
import AccessibilityPage from './pages/AccessibilityPage';
import AdmissionPage from './pages/AdmissionPage';
import ApaPage from './pages/ApaPage';
import CalendarPage from './pages/CalendarPage';
import CitizenCharterPage from './pages/CitizenCharterPage';
import ContactPage from './pages/ContactPage';
import DepartmentsPage from './pages/DepartmentsPage';
import DownloadsPage from './pages/DownloadsPage';
import FeedbackPage from './pages/FeedbackPage';
import FeesPage from './pages/FeesPage';
import FormerPrincipalsPage from './pages/FormerPrincipalsPage';
import GalleryPage from './pages/GalleryPage';
import GoverningBodyPage from './pages/GoverningBodyPage';
import GrsPage from './pages/GrsPage';
import HistoryPage from './pages/HistoryPage';
import HomePage from './pages/HomePage';
import InfrastructurePage from './pages/InfrastructurePage';
import IntegrityPage from './pages/IntegrityPage';
import NoticePage from './pages/NoticePage';
import NoticesPage from './pages/NoticesPage';
import PrincipalPage from './pages/PrincipalPage';
import PrivacyPage from './pages/PrivacyPage';
import ResultsPage from './pages/ResultsPage';
import RoutinePage from './pages/RoutinePage';
import RtiPage from './pages/RtiPage';
import SearchPage from './pages/SearchPage';
import SitemapPage from './pages/SitemapPage';
import StaffPage from './pages/StaffPage';
import SyllabusPage from './pages/SyllabusPage';
import TeachersPage from './pages/TeachersPage';

/** page id to component */
export const COMPONENTS: Record<string, ComponentType> = {
  home: HomePage,
  history: HistoryPage,
  principal: PrincipalPage,
  'governing-body': GoverningBodyPage,
  'former-principals': FormerPrincipalsPage,
  infrastructure: InfrastructurePage,
  departments: DepartmentsPage,
  teachers: TeachersPage,
  staff: StaffPage,
  routine: RoutinePage,
  calendar: CalendarPage,
  syllabus: SyllabusPage,
  admission: AdmissionPage,
  notices: NoticesPage,
  notice: NoticePage,
  results: ResultsPage,
  'citizen-charter': CitizenCharterPage,
  rti: RtiPage,
  grs: GrsPage,
  apa: ApaPage,
  integrity: IntegrityPage,
  gallery: GalleryPage,
  contact: ContactPage,
  fees: FeesPage,
  downloads: DownloadsPage,
  accessibility: AccessibilityPage,
  privacy: PrivacyPage,
  sitemap: SitemapPage,
  feedback: FeedbackPage,
  search: SearchPage,
};
