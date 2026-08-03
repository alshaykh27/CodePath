import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const STYLES = {
  primary:
    "bg-gradient-to-r from-primary to-secondary text-white shadow-glow hover:shadow-glow-cyan hover:from-primary-dark hover:to-secondary-dark",
  outline:
    "border border-primary/50 text-primary dark:text-primary-lighter hover:bg-primary/10 dark:hover:bg-primary/20",
  ghost:
    "text-slate-600 dark:text-slate-300 hover:bg-slate-900/5 dark:hover:bg-white/10",
  danger:
    "bg-gradient-to-r from-red-500 to-rose-500 text-white hover:from-red-600 hover:to-rose-600",
};

const SIZES = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

/**
 * زر تفاعلي بأنميشن Framer Motion.
 * يدعم Link (to) أو زر عادي (onClick) مع أنماط مختلفة.
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  to,
  href,
  onClick,
  className = "",
  disabled = false,
  type = "button",
  icon: Icon,
  ...rest
}) {
  const classes = `${STYLES[variant]} ${SIZES[size]} relative inline-flex items-center justify-center gap-2 rounded-xl font-bold transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${className}`;

  const motionProps = {
    whileHover: disabled ? {} : { scale: 1.04, y: -2 },
    whileTap: disabled ? {} : { scale: 0.96 },
    transition: { type: "spring", stiffness: 400, damping: 17 },
  };

  const inner = (
    <>
      {Icon && <Icon size={size === "sm" ? 16 : 20} className="shrink-0" />}
      <span>{children}</span>
    </>
  );

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link to={to} className={classes} {...rest}>
          {inner}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a
        {...motionProps}
        href={href}
        target="_blank"
        rel="noreferrer"
        className={classes}
        {...rest}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      {...motionProps}
      onClick={onClick}
      disabled={disabled}
      type={type}
      className={classes}
      {...rest}
    >
      {inner}
    </motion.button>
  );
}
