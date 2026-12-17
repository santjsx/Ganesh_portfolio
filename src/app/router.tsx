import { lazy, Suspense } from 'react';
import type { Portfolio } from '@/data/schema';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PortfolioPage } from '@/pages/PortfolioPage';

const Admin = lazy(() => import('@/admin/Admin'));

export function AppRouter({ content }: { content?: Portfolio }) {
  return (
    <Routes>
      <Route path="/" element={<PortfolioPage content={content} />} />
      <Route
        path="/admin"
        element={
          <Suspense fallback={<p>Opening studio…</p>}>
            <Admin />
          </Suspense>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
