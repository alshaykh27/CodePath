import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";

/**
 * شريط تقدم متحرك مع عدّاد النسبة المئوية.
 * @param {number} value النسبة من 0 إلى 100
 */
export default function ProgressBar({ value = 0, className = "" }) {
  const { t, dir } = useLanguage();
  const motionValue = useMotionValue(0);
  const smooth = useSpring(motionValue, { stiffness: 80, damping: 20 });

  useEffect(() => {
    motionValue.set(value);
  }, [value, motionValue]);

  return (
    <div className={`w-full ${className}`}>
      <div className="relative h-4 w-full overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
          style={{ scaleX: smooth, transformOrigin: dir === "rtl" ? "right" : "left" }}
        />
        {/* لمعان متحرك */}
        <motion.div
          className="absolute inset-y-0 w-1/3 rounded-full bg-white/30 blur-sm"
          animate={{ x: ["-150%", "350%"] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between text-sm font-bold">
        <span className="text-slate-500 dark:text-slate-400">{t("fieldDetail.progressLabel")}</span>
        <motion.span className="text-gradient">{Math.round(value)}%</motion.span>
      </div>
    </div>
  );
}
