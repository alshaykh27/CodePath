import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Code2 } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "../../context/LanguageContext";

const NAV_LINKS = [
  { to: "/", key: "nav.home" },
  { to: "/fields", key: "nav.fields" },
  { to: "/roadmaps", key: "nav.roadmaps" },
  { to: "/about", key: "nav.about" },
];

/**
 * شريط تنقّل علوي ثابت مع تأثير زجاجي، وقائمة جوال منزلقة، وأنميشن عند التنقل.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // إغلاق قائمة الجوال عند التنقل
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-strong shadow-card py-2" : "bg-transparent py-4"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* الشعار */}
        <Link to="/" className="group flex items-center gap-2.5" aria-label={t("nav.logoAria")}>
          <motion.span
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary via-secondary to-accent text-white shadow-glow"
          >
            <Code2 size={22} />
          </motion.span>
          <span className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Code<span className="text-gradient">Path</span>
          </span>
        </Link>

        {/* روابط سطح المكتب */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `relative rounded-lg px-4 py-2 text-sm font-bold transition-colors duration-200 ${
                    isActive
                      ? "text-primary dark:text-primary-lighter"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                  }`
                }
              >
                  {({ isActive }) => (
                    <>
                      {t(link.key)}
                      {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-primary to-secondary"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <Link
            to="/fields"
            className="hidden sm:inline-flex rounded-xl bg-gradient-to-r from-primary to-secondary px-5 py-2.5 text-sm font-bold text-white shadow-glow transition-transform hover:scale-105"
          >
            {t("nav.start")}
          </Link>

          {/* زر قائمة الجوال */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={t("nav.menuToggle")}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full glass text-slate-700 dark:text-white md:hidden"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>
      </nav>

      {/* قائمة الجوال المنزلقة */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden glass-strong md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.to}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 text-base font-bold transition-colors ${
                        isActive
                          ? "bg-primary/10 text-primary dark:text-primary-lighter"
                          : "text-slate-700 dark:text-slate-200"
                      }`
                    }
                  >
                    {t(link.key)}
                  </NavLink>
                </motion.li>
              ))}
              <motion.li initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
                <Link
                  to="/fields"
                  className="mt-2 block rounded-xl bg-gradient-to-r from-primary to-secondary px-4 py-3 text-center text-base font-bold text-white"
                >
                  {t("nav.start")}
                </Link>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
