import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import StudentCard from '../components/StudentCard';
import type { Student } from '../types';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const { searchByName, searchBySeat, loading, studentsLoaded, loadStudents } = useData();
  const [results, setResults] = useState<Student[]>([]);
  const [searched, setSearched] = useState(false);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    if (loading) return;
    const name = searchParams.get('name');
    const seat = searchParams.get('seat');

    if (seat) {
      const num = parseInt(seat, 10);
      if (!isNaN(num)) {
        if (!studentsLoaded) {
          setSearching(true);
          loadStudents().then(() => {
            const student = searchBySeat(num);
            setResults(student ? [student] : []);
            setSearched(true);
            setSearching(false);
          });
        } else {
          const student = searchBySeat(num);
          setResults(student ? [student] : []);
          setSearched(true);
        }
      }
    } else if (name) {
      if (!studentsLoaded) {
        setSearching(true);
        loadStudents().then(() => {
          setResults(searchByName(name));
          setSearched(true);
          setSearching(false);
        });
      } else {
        setResults(searchByName(name));
        setSearched(true);
      }
    }
  }, [searchParams, searchByName, searchBySeat, loading, studentsLoaded, loadStudents]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]" role="status" aria-label="جاري التحميل">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-500 dark:text-slate-400">جاري تحميل البيانات...</p>
        </div>
      </div>
    );
  }

  if (searching) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]" role="status" aria-label="جاري البحث">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-500 dark:text-slate-400">جاري تحميل بيانات الطلاب...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-6">نتائج البحث</h2>

      {!searched && (
        <p className="text-slate-500 dark:text-slate-400 text-center py-10">اذهب إلى الصفحة الرئيسية للبحث</p>
      )}

      {searched && results.length === 0 && (
        <div className="text-center py-10">
          <p className="text-slate-500 dark:text-slate-400 text-lg">لا توجد نتائج مطابقة</p>
          <p className="text-slate-400 dark:text-slate-500 text-sm mt-2">تأكد من صحة الاسم أو رقم الجلوس</p>
        </div>
      )}

      <div className="grid gap-4" aria-live="polite">
        {results.map((student) => (
          <StudentCard key={student.seat} student={student} />
        ))}
      </div>
    </div>
  );
}
