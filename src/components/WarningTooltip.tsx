export default function WarningTooltip() {
  return (
    <span className="relative group inline-flex">
      <span className="text-yellow-500 text-lg cursor-help" aria-label="تنبيه: النتيجة قد تكون غير مكتملة">
        ⚠️
      </span>
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-3 bg-slate-800 text-white text-xs leading-5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 text-right whitespace-pre-line">
        درجة صفر مع نتيجة "ناجح" قد تحدث في الحالات التالية:
        {'\n'}- طالب غائب عن بعض المواد ولديه درجات في مواد أخرى
        {'\n'}- طالب ذو احتياجات خاصة بقواعد تقييم مختلفة
        {'\n'}- خطأ في إدخال البيانات في النظام الرسمي
        {'\n'}هذه النتيجة كما هي في البيانات المصدرية الرسمية
      </span>
    </span>
  );
}
