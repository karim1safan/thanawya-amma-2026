import { useData } from '../context/DataContext';
import { useTheme } from '../context/ThemeContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { HiUserGroup, HiArrowTrendingUp, HiClipboardDocumentCheck, HiAcademicCap } from 'react-icons/hi2';

const PIE_COLORS = ['#16a34a', '#d97706', '#dc2626', '#6b7280'];

export default function StatsPage() {
  const { stats, loading } = useData();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const gridColor = isDark ? '#334155' : '#e2e8f0';
  const tickColor = isDark ? '#94a3b8' : '#64748b';
  const tooltipBg = isDark ? '#1e293b' : '#ffffff';
  const tooltipBorder = isDark ? '#334155' : '#e2e8f0';
  const legendColor = isDark ? '#cbd5e1' : '#334155';

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]" role="status" aria-label="جاري تحميل الإحصائيات">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-500 dark:text-slate-400">جاري تحميل الإحصائيات...</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return <p className="text-center text-slate-500 dark:text-slate-400 py-10">لا توجد بيانات</p>;
  }

  const pieData = Object.entries(stats.statusCounts).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="space-y-6 md:space-y-8">
      <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100">الإحصائيات</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
        <StatCard label="إجمالي الطلاب" value={stats.totalStudents.toLocaleString('ar-EG')} color="text-primary" icon={HiUserGroup} />
        <StatCard label="المعدل" value={stats.degreeStats.average} color="text-green-600" icon={HiArrowTrendingUp} />
        <StatCard label="الوسيط" value={stats.degreeStats.median} color="text-blue-600" icon={HiClipboardDocumentCheck} />
        <StatCard label="أعلى درجة" value={stats.degreeStats.max} color="text-yellow-600" icon={HiAcademicCap} />
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 md:p-6">
        <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">توزيع الدرجات</h3>
        <div className="h-[220px] md:h-[280px]">
          <ResponsiveContainer key={theme} width="100%" height="100%">
            <BarChart data={stats.distribution}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: tickColor }} interval={0} angle={-35} textAnchor="end" height={50} />
              <YAxis tick={{ fontSize: 12, fill: tickColor }} />
              <Tooltip
                formatter={(value) => [Number(value).toLocaleString('ar-EG'), 'العدد']}
                contentStyle={{ direction: 'rtl', textAlign: 'right', background: tooltipBg, border: `1px solid ${tooltipBorder}`, color: isDark ? '#e2e8f0' : '#1e293b' }}
              />
              <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 md:p-6">
        <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">حالة الطلاب</h3>
        <div className="h-[250px] md:h-[300px]">
          <ResponsiveContainer key={theme} width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={window.innerWidth < 640 ? 70 : 100}
                dataKey="value"
              >
                {pieData.map((_, index) => (
                  <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => Number(value).toLocaleString('ar-EG')}
                contentStyle={{ direction: 'rtl', textAlign: 'right', background: tooltipBg, border: `1px solid ${tooltipBorder}`, color: isDark ? '#e2e8f0' : '#1e293b' }}
              />
              <Legend wrapperStyle={{ color: legendColor }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 md:p-6">
        <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-slate-100 mb-4">أعلى 50 طالب وطالبة</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs md:text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="py-3 px-2 md:px-4 text-right font-semibold text-slate-600 dark:text-slate-300">#</th>
                <th className="py-3 px-2 md:px-4 text-right font-semibold text-slate-600 dark:text-slate-300">الاسم</th>
                <th className="py-3 px-2 md:px-4 text-right font-semibold text-slate-600 dark:text-slate-300">رقم الجلوس</th>
                <th className="py-3 px-2 md:px-4 text-right font-semibold text-slate-600 dark:text-slate-300">الدرجة</th>
              </tr>
            </thead>
            <tbody>
              {stats.topStudents.map((s, i) => (
                <tr key={s.seat} className="border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                  <td className="py-2.5 px-2 md:px-4 text-slate-500 dark:text-slate-400">{i + 1}</td>
                  <td className="py-2.5 px-2 md:px-4 font-semibold text-slate-900 dark:text-slate-100 truncate max-w-[180px] md:max-w-none">{s.name}</td>
                  <td className="py-2.5 px-2 md:px-4 font-mono text-slate-600 dark:text-slate-300">{s.seat}</td>
                  <td className="py-2.5 px-2 md:px-4 font-bold text-primary">{s.degree} <span className="text-xs md:text-sm font-normal text-slate-500 dark:text-slate-400">({(s.degree / 320 * 100).toFixed(1)}%)</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, color, icon: Icon }: { label: string; value: string | number; color: string; icon: React.ComponentType<{ className?: string }> }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-3 md:p-4 text-center">
      <Icon className={`w-5 h-5 md:w-6 md:h-6 mx-auto mb-2 ${color}`} />
      <p className={`text-xl md:text-2xl font-bold ${color}`}>{typeof value === 'number' ? value.toLocaleString('ar-EG') : value}</p>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{label}</p>
    </div>
  );
}
