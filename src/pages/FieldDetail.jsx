import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Layers,
  Clock,
  AlertTriangle,
  Award,
} from "lucide-react";
import AnimatedBackground from "../components/animations/AnimatedBackground";
import PageTransition from "../components/animations/PageTransition";
import ScrollReveal from "../components/animations/ScrollReveal";
import RoadmapTree from "../components/roadmap/RoadmapTree";
import RoadmapModal from "../components/roadmap/RoadmapModal";
import ProgressBar from "../components/common/ProgressBar";
import { getFieldById } from "../data/fields";
import { getRoadmapById } from "../data/roadmaps";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useLanguage } from "../context/LanguageContext";

/**
 * صفحة تفاصيل المجال: رأس تعريفي + شريط تقدم + خريطة طريق تفاعلية.
 * تقدم المستخدم محفوظ في localStorage تحت المفتاح "codepath_progress".
 */
export default function FieldDetail() {
  const { t, pick, localizeField, localizeRoadmap } = useLanguage();
  const { fieldId } = useParams();
  const field = localizeField(getFieldById(fieldId));
  const roadmap = localizeRoadmap(getRoadmapById(fieldId));

  const [progress, setProgress] = useLocalStorage("codepath_progress", {});
  const [selectedNode, setSelectedNode] = useState(null);

  const completedIds = useMemo(() => progress[fieldId] || [], [progress, fieldId]);
  const totalNodes = roadmap?.nodes.length || 0;
  const percent = totalNodes ? Math.round((completedIds.length / totalNodes) * 100) : 0;
  const isComplete = totalNodes > 0 && completedIds.length === totalNodes;

  if (!field || !roadmap) {
    return (
      <PageTransition>
        <section className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
          <AlertTriangle size={56} className="text-amber-500" />
          <h1 className="mt-4 text-3xl font-extrabold text-slate-900 dark:text-white">
            {t("fieldDetail.notFoundTitle")}
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">{t("fieldDetail.notFoundSubtitle")}</p>
          <Link
            to="/fields"
            className="mt-6 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 font-bold text-white shadow-glow"
          >
            {t("fieldDetail.viewFields")}
          </Link>
        </section>
      </PageTransition>
    );
  }

  const toggleComplete = (nodeId) => {
    setProgress((prev) => {
      const list = prev[fieldId] || [];
      const updated = list.includes(nodeId) ? list.filter((id) => id !== nodeId) : [...list, nodeId];
      return { ...prev, [fieldId]: updated };
    });
  };

  const resetProgress = () => {
    if (window.confirm(t("fieldDetail.resetConfirm"))) {
      setProgress((prev) => ({ ...prev, [fieldId]: [] }));
    }
  };

  return (
    <>
      <AnimatedBackground />
      <section className="relative mx-auto w-full max-w-7xl px-4 pt-28 pb-20 sm:px-6 lg:px-8">
        {/* مسار التنقل */}
        <ScrollReveal variant="fade-down">
          <nav className="flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400" aria-label={t("nav.home")}>
            <Link to="/" className="transition-colors hover:text-primary">{t("nav.home")}</Link>
            <ArrowRight size={14} className="rotate-180" />
            <Link to="/fields" className="transition-colors hover:text-primary">{t("nav.fields")}</Link>
            <ArrowRight size={14} className="rotate-180" />
            <span className="text-primary dark:text-primary-lighter">{field.name}</span>
          </nav>
        </ScrollReveal>

        {/* رأس المجال */}
        <div className="mt-8 overflow-hidden rounded-[2.5rem] glass p-1 shadow-card">
          <div className={`relative overflow-hidden rounded-[2.3rem] bg-gradient-to-l ${field.gradient} p-8 sm:p-12`}>
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-black/10 blur-3xl" aria-hidden="true" />

            <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="flex items-start gap-5">
                <motion.span
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 15, delay: 0.2 }}
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-white/20 text-white shadow-card backdrop-blur-sm"
                >
                  <field.icon size={40} />
                </motion.span>
                <div className="min-w-0">
                  <h1 className="break-words font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                    {field.name}
                  </h1>
                  <p className="mt-1 text-sm font-semibold text-white/80">{roadmap.tagline}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                      <Layers size={13} />
                      {t("common.skills", { n: totalNodes })}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                      <Clock size={13} />
                      {pick(field, "duration")}
                    </span>
                  </div>
                </div>
              </div>

              {/* نسبة الإنجاز الجارية */}
              <div className="w-full max-w-sm rounded-2xl bg-white/15 p-4 backdrop-blur-md lg:w-80">
                <ProgressBar value={percent} className="[&_span]:text-white [&_span]:!text-white [&_.text-gradient]:!bg-none [&_.text-gradient]:text-white" />
                {isComplete && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 flex items-center gap-1.5 text-sm font-bold text-white"
                  >
                    <Award size={16} />
                    {t("fieldDetail.congrats")}
                  </motion.p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* وصف الخريطة */}
        <ScrollReveal className="mx-auto mt-8 max-w-3xl text-center">
          <p className="text-lg leading-9 text-slate-600 dark:text-slate-300">{roadmap.summary}</p>
        </ScrollReveal>

        {/* الخريطة */}
        <ScrollReveal variant="fade-up" className="mt-8">
          <RoadmapTree
            roadmap={roadmap}
            completedIds={completedIds}
            color={field.color}
            onSelectNode={(node) => setSelectedNode(node)}
          />
        </ScrollReveal>

        {/* شريط تقدم ثابت في أسفل الشاشة على الموبايل */}
        <div className="fixed inset-x-4 bottom-4 z-40 rounded-2xl glass-strong p-3 shadow-card lg:hidden">
          <div className="flex items-center gap-3">
            <ProgressBar value={percent} className="flex-1" />
            <button
              onClick={resetProgress}
              className="rounded-xl p-2 text-slate-500 transition-colors hover:bg-rose-500/10 hover:text-rose-500"
              aria-label={t("common.resetProgress")}
              title={t("common.resetProgress")}
            >
              <RotateCcw size={18} />
            </button>
          </div>
        </div>

        {/* نافذة تفاصيل المهارة */}
        <RoadmapModal
          node={selectedNode}
          roadmap={roadmap}
          open={Boolean(selectedNode)}
          onClose={() => setSelectedNode(null)}
          onToggleComplete={() => selectedNode && toggleComplete(selectedNode.id)}
          isCompleted={selectedNode ? completedIds.includes(selectedNode.id) : false}
          color={field.color}
        />
      </section>
    </>
  );
}
