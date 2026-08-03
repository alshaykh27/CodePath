import { motion } from "framer-motion";
import { CheckCircle2, LockKeyhole, Circle } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const LEVEL_COLORS = {
  beginner: "#10b981",
  intermediate: "#f59e0b",
  advanced: "#f43f5e",
};

/**
 * عقدة واحدة داخل خريطة الطريق (مكوّن HTML موضوع فوق SVG).
 * - قابلة للنقر وفتح نافذة التفاصيل
 * - تُظهر حالة الإكمال
 * - أنميشن ظهور تسلسلي حسب العمق
 */
export default function RoadmapNode({ node, x, y, delay, completed, color, onSelect }) {
  const { t } = useLanguage();
  const levelColor = LEVEL_COLORS[node.level] || LEVEL_COLORS.beginner;
  const levelLabel = t(`levels.${node.level}`);

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(node)}
      aria-label={`${node.title} — ${completed ? t("common.complete") : t("common.incomplete")}`}
      initial={{ opacity: 0, scale: 0.5, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.06, y: -4, zIndex: 30 }}
      whileTap={{ scale: 0.95 }}
      className="roadmap-node absolute w-44 select-none"
      style={{ left: x - 88, top: y - 32 }}
    >
      <div
        className={`relative flex h-16 w-full items-center gap-2.5 overflow-hidden rounded-2xl px-3 text-right shadow-card backdrop-blur-md transition-colors duration-300 ${
          completed
            ? "bg-gradient-to-r from-primary to-secondary text-white"
            : "glass-strong text-slate-800 dark:text-slate-100"
        }`}
      >
        {/* شريط مستوى الصعوبة الجانبي */}
        <span
          className="absolute inset-y-0 right-0 w-1"
          style={{ backgroundColor: levelColor }}
          aria-hidden="true"
        />

        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
            completed ? "bg-white/25 text-white" : "bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-lighter"
          }`}
        >
          <LockKeyhole size={18} className={`absolute ${completed ? "scale-0" : "scale-100"} transition-transform duration-300`} />
          <CheckCircle2 size={18} className={`${completed ? "scale-100" : "scale-0"} transition-transform duration-300`} />
        </span>

        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-extrabold leading-tight">{node.title}</span>
          <span className="mt-0.5 flex items-center gap-1">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: levelColor }}
              aria-hidden="true"
            />
            <span className={`text-[10px] font-semibold ${completed ? "text-white/80" : "text-slate-400 dark:text-slate-500"}`}>
              {levelLabel}
            </span>
          </span>
        </span>

        <Circle
          size={12}
          className={`shrink-0 ${completed ? "text-white/90" : "text-slate-300 dark:text-slate-600"}`}
          fill="currentColor"
        />
      </div>

      {/* وهج تحت العقدة المكتملة */}
      {completed && (
        <span
          className="absolute -bottom-1 left-1/2 h-2 w-2/3 -translate-x-1/2 rounded-full blur-sm"
          style={{ backgroundColor: color }}
          aria-hidden="true"
        />
      )}
    </motion.button>
  );
}
