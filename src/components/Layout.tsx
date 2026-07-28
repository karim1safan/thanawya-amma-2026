import { NavLink, Outlet } from 'react-router-dom';

const links = [
  { to: '/', label: 'الرئيسية' },
  { to: '/stats', label: 'الإحصائيات' },
  { to: '/all', label: 'جميع الطلاب' },
];

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-primary text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold">نتيجة ثانوية عامة 2026</h1>
          <nav className="flex gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
        <Outlet />
      </main>
      <footer className="bg-slate-800 text-slate-400 text-center py-4 text-sm">
        نتيجة ثانوية عامة 2026 - الدور الأول
      </footer>
    </div>
  );
}
