import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Map, ArrowLeft, Layers, BarChart2 } from "lucide-react";
import AnimatedBackground from "../components/animations/AnimatedBackground";
import ScrollReveal from "../components/animations/ScrollReveal";
import { fields } from "../data/fields";
import { roadmaps } from "../data/roadmaps";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useLanguage } from "../context/LanguageContext";

/**
 * صفحة خرائط الطريق: نظرة شاملة على جميع المسارات مع تقدم المستخدم
 * وعدد المهارات لكل مستوى صعوبة.
 */
export default function Roadmap() {
  const [progress] = useLocalStorage("codepath_progress", {});
  const { t, pick, localizeRoadmap } = useLanguage();

  const rows = fields.map((field) => {
    const roadmap = localizeRoadmap(roadmaps[field.id]);
    const total = roadmap?.nodes.length || 0;
    const counts = { beginner: 0, intermediate: 0, advanced: 0 };
    roadmap?.nodes.forEach((n) => {
      counts[n.level] = (counts[n.level] || 0) + 1;
    });
    const done = (progress[field.id] || []).length;
    const percent = total ? Math.round((done / total) * 100) : 0;
    return { field, roadmap, total, counts, done, percent };
  });

  const totalSkills = rows.reduce((s, r) => s + r.total, 0);

  return (
    <>
      <AnimatedBackground dots={false} />
      <section className="relative mx-auto w-full max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-down" className="mb-14 text-center">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-bold text-primary dark:text-primary-lighter">
            <Map size={16} />
            {t("roadmaps.badge", { roadmaps: rows.length, skills: totalSkills })}
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold text-slate-900 dark:text-white sm:text-5xl">
            {t("roadmaps.title1")} <span className="text-gradient">{t("roadmaps.title2")}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400">
            {t("roadmaps.subtitle")}
          </p>
        </ScrollReveal>

        {/* قائمة الخرائط */}
        <div className="space-y-5">
          {rows.map(({ field, roadmap, total, counts, done, percent }, i) => (
            <ScrollReveal key={field.id} delay={i * 0.06} variant="fade-up">
              <motion.div whileHover={{ x: -6 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                <Link
                  to={`/fields/${field.id}`}
                  className="group flex flex-col gap-4 rounded-3xl glass p-6 shadow-card transition-shadow duration-300 hover:shadow-glow lg:flex-row lg:items-center"
                >
                  {/* الأيقونة */}
                  <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${field.gradient} text-white shadow-glow`}>
                    <field.icon size={26} />
                  </div>

                  {/* الاسم والوصف */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">{pick(field, "name")}</h2>
                      <span className="rounded-full bg-slate-900/5 px-2.5 py-0.5 text-xs font-bold text-slate-500 dark:bg-white/10 dark:text-slate-300">
                        {roadmap?.tagline}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-1 text-sm text-slate-600 dark:text-slate-400">{roadmap?.summary}</p>

                    {/* توزيع المستويات */}
                    <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-emerald-600 dark:text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {t("levels.beginner")} ×{counts.beginner}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-1 text-amber-600 dark:text-amber-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> {t("levels.intermediate")} ×{counts.intermediate}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/10 px-2.5 py-1 text-rose-600 dark:text-rose-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-500" /> {t("levels.advanced")} ×{counts.advanced}
                      </span>
                    </div>
                  </div>

                  {/* التقدم */}
                  <div className="flex w-full flex-col gap-2 lg:w-64">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <Layers size={13} /> {t("roadmaps.progress", { done, total })}
                      </span>
                      <span className="flex items-center gap-1 text-primary dark:text-primary-lighter">
                        <BarChart2 size={13} /> {percent}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(to right, ${field.color}, #22d3ee)` }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                      />
                    </div>
                  </div>

                  {/* زر الفتح */}
                  <div className="flex items-center gap-2 text-sm font-bold text-primary dark:text-primary-lighter">
                    <span className="hidden lg:inline">{t("roadmaps.open")}</span>
                    <ArrowLeft size={18} className="transition-transform group-hover:-translate-x-2" />
                  </div>
                </Link>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
