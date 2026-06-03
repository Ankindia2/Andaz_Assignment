"use client";

import { motion } from "framer-motion";
import type { HTMLMotionProps, Variants } from "framer-motion";
import type { ReactNode } from "react";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08
    }
  }
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20
    }
  },
  hover: {
    scale: 1.015,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20
    }
  }
};

const glowVariants: Variants = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 0
  },
  hover: {
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20
    }
  }
};

type MotionContainerProps = HTMLMotionProps<"section"> & {
  children: ReactNode;
};

type MotionItemProps = {
  children: ReactNode;
  className?: string;
} & Omit<HTMLMotionProps<"article">, "children" | "className">;

export function MotionContainer({ children, className, ...props }: MotionContainerProps) {
  return (
    <motion.section
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      {...props}
    >
      {children}
    </motion.section>
  );
}

export function MotionItem({
  children,
  className,
  ...props
}: MotionItemProps) {
  const hasGlow = className?.includes("card-glow") ?? false;

  return (
    <motion.article
      className={`relative isolate ${className ?? ""}`}
      variants={itemVariants}
      whileHover="hover"
      {...props}
    >
      {hasGlow ? (
        <motion.span
          aria-hidden="true"
          className="motion-card-glow pointer-events-none absolute inset-0 z-0 rounded-[inherit] bg-[linear-gradient(135deg,rgba(45,212,191,0.18),transparent_34%),linear-gradient(315deg,rgba(245,158,11,0.14),transparent_40%)]"
          variants={glowVariants}
        />
      ) : null}
      {children}
    </motion.article>
  );
}
