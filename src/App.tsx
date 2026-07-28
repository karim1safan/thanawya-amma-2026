import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DataContext } from './context/DataContext';
import { ThemeProvider } from './context/ThemeContext';
import { useStudents } from './hooks/useStudents';
import Layout from './components/Layout';
import ErrorBoundary from './components/ErrorBoundary';

const HomePage = lazy(() => import('./pages/HomePage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const StatsPage = lazy(() => import('./pages/StatsPage'));
const AllStudentsPage = lazy(() => import('./pages/AllStudentsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]" role="status" aria-label="جاري التحميل">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-slate-500 dark:text-slate-400">جاري التحميل...</p>
      </div>
    </div>
  );
}

export default function App() {
  const data = useStudents();

  return (
    <DataContext.Provider value={data}>
      <ThemeProvider>
        <ErrorBoundary>
          <BrowserRouter>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route element={<Layout />}>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/stats" element={<StatsPage />} />
                  <Route path="/all" element={<AllStudentsPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Routes>
            </Suspense>
          </BrowserRouter>
        </ErrorBoundary>
      </ThemeProvider>
    </DataContext.Provider>
  );
}
