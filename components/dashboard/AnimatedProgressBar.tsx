"use client";

import { motion } from "framer-motion";

type AnimatedProgressBarProps = {
  value: number;
  label: string;
};

export function AnimatedProgressBar({ value, label }: AnimatedProgressBarProps) {
  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div className="space-y-2" aria-label={label}>
      <div className="h-2 overflow-hidden rounded-full bg-white/[0.08] ring-1 ring-white/[0.06]">
        <motion.div
          className="h-full origin-left rounded-full bg-gradient-to-r from-teal-300 via-emerald-300 to-amber-200"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: safeValue / 100 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
            delay: 0.18
          }}
          style={{ transformOrigin: "left center" }}
        />
      </div>
      <span className="sr-only">{safeValue}% complete</span>
    </div>
  );
}
