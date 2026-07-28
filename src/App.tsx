import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DataContext } from './context/DataContext';
import { useStudents } from './hooks/useStudents';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import StatsPage from './pages/StatsPage';
import AllStudentsPage from './pages/AllStudentsPage';

export default function App() {
  const data = useStudents();

  return (
    <DataContext.Provider value={data}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/all" element={<AllStudentsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DataContext.Provider>
  );
}
