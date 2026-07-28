import { useState, useEffect, useMemo, useCallback } from 'react';
import axios from 'axios';
import Fuse from 'fuse.js';
import type { Student, Stats } from '../types';

export function useStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [studentsLoaded, setStudentsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadStats() {
      try {
        const statsRes = await axios.get<Stats>('/data/stats.json', { signal: controller.signal });
        setStats(statsRes.data);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError('حدث خطأ أثناء تحميل البيانات');
        }
      } finally {
        setLoading(false);
      }
    }

    loadStats();
    return () => controller.abort();
  }, []);

  const loadStudents = useCallback(async () => {
    if (studentsLoaded) return;
    try {
      const [res1, res2] = await Promise.all([
        axios.get<Student[]>('/data/students-1.json'),
        axios.get<Student[]>('/data/students-2.json'),
      ]);
      setStudents([...res1.data, ...res2.data]);
      setStudentsLoaded(true);
    } catch {
      setError('حدث خطأ أثناء تحميل بيانات الطلاب');
    }
  }, [studentsLoaded]);

  const fuse = useMemo(
    () =>
      new Fuse(students, {
        keys: ['name'],
        threshold: 0.3,
        includeScore: true,
      }),
    [students]
  );

  const seatMap = useMemo(() => {
    const map = new Map<number, Student>();
    for (const s of students) {
      map.set(s.seat, s);
    }
    return map;
  }, [students]);

  const searchByName = useCallback(
    (query: string) => {
      if (!query.trim()) return [];
      return fuse.search(query).slice(0, 50).map((r) => r.item);
    },
    [fuse]
  );

  const searchBySeat = useCallback(
    (seat: number) => seatMap.get(seat),
    [seatMap]
  );

  return { students, stats, loading, studentsLoaded, error, searchByName, searchBySeat, loadStudents };
}
