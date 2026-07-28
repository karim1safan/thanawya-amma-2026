import { useState, useRef, useEffect } from 'react';

export default function WarningTooltip() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [open]);

  return (
    <span ref={ref} className="relative group inline-flex" onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}>
      <span className="text-yellow-500 text-lg cursor-help" aria-label="تنبيه: النتيجة قد تكون غير مكتملة">
        ⚠️
      </span>
      <span className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 p-3 bg-slate-800 dark:bg-slate-700 text-white text-xs leading-5 rounded-lg shadow-lg pointer-events-none transition-opacity z-50 text-right whitespace-pre-line ${open ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
        درجة صفر مع نتيجة "ناجح" قد تحدث في الحالات التالية:
        {'\n'}- طالب غائب عن بعض المواد ولديه درجات في مواد أخرى
        {'\n'}- طالب ذو احتياجات خاصة بقواعد تقييم مختلفة
        {'\n'}- خطأ في إدخال البيانات في النظام الرسمي
        {'\n'}هذه النتيجة كما هي في البيانات المصدرية الرسمية
      </span>
    </span>
  );
}
