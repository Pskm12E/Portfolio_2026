import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { motion } from "motion/react";

export const ease = [0.16, 1, 0.3, 1] as const;
export const MotionContext = createContext(false);
export const useQuiet = () => useContext(MotionContext);

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const quiet = useQuiet();
  return (
    <motion.div
      className={className}
      initial={quiet ? false : { opacity: 0.15, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.85, ease, delay: quiet ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}
