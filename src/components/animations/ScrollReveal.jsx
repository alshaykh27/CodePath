import { motion } from "framer-motion";

const VARIANTS = {
  "fade-up": { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } },
  "fade-down": { hidden: { opacity: 0, y: -50 }, visible: { opacity: 1, y: 0 } },
  "fade-left": { hidden: { opacity: 0, x: 60 }, visible: { opacity: 1, x: 0 } },
  "fade-right": { hidden: { opacity: 0, x: -60 }, visible: { opacity: 1, x: 0 } },
  "zoom-in": { hidden: { opacity: 0, scale: 0.85 }, visible: { opacity: 1, scale: 1 } },
  blur: { hidden: { opacity: 0, filter: "blur(12px)" }, visible: { opacity: 1, filter: "blur(0px)" } },
};

/**
 * غلاف يُظهر محتواه عند دخوله نافذة العرض مع أنميشن قابل للتخصيص.
 * @param {string} variant اتجاه الأنميشن (fade-up / fade-down / ...)
 * @param {number} delay تأخير بالثواني
 * @param {boolean} once هل يُنفَّذ مرة واحدة فقط
 */
export default function ScrollReveal({
  children,
  variant = "fade-up",
  delay = 0,
  duration = 0.7,
  once = true,
  className = "",
  as = "div",
}) {
  const Comp = motion[as] || motion.div;
  const config = VARIANTS[variant] || VARIANTS["fade-up"];

  return (
    <Comp
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "0px 0px -60px 0px" }}
      variants={{ hidden: config.hidden, visible: { ...config.visible, transition: { duration, delay, ease: [0.22, 1, 0.36, 1] } } }}
      className={className}
    >
      {children}
    </Comp>
  );
}

export { VARIANTS };
