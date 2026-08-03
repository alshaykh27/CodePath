import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Compass,
  Rocket,
  Award,
  Map,
  MousePointerClick,
  LineChart,
  Sparkles,
  ArrowLeft,
  Globe,
} from "lucide-react";
import AnimatedBackground from "../components/animations/AnimatedBackground";
import ScrollReveal from "../components/animations/ScrollReveal";
import TypingEffect from "../components/animations/TypingEffect";
import Button from "../components/common/Button";
import { fields } from "../data/fields";
import { roadmaps } from "../data/roadmaps";
import { useLanguage } from "../context/LanguageContext";

const STEPS_ICONS = [Map, MousePointerClick, LineChart];
const STEPS_COLORS = [
  "from-primary to-violet-600",
  "from-secondary to-cyan-600",
  "from-accent to-rose-600",
];

/**
 * عدّاد متحرك يبدأ من صفر حتى القيمة المستهدفة عند دخوله الشاشة.
 */
function AnimatedCounter({ target, suffix = "", duration = 2, className = "" }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}

/** قسم الهيرو: خلفية متحركة + عنوان بتأثير كتابة + أزرار CTA */
function Hero() {
  const { t } = useLanguage();
  const totalSkills = Object.values(roadmaps).reduce((sum, r) => sum + r.nodes.length, 0);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-28 pb-20">
      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-bold text-slate-700 dark:text-slate-200"
        >
          <Sparkles size={16} className="text-accent" />
          {t("home.badge")}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-display text-4xl font-extrabold leading-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl"
        >
          {t("home.title")}
          <br />
          <TypingEffect
            phrases={t("home.typing")}
            className="text-gradient"
          />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-slate-600 dark:text-slate-300"
        >
          {t("home.subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Button to="/fields" size="lg" icon={Rocket}>
            {t("home.ctaStart")}
          </Button>
          <Button to="/roadmaps" size="lg" variant="outline" icon={Compass}>
            {t("home.ctaBrowse")}
          </Button>
        </motion.div>

        {/* إحصائية سريعة */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-10 flex items-center justify-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400"
        >
          <Globe size={15} className="text-secondary" />
          {t("home.statsLine", { fields: fields.length, skills: totalSkills })}
        </motion.p>
      </div>

      {/* عناصر عائمة زخرفية */}
      <motion.div
        className="pointer-events-none absolute right-[12%] top-[22%] hidden animate-float lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        aria-hidden="true"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl glass text-primary shadow-card">
          <CodeBadge />
        </div>
      </motion.div>
    </section>
  );
}

function CodeBadge() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

/** قسم الإحصائيات المتحركة */
function Stats() {
  const { t } = useLanguage();
  const totalSkills = Object.values(roadmaps).reduce((sum, r) => sum + r.nodes.length, 0);

  const stats = [
    { value: fields.length, suffix: "", label: t("home.stats.fields") },
    { value: totalSkills, suffix: "+", label: t("home.stats.skills") },
    { value: 100, suffix: "%", label: t("home.stats.free") },
    { value: 0, suffix: "", label: t("home.stats.external") },
  ];

  return (
    <section className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <ScrollReveal key={stat.label} delay={i * 0.1} variant="zoom-in">
            <div className="rounded-3xl glass p-6 text-center shadow-card transition-shadow duration-300 hover:shadow-glow">
              <div className="font-display text-4xl font-extrabold text-gradient">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2 text-sm font-bold text-slate-600 dark:text-slate-300">{stat.label}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

/** قسم أشهر المجالات */
function FeaturedFields() {
  const { t, pick } = useLanguage();
  const featured = fields.slice(0, 6);

  return (
    <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <ScrollReveal className="mb-10 text-center">
        <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          {t("home.featured.title1")} <span className="text-gradient">{t("home.featured.title2")}</span> {t("home.featured.titleRest")}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-600 dark:text-slate-400">
          {t("home.featured.subtitle")}
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((field, i) => (
          <ScrollReveal key={field.id} delay={(i % 3) * 0.12} variant="fade-up">
            <Link to={`/fields/${field.id}`} className="block h-full">
              <div className="group relative h-full overflow-hidden rounded-3xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-glow">
                <div
                  className={`pointer-events-none absolute -top-16 -left-16 h-40 w-40 rounded-full bg-gradient-to-br ${field.gradient} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30`}
                  aria-hidden="true"
                />
                <div className="relative flex items-start justify-between">
                  <motion.span
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${field.gradient} text-white shadow-glow`}
                  >
                    <field.icon size={28} />
                  </motion.span>
                  <ArrowLeft size={20} className="text-slate-300 opacity-0 transition-all duration-300 group-hover:translate-x-[-6px] group-hover:text-secondary group-hover:opacity-100 dark:text-slate-600" />
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-slate-900 dark:text-white">{pick(field, "name")}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {pick(field, "description")}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary dark:bg-primary/20 dark:text-primary-lighter">
                  {t("home.featured.meta", { skills: field.skillsCount, duration: pick(field, "duration") })}
                </span>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Button to="/fields" variant="outline" icon={Compass}>
          {t("home.featured.viewAll")}
        </Button>
      </div>
    </section>
  );
}

/** قسم كيف تعمل المنصة */
function HowItWorks() {
  const { t } = useLanguage();
  const steps = t("home.steps");

  return (
    <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <ScrollReveal className="mb-12 text-center">
        <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          {t("home.how.title1")} <span className="text-gradient">{t("home.how.title2")}</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-600 dark:text-slate-400">
          {t("home.how.subtitle")}
        </p>
      </ScrollReveal>

      <div className="relative grid gap-6 md:grid-cols-3">
        {steps.map((step, i) => {
          const StepIcon = STEPS_ICONS[i] || Map;
          return (
            <ScrollReveal key={i} delay={i * 0.15} variant="fade-up">
              <div className="group relative h-full overflow-hidden rounded-3xl glass p-8 text-center shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-glow">
                <span className="absolute left-4 top-4 font-display text-6xl font-extrabold text-slate-900/5 dark:text-white/5">
                  0{i + 1}
                </span>
                <motion.span
                  whileHover={{ scale: 1.1, y: -4 }}
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${STEPS_COLORS[i]} text-white shadow-glow`}
                >
                  <StepIcon size={30} />
                </motion.span>
                <h3 className="mt-6 text-xl font-extrabold text-slate-900 dark:text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">{step.description}</p>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}

/** قسم الدعوة النهائية */
function FinalCTA() {
  const { t } = useLanguage();

  return (
    <section className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <ScrollReveal variant="zoom-in">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-primary via-secondary to-accent p-1">
          <div className="relative overflow-hidden rounded-[2.3rem] bg-white/10 p-10 text-center backdrop-blur-xl sm:p-14">
            <div className="pointer-events-none absolute -top-20 right-1/4 h-56 w-56 rounded-full bg-white/20 blur-3xl" aria-hidden="true" />
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 14 }}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-primary shadow-card"
            >
              <Award size={32} />
            </motion.div>
            <h2 className="mt-6 font-display text-3xl font-extrabold text-white sm:text-4xl">
              {t("home.cta.title")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">
              {t("home.cta.subtitle")}
            </p>
            <div className="mt-8">
              <Button
                to="/fields"
                size="lg"
                className="bg-white !text-primary hover:bg-white/90 hover:from-white hover:to-white"
                icon={Rocket}
              >
                {t("home.cta.button")}
              </Button>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

/** الصفحة الرئيسية */
export default function Home() {
  return (
    <>
      <AnimatedBackground />
      <Hero />
      <Stats />
      <FeaturedFields />
      <HowItWorks />
      <FinalCTA />
    </>
  );
}
