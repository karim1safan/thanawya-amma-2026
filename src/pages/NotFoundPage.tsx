import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4 text-center px-4">
      <p className="text-6xl">🔍</p>
      <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">الصفحة غير موجودة</h2>
      <p className="text-slate-500 dark:text-slate-400">الصفحة التي تبحث عنها غير موجودة أو تم نقلها</p>
      <Link
        to="/"
        className="px-6 py-2.5 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark transition-colors"
      >
        العودة للرئيسية
      </Link>
    </div>
  );
}
