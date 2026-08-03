import { motion } from "framer-motion";

/**
 * بطاقة زجاجية (Glassmorphism) عامة مع تأثير hover.
 * تُستخدم كقاعدة لكروت المجالات والخصائص وغيرها.
 */
export default function Card({
  children,
  className = "",
  gradient = "from-primary/20 via-secondary/10 to-accent/20",
  hover = true,
}) {
  return (
    <motion.div
      whileHover={
        hover
          ? { y: -6, scale: 1.02, transition: { type: "spring", stiffness: 300, damping: 18 } }
          : {}
      }
      className={`group relative overflow-hidden rounded-3xl glass p-6 shadow-card transition-shadow duration-300 hover:shadow-glow ${className}`}
    >
      {/* هالة متدرجة تظهر عند التمرير */}
      <div
        className={`pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br ${gradient} opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-25`}
        aria-hidden="true"
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
