/**
 * File: src/App.tsx
 * Purpose: Defines the application routes and shared route guards.
 * Used by: src/main.tsx.
 * Notes: Route elements use React Router and lazy loading.
 */
import { lazy, Suspense, useLayoutEffect, type FC } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { PageLayout } from '@/components/layout';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';

const InsightsPage = lazy(() =>
  import('@/pages/InsightsPage').then(({ InsightsPage }) => ({ default: InsightsPage }))
);
const InsightDetailPage = lazy(() =>
  import('@/pages/InsightDetailPage').then(({ InsightDetailPage }) => ({
    default: InsightDetailPage,
  }))
);
const AdminGuard = lazy(() =>
  import('@/components/admin/AdminGuard').then(({ AdminGuard }) => ({ default: AdminGuard }))
);
const AdminPage = lazy(() =>
  import('@/pages/AdminPage').then(({ AdminPage }) => ({ default: AdminPage }))
);
const AdminLoginPage = lazy(() =>
  import('@/pages/AdminLoginPage').then(({ AdminLoginPage }) => ({ default: AdminLoginPage }))
);

const ScrollToTop: FC = () => {
  const { pathname, search, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
      });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, search, hash]);

  return null;
};

export const App: FC = () => (
  <BrowserRouter>
    <ScrollToTop />
    <Routes>
      <Route
        path="admin/login"
        element={
          <Suspense fallback={<main className="min-h-screen bg-[#f7f8f7]" />}>
            <AdminLoginPage />
          </Suspense>
        }
      />
      <Route
        path="admin"
        element={
          <Suspense fallback={<main className="min-h-screen bg-[#f7f8f7]" />}>
            <AdminGuard>
              <AdminPage />
            </AdminGuard>
          </Suspense>
        }
      />
      <Route element={<PageLayout />}>
        <Route index element={<HomePage />} />
        <Route
          path="insights"
          element={
            <Suspense fallback={<main className="min-h-screen" />}>
              <InsightsPage />
            </Suspense>
          }
        />
        <Route
          path="insights/:slug"
          element={
            <Suspense fallback={<main className="min-h-screen" />}>
              <InsightDetailPage />
            </Suspense>
          }
        />
        <Route path="404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
