import { motion } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";

/**
 * لودر مخصص بثلاث نقاط قفز + حلقة دوّارة، يعمل في الوضعين الداكن والفاتح.
 */
export default function Loader({ label }) {
  const { t } = useLanguage();
  const text = label ?? t("common.loading");
  const dots = [0, 1, 2];

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-6">
      <div className="relative flex h-20 w-20 items-center justify-center">
        {/* حلقة دوّارة */}
        <motion.span
          className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary border-b-secondary"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
        />
        {/* نقاط قفز */}
        <div className="flex items-end gap-1.5">
          {dots.map((i) => (
            <motion.span
              key={i}
              className="h-3 w-3 rounded-full bg-gradient-to-t from-primary to-secondary"
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.15,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>
      <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{text}</p>
    </div>
  );
}
