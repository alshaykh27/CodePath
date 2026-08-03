import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

/**
 * نافذة منبثقة (Modal) متجاوبة مع أنميشن دخول وخروج سلس.
 * - دعم لوحة المفاتيح: إغلاق بزر Escape
 * - قفل تمرير الصفحة أثناء الفتح
 * - وسم ARIA للأدوار الأساسية
 */
export default function Modal({ open, onClose, title, children, footer }) {
  const panelRef = useRef(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // التركيز داخل النافذة لدعم لوحة المفاتيح
    const timer = setTimeout(() => panelRef.current?.focus(), 50);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      clearTimeout(timer);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* الخلفية المعتمة */}
          <motion.div
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* لوحة النافذة */}
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="relative z-10 w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-3xl glass-strong shadow-card outline-none"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
          >
            {/* رأس النافذة */}
            {title && (
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-900/10 dark:border-white/10 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl px-6 py-4">
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  {title}
                </h3>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  aria-label={t("common.close")}
                  className="rounded-full p-2 text-slate-500 hover:bg-slate-900/5 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white"
                >
                  <X size={20} />
                </motion.button>
              </div>
            )}

            <div className="px-6 py-5">{children}</div>

            {footer && (
              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-900/10 dark:border-white/10 px-6 py-4">
                {footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
