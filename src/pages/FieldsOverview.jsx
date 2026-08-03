import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowLeft, Clock, Layers, Compass } from "lucide-react";
import AnimatedBackground from "../components/animations/AnimatedBackground";
import ScrollReveal from "../components/animations/ScrollReveal";
import Button from "../components/common/Button";
import { fields } from "../data/fields";
import { roadmaps } from "../data/roadmaps";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useLanguage } from "../context/LanguageContext";

/**
 * تأثير إمالة ثلاثية الأبعاد (Tilt) عند تحريك المؤشر فوق الكارت.
 */
function Tilt({ children }) {
  const ref = useRef(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothX = useSpring(rotateX, { stiffness: 250, damping: 20 });
  const smoothY = useSpring(rotateY, { stiffness: 250, damping: 20 });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 14);
    rotateX.set(-py * 14);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX: smoothX, rotateY: smoothY, transformStyle: "preserve-3d" }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}

/** صفحة عرض جميع مجالات البرمجة */
export default function FieldsOverview() {
  const [progress] = useLocalStorage("codepath_progress", {});
  const { t, pick, lang } = useLanguage();

  return (
    <>
      <AnimatedBackground dots={false} />
      <section className="relative mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-8">
        {/* العنوان */}
        <ScrollReveal variant="fade-down" className="mb-14 text-center">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-bold text-primary dark:text-primary-lighter">
            <Compass size={16} />
            {t("fields.badge", { n: fields.length })}
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold text-slate-900 dark:text-white sm:text-5xl">
            {t("fields.title1")} <span className="text-gradient">{t("fields.title2")}</span> {t("fields.titleRest")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
            {t("fields.subtitle")}
          </p>
        </ScrollReveal>

        {/* شبكة الكروت */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {fields.map((field, i) => {
            const total = roadmaps[field.id]?.nodes.length || 0;
            const done = (progress[field.id] || []).filter((id) =>
              roadmaps[field.id]?.nodes.some((n) => n.id === id)
            ).length;
            const percent = total ? Math.round((done / total) * 100) : 0;

            return (
              <ScrollReveal key={field.id} delay={(i % 3) * 0.12} variant="fade-up">
                <Tilt>
                  <Link
                    to={`/fields/${field.id}`}
                    className="group block h-full"
                    aria-label={t("fields.openMapAria", { name: pick(field, "name") })}
                  >
                    <div
                      className="relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-3xl glass p-7 shadow-card transition-all duration-300 hover:shadow-glow"
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      {/* هالة متدرجة عند التمرير */}
                      <div
                        className={`pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gradient-to-br ${field.gradient} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40`}
                        aria-hidden="true"
                      />
                      {/* حلقة زخرفية */}
                      <div
                        className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full border-8 border-white/5 dark:border-white/10 transition-transform duration-700 group-hover:scale-150"
                        aria-hidden="true"
                      />

                      <div className="relative flex items-start justify-between" style={{ transform: "translateZ(30px)" }}>
                        <motion.span
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                          className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${field.gradient} text-white shadow-glow`}
                        >
                          <field.icon size={32} />
                        </motion.span>
                        {/* نسبة الإنجاز */}
                        <div className="relative h-14 w-14">
                          <svg viewBox="0 0 44 44" className="h-full w-full -rotate-90">
                            <circle cx="22" cy="22" r="18" fill="none" strokeWidth="4" className="stroke-slate-900/10 dark:stroke-white/10" />
                            <motion.circle
                              cx="22"
                              cy="22"
                              r="18"
                              fill="none"
                              strokeWidth="4"
                              strokeLinecap="round"
                              stroke={field.color}
                              strokeDasharray={`${(percent / 100) * 113} 113`}
                              initial={{ strokeDasharray: "0 113" }}
                              whileInView={{ strokeDasharray: `${(percent / 100) * 113} 113` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, ease: "easeOut", delay: 0.3 + (i % 3) * 0.1 }}
                            />
                          </svg>
                          <span className="absolute inset-0 flex items-center justify-center text-xs font-extrabold text-slate-700 dark:text-slate-200">
                            {percent}%
                          </span>
                        </div>
                      </div>

                      <div className="relative mt-5 flex-1" style={{ transform: "translateZ(20px)" }}>
                        <div className="flex items-center gap-2">
                          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">{pick(field, "name")}</h2>
                          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                            {lang === "en" ? field.name : field.nameEn}
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">
                          {pick(field, "description")}
                        </p>
                      </div>

                      {/* شارات المهارات والمدة */}
                      <div
                        className="relative mt-5 flex flex-wrap items-center gap-2"
                        style={{ transform: "translateZ(40px)" }}
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary dark:bg-primary/20 dark:text-primary-lighter">
                          <Layers size={13} />
                          {t("common.skills", { n: total })}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/10 px-3 py-1.5 text-xs font-bold text-secondary-dark dark:text-secondary">
                          <Clock size={13} />
                          {pick(field, "duration")}
                        </span>
                      </div>

                      {/* سهم الافتتاح */}
                      <div
                        className="relative mt-4 flex items-center justify-between text-sm font-bold text-primary dark:text-primary-lighter"
                        style={{ transform: "translateZ(50px)" }}
                      >
                        <span>{t("fields.openMap")}</span>
                        <ArrowLeft
                          size={18}
                          className="transition-transform duration-300 group-hover:-translate-x-2"
                        />
                      </div>
                    </div>
                  </Link>
                </Tilt>
              </ScrollReveal>
            );
          })}
        </div>

        {/* دعوة سفلية */}
        <ScrollReveal className="mt-14 text-center">
          <Button to="/roadmaps" size="lg" icon={Compass}>
            {t("fields.compare")}
          </Button>
        </ScrollReveal>
      </section>
    </>
  );
}
