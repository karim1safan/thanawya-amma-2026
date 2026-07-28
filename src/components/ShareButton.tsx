import { HiShare } from 'react-icons/hi2';
import type { Student } from '../types';

export default function ShareButton({ student }: { student: Student }) {
  const share = async () => {
    const url = window.location.href;
    const text = `نتيجة ${student.name}\nرقم الجلوس: ${student.seat}\nالدرجة: ${student.degree}/320\nالحالة: ${student.status}`;

    if (navigator.share) {
      try {
        await navigator.share({ title: 'نتيجة ثانوية عامة 2026', text, url });
      } catch {
        // user cancelled
      }
    } else {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      alert('تم نسخ النتيجة');
    }
  };

  return (
    <button
      onClick={share}
      className="p-1.5 text-slate-400 hover:text-primary transition-colors rounded-lg cursor-pointer"
      aria-label="مشاركة النتيجة"
      title="مشاركة"
    >
      <HiShare className="w-4 h-4" />
    </button>
  );
}
