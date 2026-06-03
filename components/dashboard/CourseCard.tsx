"use client";

import {
  BookOpen,
  Brain,
  Code2,
  Database,
  LineChart,
  Sparkles
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Course } from "@/types/course";
import { AnimatedProgressBar } from "./AnimatedProgressBar";
import { MotionItem } from "./MotionContainer";

const iconMap: Record<string, LucideIcon> = {
  Brain,
  Code2,
  Database,
  LineChart,
  Sparkles
};

type CourseCardProps = {
  course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
  const Icon = iconMap[course.icon_name] ?? BookOpen;

  return (
    <MotionItem className="card-glow grain min-h-[238px] rounded-[1.75rem] border border-white/[0.08] bg-[#0d0f12]/84 p-5 shadow-xl shadow-black/20 backdrop-blur">
      <div className="flex h-full flex-col justify-between">
        <header className="flex items-start justify-between gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.1] bg-white/[0.055] text-teal-100">
            <Icon aria-hidden="true" size={22} />
          </div>
          <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-sm font-medium text-slate-200">
            {course.progress}%
          </span>
        </header>

        <section className="space-y-4">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold leading-snug text-white">{course.title}</h2>
            <p className="text-sm leading-6 text-slate-400">Adaptive module progress</p>
          </div>
          <AnimatedProgressBar value={course.progress} label={`${course.title} progress`} />
        </section>
      </div>
    </MotionItem>
  );
}
