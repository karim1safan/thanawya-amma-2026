import type { Student } from '../types';
import WarningTooltip from './WarningTooltip';
import ShareButton from './ShareButton';

const statusColors: Record<string, string> = {
  'ناجح دور أول': 'bg-green-100 text-green-800 border-green-300 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800',
  'دور ثان': 'bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-800',
  'راسب دور أول': 'bg-red-100 text-red-800 border-red-300 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800',
  'غياب كلى دور أول': 'bg-gray-100 text-gray-800 border-gray-300 dark:bg-gray-900/30 dark:text-gray-300 dark:border-gray-800',
};

export default function StudentCard({ student }: { student: Student }) {
  const color = statusColors[student.status] || 'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:border-slate-600';

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 p-3 md:p-5 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 truncate">{student.name}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            رقم الجلوس: <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">{student.seat}</span>
          </p>
        </div>
        <div className="text-left shrink-0 flex items-start gap-1">
          <div>
            <div className="flex items-center gap-1.5">
              <p className="text-2xl font-bold text-primary">{student.degree}</p>
              {student.degree === 0 && student.status === 'ناجح دور أول' && (
                <WarningTooltip />
              )}
            </div>
            <p className="text-sm font-semibold text-primary-light">{(student.degree / 320 * 100).toFixed(1)}%</p>
            <p className="text-xs text-slate-400">درجة</p>
          </div>
          <ShareButton student={student} />
        </div>
      </div>
      <div className="mt-3">
        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold border ${color}`}>
          {student.status}
        </span>
      </div>
    </div>
  );
}
