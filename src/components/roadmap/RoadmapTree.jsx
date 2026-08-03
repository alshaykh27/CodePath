import { useMemo } from "react";
import { motion } from "framer-motion";
import { MousePointerClick, MoveHorizontal } from "lucide-react";
import RoadmapNode from "./RoadmapNode";
import { useLanguage } from "../../context/LanguageContext";

const H_SPACING = 220; // المسافة الأفقية بين الفروع
const V_SPACING = 170; // المسافة الرأسية بين المستويات
const PAD_X = 120; // هامش جانبي
const PAD_Y = 70; // هامش علوي
const NODE_W = 176;
const NODE_H = 64;

/**
 * بناء شجرة من العقد المسطّحة (كل عقدة تشير لأبنائها بالمعرّف)
 * وإيجاد الجذور (العقد التي لا يشير إليها أحد).
 */
function buildTree(nodes) {
  const map = new Map(nodes.map((n) => [n.id, { ...n, children: [] }]));
  const referenced = new Set();

  nodes.forEach((n) => {
    (n.children || []).forEach((cid) => {
      if (map.has(cid)) {
        map.get(n.id).children.push(map.get(cid));
        referenced.add(cid);
      }
    });
  });

  const roots = nodes.filter((n) => !referenced.has(n.id)).map((n) => map.get(n.id));
  return { map, roots };
}

/**
 * تخطيط الشجرة (Tree Layout):
 * يُمرَّر العقد بترتيب العمق أولاً، وتُعطى كل ورقة فتحة رأسية فريدة،
 * بينما تأخذ العقدة الأم متوسط مواضع أبنائها لتتوسطهم.
 */
function computeLayout(map, roots) {
  const positions = new Map();
  let leafIndex = 0;

  function walk(node, depth) {
    if (node.children.length === 0) {
      leafIndex += 1;
      positions.set(node.id, { x: leafIndex, y: depth });
      return leafIndex;
    }
    const xs = node.children.map((c) => walk(c, depth + 1));
    const avg = xs.reduce((a, b) => a + b, 0) / xs.length;
    positions.set(node.id, { x: avg, y: depth });
    return avg;
  }

  roots.forEach((r) => walk(r, 0));
  return positions;
}

/**
 * خريطة الطريق التفاعلية: شجرة SVG بروابط متحركة بين المهارات.
 * تعرض كل عقدة قابلة للنقر وتُبرز المسارات المكتملة.
 */
export default function RoadmapTree({ roadmap, completedIds, color, onSelectNode }) {
  const { t } = useLanguage();
  const { map, roots } = useMemo(() => buildTree(roadmap.nodes), [roadmap]);
  const positions = useMemo(() => computeLayout(map, roots), [map, roots]);

  const layout = useMemo(() => {
    let maxDepth = 0;
    let maxX = 0;
    positions.forEach((p) => {
      maxDepth = Math.max(maxDepth, p.y);
      maxX = Math.max(maxX, p.x);
    });
    const width = maxX * H_SPACING + PAD_X * 2;
    const height = maxDepth * V_SPACING + PAD_Y * 2 + NODE_H;
    return { width, height, px: (p) => p.x * H_SPACING + PAD_X, py: (p) => p.y * V_SPACING + PAD_Y };
  }, [positions]);

  // بناء الروابط بين الآباء والأبناء مع إحداثيات الانحناء
  const edges = useMemo(() => {
    const result = [];
    roadmap.nodes.forEach((n) => {
      const parent = positions.get(n.id);
      if (!parent) return;
      (n.children || []).forEach((cid) => {
        const child = positions.get(cid);
        if (!child) return;
        const sx = layout.px(parent);
        const sy = layout.py(parent) + NODE_H / 2;
        const ex = layout.px(child);
        const ey = layout.py(child) - NODE_H / 2;
        const mid = (sy + ey) / 2;
        result.push({
          id: `${n.id}-${cid}`,
          from: n.id,
          to: cid,
          d: `M ${sx} ${sy} C ${sx} ${mid}, ${ex} ${mid}, ${ex} ${ey}`,
          depth: child.y,
        });
      });
    });
    return result;
  }, [roadmap, positions, layout]);

  const isCompleted = (id) => completedIds.includes(id);

  return (
    <div>
      {/* تلميح للتمرير الأفقي على الجوال */}
      <div className="mb-3 flex items-center justify-between gap-2 rounded-xl glass px-4 py-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1.5">
          <MousePointerClick size={14} className="text-secondary" />
          {t("tree.hint")}
        </span>
        <span className="hidden items-center gap-1.5 sm:flex">
          <MoveHorizontal size={14} className="text-primary" />
          {t("tree.mobileHint")}
        </span>
      </div>

      <div className="overflow-x-auto overflow-y-hidden pb-6" role="region" aria-label={t("tree.ariaLabel")}>
        <div className="mx-auto min-w-[560px]" style={{ width: layout.width, height: layout.height, direction: "ltr" }}>
          {/* طبقة الروابط */}
          <svg
            className="pointer-events-none absolute"
            width={layout.width}
            height={layout.height}
            viewBox={`0 0 ${layout.width} ${layout.height}`}
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="edge-active" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={color} />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>

            {edges.map((edge) => {
              const active = isCompleted(edge.to);
              const delay = edge.depth * 0.14 + 0.3;
              return (
                <g key={edge.id}>
                  {/* خط أساسي باهت يُرسم تدريجياً */}
                  <motion.path
                    d={edge.d}
                    stroke={active ? "url(#edge-active)" : color}
                    strokeOpacity={active ? 0.85 : 0.2}
                    strokeWidth={active ? 2.5 : 2}
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, delay, ease: "easeOut" }}
                  />
                  {/* خط "سائل" متحرك للروابط المكتملة */}
                  {active && (
                    <motion.path
                      d={edge.d}
                      stroke="#ffffff"
                      strokeWidth={1.5}
                      strokeDasharray="3 16"
                      strokeLinecap="round"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 0.9, 0.9, 0], pathOffset: [0, 1] }}
                      transition={{ duration: 2.2, delay: delay + 0.8, repeat: Infinity, repeatDelay: 1.4, ease: "easeInOut" }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* طبقة العقد */}
          {roadmap.nodes.map((node) => {
            const pos = positions.get(node.id);
            if (!pos) return null;
            const cx = layout.px(pos);
            const cy = layout.py(pos);
            return (
              <RoadmapNode
                key={node.id}
                node={node}
                x={cx}
                y={cy}
                delay={pos.y * 0.14 + 0.1}
                completed={isCompleted(node.id)}
                color={color}
                onSelect={onSelectNode}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
