import { useState, useEffect, useMemo, useCallback } from 'react';
import axios from 'axios';
import Fuse from 'fuse.js';
import type { Student, Stats } from '../types';

export function useStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const [res1, res2, statsRes] = await Promise.all([
          axios.get<Student[]>('/data/students-1.json', { signal: controller.signal }),
          axios.get<Student[]>('/data/students-2.json', { signal: controller.signal }),
          axios.get<Stats>('/data/stats.json', { signal: controller.signal }),
        ]);
        setStudents([...res1.data, ...res2.data]);
        setStats(statsRes.data);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError('حدث خطأ أثناء تحميل البيانات');
        }
      } finally {
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  const fuse = useMemo(
    () =>
      new Fuse(students, {
        keys: ['name', 'seat'],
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

  return { students, stats, loading, error, searchByName, searchBySeat };
}
