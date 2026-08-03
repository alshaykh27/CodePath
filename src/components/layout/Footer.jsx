import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Code2,
  AtSign,
  Briefcase,
  Video,
  Heart,
  ArrowUp,
} from "lucide-react";
import { fields } from "../../data/fields";
import { useLanguage } from "../../context/LanguageContext";

const SOCIALS = [
  { icon: Code2, label: "GitHub", color: "hover:text-slate-900 dark:hover:text-white" },
  { icon: AtSign, label: "X (Twitter)", color: "hover:text-sky-500" },
  { icon: Briefcase, label: "LinkedIn", color: "hover:text-blue-600" },
  { icon: Video, label: "YouTube", color: "hover:text-red-500" },
];

const QUICK_LINKS = [
  { to: "/", key: "nav.home" },
  { to: "/fields", key: "footer.fields" },
  { to: "/roadmaps", key: "nav.roadmaps" },
  { to: "/about", key: "nav.about" },
];

/**
 * تذييل احترافي يحتوي روابط سريعة + أيقونات تواصل اجتماعية متحركة.
 */
export default function Footer() {
  const { t, pick } = useLanguage();
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden border-t border-slate-900/10 dark:border-white/10 bg-gradient-to-b from-transparent to-primary/5 dark:to-primary/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* الشعار والوصف */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary via-secondary to-accent text-white shadow-glow">
                <Code2 size={22} />
              </span>
              <span className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Code<span className="text-gradient">Path</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-600 dark:text-slate-400">
              {t("footer.description")}
            </p>
            <div className="mt-5 flex items-center gap-2">
              {SOCIALS.map(({ icon: Icon, label, color }) => (
                <motion.a
                  key={label}
                  href="#"
                  aria-label={label}
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`flex h-10 w-10 items-center justify-center rounded-full glass text-slate-500 transition-colors ${color}`}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* روابط سريعة */}
          <div>
            <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">{t("footer.quickLinks")}</h4>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link, i) => (
                <motion.li key={link.to} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 text-sm text-slate-600 transition-colors hover:text-primary dark:text-slate-400 dark:hover:text-primary-lighter"
                  >
                    <span className="h-1 w-1 rounded-full bg-secondary transition-all group-hover:w-3" />
                    {t(link.key)}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* أشهر المجالات */}
          <div>
            <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">{t("footer.popularFields")}</h4>
            <ul className="mt-4 space-y-2.5">
              {fields.slice(0, 5).map((field, i) => (
                <motion.li key={field.id} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                  <Link
                    to={`/fields/${field.id}`}
                    className="group inline-flex items-center gap-1.5 text-sm text-slate-600 transition-colors hover:text-primary dark:text-slate-400 dark:hover:text-primary-lighter"
                  >
                    <span className="h-1 w-1 rounded-full bg-primary transition-all group-hover:w-3" />
                    {pick(field, "name")}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* أسفل التذييل */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-900/10 dark:border-white/10 pt-6 sm:flex-row">
          <p className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            {t("footer.madeWith")}
            <motion.span
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 1.2, repeat: Infinity }}
              className="text-accent"
            >
              <Heart size={15} fill="currentColor" />
            </motion.span>
            {t("footer.andCodePath", { year: new Date().getFullYear() })}
          </p>
          <motion.button
            onClick={scrollTop}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.9 }}
            aria-label={t("footer.backToTop")}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-2 text-sm font-bold text-white shadow-glow"
          >
            <ArrowUp size={16} />
            {t("footer.backToTop")}
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
