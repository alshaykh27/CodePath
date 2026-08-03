import { motion } from "framer-motion";

/**
 * خلفية متحركة تتكوّن من:
 * - كتل متدرجة (Gradient Blobs) تتحرك باستمرار
 * - شبكة نقاط خفيفة
 * - شبكة خطوط (Grid) اختيارية
 * جميع العناصر خلف المحتوى (pointer-events-none) وبأداء عالٍ.
 */
export default function AnimatedBackground({ grid = true, dots = true }) {
  const particles = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    left: (i * 37) % 100,
    top: (i * 61) % 100,
    size: 2 + (i % 4),
    delay: (i % 7) * 0.8,
    duration: 6 + (i % 5) * 2,
  }));

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* كتل متدرجة متحركة */}
      <motion.div
        className="absolute -top-32 -right-32 h-[36rem] w-[36rem] rounded-full bg-primary/25 dark:bg-primary/20 blur-[120px]"
        animate={{ x: [0, -60, 40, 0], y: [0, 60, -30, 0], scale: [1, 1.15, 0.95, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 -left-40 h-[30rem] w-[30rem] rounded-full bg-secondary/20 dark:bg-secondary/15 blur-[120px]"
        animate={{ x: [0, 70, -40, 0], y: [0, -50, 40, 0], scale: [1, 0.9, 1.1, 1] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-40 right-1/4 h-[32rem] w-[32rem] rounded-full bg-accent/20 dark:bg-accent/15 blur-[130px]"
        animate={{ x: [0, -50, 60, 0], y: [0, -40, -60, 0], scale: [1, 1.2, 0.9, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* شبكة خطوط خفيفة */}
      {grid && <div className="absolute inset-0 bg-grid opacity-60" />}

      {/* جزيئات تطفو */}
      {dots && (
        <div className="absolute inset-0">
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className="absolute rounded-full bg-primary/30 dark:bg-secondary/40"
              style={{ left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size }}
              animate={{ y: [0, -24, 0], opacity: [0.2, 0.7, 0.2] }}
              transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </div>
      )}

      {/* تدرج علوي وسفلي لدمج الخلفية مع المحتوى */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-slate-50 to-transparent dark:from-[#0b0c1a] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-50 to-transparent dark:from-[#0b0c1a] to-transparent" />
    </div>
  );
}
