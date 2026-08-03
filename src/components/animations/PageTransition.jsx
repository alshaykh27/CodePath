import { motion } from "framer-motion";

/**
 * غلاف انتقال الصفحات: أنميشن دخول وخروج سلس لكل صفحة.
 * يُستخدم مع AnimatePresence في App.jsx.
 */
export default function PageTransition({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 40, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -30, scale: 0.99, filter: "blur(6px)" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen"
    >
      {children}
    </motion.main>
  );
}
