import { AnimatePresence, motion } from "framer-motion";
import { Languages } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

/**
 * زر تبديل اللغة (العربية / الإنجليزية) مع أنميشن سلس.
 */
export default function LanguageToggle() {
  const { lang, toggleLang, t } = useLanguage();
  const isAr = lang === "ar";

  return (
    <motion.button
      onClick={toggleLang}
      whileHover={{ scale: 1.08, y: -1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 400, damping: 16 }}
      aria-label={t("nav.langToggle")}
      title={t("nav.langToggle")}
      className="flex h-10 items-center gap-1.5 rounded-full glass px-3 text-sm font-extrabold text-slate-700 dark:text-white"
    >
      <Languages size={16} className="text-primary dark:text-primary-lighter" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={lang}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 10, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="min-w-[22px] text-center"
        >
          {isAr ? "EN" : "ع"}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
