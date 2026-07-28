import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import XLSX from 'xlsx';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ROOT = join(__dirname, '..');
const XLSX_PATH = join(ROOT, 'نتيجة ثانوية عامة نظام حديث.xlsx');
const OUT_DIR = join(ROOT, 'public', 'data');

console.log('Reading Excel file...');
const workbook = XLSX.readFile(XLSX_PATH);
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];
const raw = XLSX.utils.sheet_to_json(sheet);

console.log(`Parsed ${raw.length} rows from "${sheetName}"`);

const students = raw.map((row) => ({
  seat: row.seating_no,
  name: row.arabic_name,
  degree: row.total_degree,
  status: row.student_case_desc?.trim() || '',
}));

mkdirSync(OUT_DIR, { recursive: true });

const SPLIT_THRESHOLD = 2500000;
const part1 = students.filter((s) => s.seat < SPLIT_THRESHOLD);
const part2 = students.filter((s) => s.seat >= SPLIT_THRESHOLD);

writeFileSync(join(OUT_DIR, 'students-1.json'), JSON.stringify(part1));
writeFileSync(join(OUT_DIR, 'students-2.json'), JSON.stringify(part2));

const size1 = (Buffer.byteLength(JSON.stringify(part1)) / 1024 / 1024).toFixed(1);
const size2 = (Buffer.byteLength(JSON.stringify(part2)) / 1024 / 1024).toFixed(1);
console.log(`Wrote students-1.json (${size1} MB, ${part1.length} students, seats < ${SPLIT_THRESHOLD})`);
console.log(`Wrote students-2.json (${size2} MB, ${part2.length} students, seats >= ${SPLIT_THRESHOLD})`);

const degrees = students.map((s) => s.degree).filter((d) => d != null);
const statusCounts = {};
for (const s of students) {
  statusCounts[s.status] = (statusCounts[s.status] || 0) + 1;
}

const buckets = [
  { label: '0 - 49', min: 0, max: 49 },
  { label: '50 - 99', min: 50, max: 99 },
  { label: '100 - 149', min: 100, max: 149 },
  { label: '150 - 199', min: 150, max: 199 },
  { label: '200 - 249', min: 200, max: 249 },
  { label: '250 - 299', min: 250, max: 299 },
  { label: '300 - 320', min: 300, max: 320 },
];

const distribution = buckets.map((b) => ({
  label: b.label,
  count: degrees.filter((d) => d >= b.min && d <= b.max).length,
}));

const topStudents = [];
for (const s of students) {
  const entry = { seat: s.seat, name: s.name, degree: s.degree };
  if (topStudents.length < 50) {
    topStudents.push(entry);
    topStudents.sort((a, b) => (b.degree || 0) - (a.degree || 0));
  } else if ((s.degree || 0) > (topStudents[49].degree || 0)) {
    topStudents[49] = entry;
    topStudents.sort((a, b) => (b.degree || 0) - (a.degree || 0));
  }
}

const sum = degrees.reduce((a, b) => a + b, 0);
const avg = sum / degrees.length;
const median = (() => {
  const sortedD = [...degrees].sort((a, b) => a - b);
  const mid = Math.floor(sortedD.length / 2);
  return sortedD.length % 2 !== 0 ? sortedD[mid] : (sortedD[mid - 1] + sortedD[mid]) / 2;
})();

let minDeg = Infinity;
let maxDeg = -Infinity;
for (const d of degrees) {
  if (d < minDeg) minDeg = d;
  if (d > maxDeg) maxDeg = d;
}

const stats = {
  totalStudents: students.length,
  statusCounts,
  degreeStats: {
    average: Math.round(avg * 100) / 100,
    median,
    min: minDeg,
    max: maxDeg,
  },
  distribution,
  topStudents,
};

const statsPath = join(OUT_DIR, 'stats.json');
writeFileSync(statsPath, JSON.stringify(stats, null, 2));
console.log(`Wrote stats.json`);
console.log('Done!');
