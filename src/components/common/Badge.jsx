import { useLanguage } from "../../context/LanguageContext";

const LEVELS = {
  beginner: {
    key: "levels.beginner",
    classes: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30",
    dot: "bg-emerald-500",
  },
  intermediate: {
    key: "levels.intermediate",
    classes: "bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30",
    dot: "bg-amber-500",
  },
  advanced: {
    key: "levels.advanced",
    classes: "bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/30",
    dot: "bg-rose-500",
  },
};

/**
 * شارة صعوبة المهارة (مبتدئ / متوسط / متقدم).
 */
export default function Badge({ level = "beginner", className = "" }) {
  const { t } = useLanguage();
  const config = LEVELS[level] || LEVELS.beginner;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold ${config.classes} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} aria-hidden="true" />
      {t(config.key)}
    </span>
  );
}

export { LEVELS };
