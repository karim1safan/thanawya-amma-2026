import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  HiHome,
  HiChartBar,
  HiUserGroup,
  HiBars3,
  HiXMark,
  HiSun,
  HiMoon,
} from "react-icons/hi2";
import { FaLinkedinIn, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";
import BackToTop from "./BackToTop";

const links = [
  { to: "/", label: "الرئيسية", icon: HiHome },
  { to: "/stats", label: "الإحصائيات", icon: HiChartBar },
  { to: "/all", label: "جميع الطلاب", icon: HiUserGroup },
];

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:right-2 focus:z-[100] focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
      >
        تخطى إلى المحتوى
      </a>

      <header className="bg-primary dark:bg-slate-800 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-base sm:text-lg md:text-xl font-bold truncate max-w-[140px] sm:max-w-none">
            نتيجة ثانوية عامة 2026
          </h1>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="التنقل الرئيسي"
          >
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <link.icon className="w-4 h-4" />
                {link.label}
              </NavLink>
            ))}
            <button
              onClick={toggle}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              aria-label={theme === "dark" ? "الوضع النهاري" : "الوضع الليلي"}
            >
              {theme === "dark" ? (
                <HiSun className="w-5 h-5" />
              ) : (
                <HiMoon className="w-5 h-5" />
              )}
            </button>
          </nav>

          {/* Mobile hamburger */}
          <div className="md:hidden flex items-center gap-1">
            <button
              onClick={toggle}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              aria-label={theme === "dark" ? "الوضع النهاري" : "الوضع الليلي"}
            >
              {theme === "dark" ? (
                <HiSun className="w-5 h-5" />
              ) : (
                <HiMoon className="w-5 h-5" />
              )}
            </button>
            <button
              className="p-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="القائمة"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? (
                <HiXMark className="w-6 h-6" />
              ) : (
                <HiBars3 className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {menuOpen && (
          <nav
            id="mobile-menu"
            className="md:hidden border-t border-white/10 px-4 pb-3"
            aria-label="التنقل الرئيسي"
          >
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <link.icon className="w-5 h-5" />
                {link.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main
        id="main-content"
        className="flex-1 max-w-6xl mx-auto w-full px-4 py-4 md:py-6"
      >
        <Outlet />
      </main>

      <footer className="bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-500 text-center py-6 text-sm">
        <p>نتيجة ثانوية عامة 2026 - الدور الأول</p>
        <div className="flex items-center justify-center gap-4 mt-3">
          <a
            href="https://www.linkedin.com/in/karimsafan"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 hover:text-white transition-colors"
          >
            <FaLinkedinIn className="w-5 h-5" />
          </a>
          <a
            href="https://twitter.com/karim_safan11"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="text-slate-400 hover:text-white transition-colors"
          >
            <FaTwitter className="w-5 h-5" />
          </a>
          <a
            href="https://wa.me/201556223681"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="text-slate-400 hover:text-white transition-colors"
          >
            <FaWhatsapp className="w-5 h-5" />
          </a>
        </div>
        <p className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
          {" "}
          كريم سعفان ©{" "}
        </p>
      </footer>

      <BackToTop />
    </div>
  );
}
