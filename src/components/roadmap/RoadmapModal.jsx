import { motion } from "framer-motion";
import { CheckCircle2, Circle, ExternalLink, BookOpen, ArrowRight, GraduationCap } from "lucide-react";
import Modal from "../common/Modal";
import IconByName from "../common/IconByName";
import { LEVELS } from "../common/Badge";
import { useLanguage } from "../../context/LanguageContext";

/**
 * نافذة تفاصيل المهارة داخل خريطة الطريق:
 * شرح مبسط، مستوى الصعوبة، مصادر تعلم، وزر تحديد كمكتمل.
 */
export default function RoadmapModal({
  node,
  roadmap,
  open,
  onClose,
  onToggleComplete,
  isCompleted,
  color,
}) {
  const { t } = useLanguage();
  if (!node) return null;

  const levelConfig = LEVELS[node.level] || LEVELS.beginner;
  const children = (node.children || [])
    .map((id) => roadmap.nodes.find((n) => n.id === id))
    .filter(Boolean);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={t("modal.skillDetails")}
      footer={
        <>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-900/5 dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/10"
          >
            {t("common.close")}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onToggleComplete}
            className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white transition-colors ${
              isCompleted
                ? "bg-slate-600/80 hover:bg-slate-700"
                : "bg-gradient-to-r from-primary to-secondary shadow-glow"
            }`}
          >
            {isCompleted ? <CheckCircle2 size={16} /> : <Circle size={16} />}
            {isCompleted ? t("common.cancelComplete") : t("common.markComplete")}
          </motion.button>
        </>
      }
    >
      {/* رأس محتوى المهارة */}
      <div className="flex items-start gap-4">
        <motion.span
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.1 }}
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-white shadow-glow"
          style={{ background: `linear-gradient(135deg, ${color}, #22d3ee)` }}
        >
          <IconByName name={node.icon} size={30} />
        </motion.span>
        <div className="min-w-0">
          <h4 className="text-xl font-extrabold text-slate-900 dark:text-white">{node.title}</h4>
          <span
            className={`mt-2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold ${levelConfig.classes}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${levelConfig.dot}`} aria-hidden="true" />
            {t("common.levelBadge", { label: t(levelConfig.key) })}
          </span>
        </div>
      </div>

      {/* الوصف */}
      <p className="mt-5 text-[15px] leading-8 text-slate-600 dark:text-slate-300">
        {node.description}
      </p>

      {/* مصادر التعلم */}
      <div className="mt-6">
        <h5 className="mb-3 flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <BookOpen size={18} className="text-primary" />
          {t("modal.resources")}
        </h5>
        <ul className="space-y-2.5">
          {node.resources?.map((res, i) => (
            <motion.li
              key={res.url + i}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.08 }}
            >
              <a
                href={res.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl glass px-4 py-3 transition-all hover:translate-x-[-4px] hover:shadow-glow"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="rounded-lg bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary dark:bg-primary/20 dark:text-primary-lighter">
                    {res.type}
                  </span>
                  <span className="truncate text-sm font-semibold text-slate-700 group-hover:text-primary dark:text-slate-200 dark:group-hover:text-primary-lighter">
                    {res.title}
                  </span>
                </span>
                <ExternalLink
                  size={16}
                  className="shrink-0 text-slate-400 transition-transform group-hover:-translate-x-1 group-hover:text-secondary"
                />
              </a>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* الخطوة التالية */}
      {children.length > 0 && (
        <div className="mt-6 rounded-2xl bg-primary/5 dark:bg-primary/10 p-4">
          <h5 className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <GraduationCap size={17} className="text-secondary" />
            {t("modal.next")}
          </h5>
          <div className="flex flex-wrap gap-2">
            {children.map((child) => (
              <span
                key={child.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200"
              >
                <ArrowRight size={12} className="text-secondary" />
                {child.title}
              </span>
            ))}
          </div>
        </div>
      )}
    </Modal>
  );
}
