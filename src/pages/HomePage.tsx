import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';
import { useData } from '../context/DataContext';

export default function HomePage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { stats } = useData();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    if (/^\d+$/.test(trimmed)) {
      navigate(`/search?seat=${trimmed}`);
    } else {
      navigate(`/search?name=${encodeURIComponent(trimmed)}`);
    }
  };

  const total = stats?.totalStudents?.toLocaleString('ar-EG') ?? '...';
  const passed = stats?.statusCounts['ناجح دور أول']?.toLocaleString('ar-EG') ?? '...';
  const secondRound = stats?.statusCounts['دور ثان']?.toLocaleString('ar-EG') ?? '...';

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8">
      <div className="text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-3">
          نتيجة ثانوية عامة 2026
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-lg">الدور الأول - ابحث عن نتيجتك</p>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-xl" role="search">
        <div className="flex gap-2">
          <label htmlFor="search-input" className="sr-only">ابحث بالاسم أو رقم الجلوس</label>
          <input
            id="search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث بالاسم أو رقم الجلوس..."
            className="flex-1 px-5 py-3.5 rounded-xl border-2 border-slate-200 dark:border-slate-600 focus:border-primary focus:outline-none text-lg bg-white dark:bg-slate-800 dark:text-slate-100 shadow-sm"
          />
          <button
            type="submit"
            className="px-5 md:px-8 py-3.5 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary-dark transition-colors shadow-md cursor-pointer flex items-center gap-2"
            aria-label="بحث"
          >
            <FiSearch className="w-5 h-5" />
            <span className="hidden sm:inline">بحث</span>
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-xl text-center" aria-live="polite">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-700">
          <p className="text-2xl font-bold text-primary">{total}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">طالب وطالبة</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-700">
          <p className="text-2xl font-bold text-green-600">{passed}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">ناجح دور أول</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-700">
          <p className="text-2xl font-bold text-yellow-600">{secondRound}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">دور ثان</p>
        </div>
      </div>
    </div>
  );
}
