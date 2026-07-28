import { useState, useMemo, useEffect } from 'react';
import { useData } from '../context/DataContext';
import WarningTooltip from '../components/WarningTooltip';
import { useDebounce } from '../hooks/useDebounce';

const PAGE_SIZE_OPTIONS = [50, 100, 200];

export default function AllStudentsPage() {
  const { students, loading, studentsLoaded, loadStudents } = useData();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(100);
  const [sortKey, setSortKey] = useState<'seat' | 'name' | 'degree'>('seat');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [filter, setFilter] = useState('');
  const debouncedFilter = useDebounce(filter, 300);

  useEffect(() => {
    if (!loading && !studentsLoaded) {
      loadStudents();
    }
  }, [loading, studentsLoaded, loadStudents]);

  const filtered = useMemo(() => {
    let list = students;
    if (debouncedFilter.trim()) {
      const q = debouncedFilter.trim();
      list = students.filter(
        (s) =>
          s.name.includes(q) ||
          String(s.seat).includes(q)
      );
    }
    return [...list].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === 'number' && typeof bv === 'number') {
        return sortDir === 'asc' ? av - bv : bv - av;
      }
      return sortDir === 'asc'
        ? String(av).localeCompare(String(bv), 'ar')
        : String(bv).localeCompare(String(av), 'ar');
    });
  }, [students, sortKey, sortDir, debouncedFilter]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const pageData = filtered.slice((page - 1) * pageSize, page * pageSize);

  const toggleSort = (key: typeof sortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(1);
  };

  if (loading || !studentsLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]" role="status" aria-label="جاري تحميل بيانات الطلاب">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-500 dark:text-slate-400">جاري تحميل بيانات الطلاب...</p>
        </div>
      </div>
    );
  }

  const sortIcon = (key: typeof sortKey) =>
    sortKey === key ? (sortDir === 'asc' ? ' ▲' : ' ▼') : '';

  return (
    <div className="space-y-4">
      <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100">جميع الطلاب</h2>

      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        <label htmlFor="filter-input" className="sr-only">تصفية بالاسم أو رقم الجلوس</label>
        <input
          id="filter-input"
          type="text"
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            setPage(1);
          }}
          placeholder="تصفية بالاسم أو رقم الجلوس..."
          className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 focus:border-primary focus:outline-none flex-1 min-w-0 bg-white dark:bg-slate-800 dark:text-slate-100"
        />
        <label htmlFor="page-size-select" className="sr-only">عدد النتائج في كل صفحة</label>
        <select
          id="page-size-select"
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setPage(1);
          }}
          className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 dark:text-slate-100"
        >
          {PAGE_SIZE_OPTIONS.map((n) => (
            <option key={n} value={n}>{n} نتيجة</option>
          ))}
        </select>
      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400" aria-live="polite">
        {filtered.length.toLocaleString('ar-EG')} نتيجة
        {debouncedFilter && ' (مفلترة)'}
      </p>

      <div className="overflow-x-auto bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
        {/* Desktop table */}
        <table className="w-full text-xs md:text-sm hidden md:table">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900">
              <th
                scope="col"
                className="py-3 px-4 text-right font-semibold text-slate-600 dark:text-slate-300 cursor-pointer hover:text-primary select-none"
                onClick={() => toggleSort('seat')}
              >
                رقم الجلوس{sortIcon('seat')}
              </th>
              <th
                scope="col"
                className="py-3 px-4 text-right font-semibold text-slate-600 dark:text-slate-300 cursor-pointer hover:text-primary select-none"
                onClick={() => toggleSort('name')}
              >
                الاسم{sortIcon('name')}
              </th>
              <th
                scope="col"
                className="py-3 px-4 text-right font-semibold text-slate-600 dark:text-slate-300 cursor-pointer hover:text-primary select-none"
                onClick={() => toggleSort('degree')}
              >
                الدرجة{sortIcon('degree')}
              </th>
              <th scope="col" className="py-3 px-4 text-right font-semibold text-slate-600 dark:text-slate-300">الحالة</th>
            </tr>
          </thead>
          <tbody>
            {pageData.map((s) => (
              <tr key={s.seat} className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                <td className="py-2.5 px-4 font-mono text-slate-600 dark:text-slate-300">{s.seat}</td>
                <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-slate-100 truncate max-w-none">{s.name}</td>
                <td className="py-2.5 px-4 font-bold text-primary">
                  {s.degree}
                  {s.degree === 0 && s.status === 'ناجح دور أول' && (
                    <WarningTooltip />
                  )}
                  <span className="text-sm font-normal text-slate-500 dark:text-slate-400">({(s.degree / 320 * 100).toFixed(1)}%)</span>
                </td>
                <td className="py-2.5 px-4">
                  <StatusBadge status={s.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Mobile card layout */}
        <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-700">
          {pageData.map((s) => (
            <div key={s.seat} className="p-3 flex items-center justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">{s.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">{s.seat}</p>
              </div>
              <div className="text-left shrink-0">
                <p className="font-bold text-primary">{s.degree} <span className="text-xs font-normal text-slate-500 dark:text-slate-400">({(s.degree / 320 * 100).toFixed(1)}%)</span></p>
                <StatusBadge status={s.status} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {totalPages > 1 && (
        <nav className="flex flex-col items-center gap-2" aria-label="تنقل بين الصفحات">
          <p className="text-sm text-slate-500 dark:text-slate-400">صفحة {page.toLocaleString('ar-EG')} من {totalPages.toLocaleString('ar-EG')}</p>
          <div className="flex items-center gap-2 flex-wrap justify-center">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-600 text-sm disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-700 dark:text-slate-200"
            aria-label="الصفحة السابقة"
          >
            السابق
          </button>
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            let pageNum: number;
            if (totalPages <= 7) {
              pageNum = i + 1;
            } else if (page <= 4) {
              pageNum = i + 1;
            } else if (page >= totalPages - 3) {
              pageNum = totalPages - 6 + i;
            } else {
              pageNum = page - 3 + i;
            }
            return (
              <button
                key={pageNum}
                onClick={() => setPage(pageNum)}
                aria-label={`صفحة ${pageNum}`}
                aria-current={page === pageNum ? 'page' : undefined}
                className={`px-2 md:px-3 py-1.5 rounded-lg text-sm border ${
                  page === pageNum
                    ? 'bg-primary text-white border-primary'
                    : 'border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 dark:text-slate-200'
                }`}
              >
                {pageNum}
              </button>
            );
          })}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-600 text-sm disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-700 dark:text-slate-200"
            aria-label="الصفحة التالية"
          >
            التالي
          </button>
          </div>
        </nav>
      )}
    </div>
  );
}

const statusClasses: Record<string, string> = {
  'ناجح دور أول': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  'دور ثان': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
  'راسب دور أول': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
  'غياب كلى دور أول': 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300',
};

function StatusBadge({ status }: { status: string }) {
  const cls = statusClasses[status] || 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200';
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${cls}`}>
      {status}
    </span>
  );
}
