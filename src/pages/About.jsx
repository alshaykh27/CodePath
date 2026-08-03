import { motion } from "framer-motion";
import {
  Code2,
  Target,
  Eye,
  HeartHandshake,
  Sparkles,
  ShieldCheck,
  Zap,
  Globe2,
} from "lucide-react";
import AnimatedBackground from "../components/animations/AnimatedBackground";
import ScrollReveal from "../components/animations/ScrollReveal";
import Button from "../components/common/Button";
import { useLanguage } from "../context/LanguageContext";

const VALUES_ICONS = [Target, Eye, HeartHandshake];
const FEATURES_ICONS = [Sparkles, ShieldCheck, Zap, Globe2];

/** صفحة عن المنصة */
export default function About() {
  const { t } = useLanguage();
  const values = t("about.values");
  const features = t("about.features");

  return (
    <>
      <AnimatedBackground />
      <section className="relative mx-auto max-w-7xl px-4 pt-32 pb-20 sm:px-6 lg:px-8">
        {/* العنوان */}
        <ScrollReveal variant="fade-down" className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-bold text-primary dark:text-primary-lighter">
            <Code2 size={16} />
            {t("about.badge")}
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold text-slate-900 dark:text-white sm:text-6xl">
            {t("about.title1")} <span className="text-gradient">{t("about.title2")}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-slate-600 dark:text-slate-400">
            {t("about.subtitle")}
          </p>
        </ScrollReveal>

        {/* الرؤية والرسالة والقيم */}
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((item, i) => {
            const ValueIcon = VALUES_ICONS[i] || Target;
            return (
              <ScrollReveal key={i} delay={i * 0.12} variant="fade-up">
                <div className="group h-full overflow-hidden rounded-3xl glass p-8 text-center shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-glow">
                  <motion.span
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent text-white shadow-glow"
                  >
                    <ValueIcon size={30} />
                  </motion.span>
                  <h2 className="mt-5 text-xl font-extrabold text-slate-900 dark:text-white">{item.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">{item.description}</p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* المميزات */}
        <div className="mt-20">
          <ScrollReveal className="mb-10 text-center">
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
              {t("about.featuresTitle1")} <span className="text-gradient">{t("about.featuresTitle2")}</span>
            </h2>
          </ScrollReveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feat, i) => {
              const FeatureIcon = FEATURES_ICONS[i] || Sparkles;
              return (
                <ScrollReveal key={i} delay={(i % 4) * 0.1} variant="fade-up">
                  <div className="group relative h-full overflow-hidden rounded-3xl glass p-6 shadow-card transition-all duration-300 hover:-translate-y-2 hover:shadow-glow">
                    <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-secondary/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/15 text-secondary-dark dark:text-secondary">
                      <FeatureIcon size={24} />
                    </span>
                    <h3 className="mt-4 text-lg font-extrabold text-slate-900 dark:text-white">{feat.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">{feat.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* دعوة ختامية */}
        <ScrollReveal className="mt-20 text-center">
          <div className="rounded-[2.5rem] glass p-10 shadow-card sm:p-14">
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white">
              {t("about.ctaTitle1")} <span className="text-gradient">{t("about.ctaTitle2")}</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-600 dark:text-slate-400">
              {t("about.ctaSubtitle")}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button to="/fields" size="lg" icon={Target}>
                {t("about.ctaButton")}
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
