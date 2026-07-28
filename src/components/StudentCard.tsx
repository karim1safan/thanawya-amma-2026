import type { Student } from '../types';

const statusColors: Record<string, string> = {
  'ناجح دور أول': 'bg-green-100 text-green-800 border-green-300',
  'دور ثان': 'bg-yellow-100 text-yellow-800 border-yellow-300',
  'راسب دور أول': 'bg-red-100 text-red-800 border-red-300',
  'غياب كلى دور أول': 'bg-gray-100 text-gray-800 border-gray-300',
};

export default function StudentCard({ student }: { student: Student }) {
  const color = statusColors[student.status] || 'bg-slate-100 text-slate-800 border-slate-300';

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 p-5 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-slate-900 truncate">{student.name}</h3>
          <p className="text-sm text-slate-500 mt-1">
            رقم الجلوس: <span className="font-mono font-semibold text-slate-700">{student.seat}</span>
          </p>
        </div>
        <div className="text-left shrink-0">
          <div className="flex items-center gap-1.5">
            <p className="text-2xl font-bold text-primary">{student.degree}</p>
            {student.degree === 0 && student.status === 'ناجح دور أول' && (
              <span
                className="text-yellow-500 text-lg cursor-help"
                title={"درجة صفر مع نتيجة \"ناجح\" قد تحدث في الحالات التالية:\n- طالب غائب عن بعض المواد ولديه درجات في مواد أخرى\n- طالب ذو احتياجات خاصة بقواعد تقييم مختلفة\n- خطأ في إدخال البيانات في النظام الرسمي\nهذه النتيجة كما هي في البيانات المصدرية الرسمية"}
                aria-label="تنبيه: النتيجة قد تكون غير مكتملة"
              >
                ⚠️
              </span>
            )}
          </div>
          <p className="text-sm font-semibold text-primary-light">{(student.degree / 320 * 100).toFixed(1)}%</p>
          <p className="text-xs text-slate-400">درجة</p>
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
