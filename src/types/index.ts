export interface Student {
  seat: number;
  name: string;
  degree: number;
  status: string;
}

export interface Stats {
  totalStudents: number;
  statusCounts: Record<string, number>;
  degreeStats: {
    average: number;
    median: number;
    min: number;
    max: number;
  };
  distribution: { label: string; count: number }[];
  topStudents: { seat: number; name: string; degree: number }[];
}
