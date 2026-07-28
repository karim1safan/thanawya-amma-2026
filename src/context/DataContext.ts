import { createContext, useContext } from 'react';
import type { Student, Stats } from '../types';

export interface DataContextType {
  students: Student[];
  stats: Stats | null;
  loading: boolean;
  error: string | null;
  searchByName: (query: string) => Student[];
  searchBySeat: (seat: number) => Student | undefined;
}

export const DataContext = createContext<DataContextType | null>(null);

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
