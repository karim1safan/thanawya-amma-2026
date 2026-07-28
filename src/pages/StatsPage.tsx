import { useData } from '../context/DataContext';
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

const PIE_COLORS = ['#16a34a', '#d97706', '#dc2626', '#6b7280'];

export default function StatsPage() {
  const { stats, loading } = useData();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!stats) {
    return <p className="text-center text-slate-500 py-10">لا توجد بيانات</p>;
  }

  const pieData = Object.entries(stats.statusCounts).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-slate-900">الإحصائيات</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="إجمالي الطلاب" value={stats.totalStudents.toLocaleString('ar-EG')} color="text-primary" />
        <StatCard label="المعدل" value={stats.degreeStats.average} color="text-green-600" />
        <StatCard label="الوسيط" value={stats.degreeStats.median} color="text-blue-600" />
        <StatCard label="أعلى درجة" value={stats.degreeStats.max} color="text-yellow-600" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">توزيع الدرجات</h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={stats.distribution}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="label" tick={{ fontSize: 13 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              formatter={(value) => Number(value).toLocaleString('ar-EG')}
              contentStyle={{ direction: 'rtl', textAlign: 'right' }}
            />
            <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">حالة الطلاب</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              label={({ name, percent }) => `${name} (${((percent ?? 0) * 100).toFixed(1)}%)`}
              labelLine
            >
              {pieData.map((_, index) => (
                <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => Number(value).toLocaleString('ar-EG')} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">أعلى 50 طالب وطالبة</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="py-3 px-4 text-right font-semibold text-slate-600">#</th>
                <th className="py-3 px-4 text-right font-semibold text-slate-600">الاسم</th>
                <th className="py-3 px-4 text-right font-semibold text-slate-600">رقم الجلوس</th>
                <th className="py-3 px-4 text-right font-semibold text-slate-600">الدرجة</th>
              </tr>
            </thead>
            <tbody>
              {stats.topStudents.map((s, i) => (
                <tr key={s.seat} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-2.5 px-4 text-slate-500">{i + 1}</td>
                  <td className="py-2.5 px-4 font-semibold text-slate-900">{s.name}</td>
                  <td className="py-2.5 px-4 font-mono text-slate-600">{s.seat}</td>
                  <td className="py-2.5 px-4 font-bold text-primary">{s.degree}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
      <p className={`text-2xl font-bold ${color}`}>{typeof value === 'number' ? value.toLocaleString('ar-EG') : value}</p>
      <p className="text-sm text-slate-500 mt-1">{label}</p>
    </div>
  );
}
