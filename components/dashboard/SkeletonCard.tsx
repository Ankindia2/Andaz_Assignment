"use client";

import { motion } from "framer-motion";

type SkeletonCardProps = {
  className?: string;
};

export function SkeletonCard({ className = "" }: SkeletonCardProps) {
  return (
    <motion.article
      className={`overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-[#0d0f12]/84 p-5 shadow-xl shadow-black/20 ${className}`}
      animate={{ opacity: [0.58, 1, 0.58] }}
      transition={{
        duration: 1.7,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <div className="flex h-full min-h-[220px] flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="h-12 w-12 rounded-2xl bg-white/[0.08]" />
          <div className="h-7 w-16 rounded-full bg-white/[0.07]" />
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="h-5 w-3/4 rounded-full bg-white/[0.08]" />
            <div className="h-4 w-1/2 rounded-full bg-white/[0.06]" />
          </div>
          <div className="h-2 rounded-full bg-white/[0.08]" />
        </div>
      </div>
    </motion.article>
  );
}
