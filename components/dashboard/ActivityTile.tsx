"use client";

import { Activity, CalendarDays } from "lucide-react";
import { MotionItem } from "./MotionContainer";

const activityCells = Array.from({ length: 70 }, (_, index) => {
  const pattern = (index * 7 + index.toString().charCodeAt(0)) % 5;
  return pattern;
});

const cellTone = [
  "bg-white/[0.055]",
  "bg-teal-200/18",
  "bg-emerald-200/28",
  "bg-amber-200/24",
  "bg-cyan-200/32"
];

export function ActivityTile() {
  return (
    <MotionItem className="card-glow grain min-h-[320px] rounded-[2rem] border border-white/[0.09] bg-[#0d0f12]/88 p-6 shadow-2xl shadow-black/25 backdrop-blur lg:col-span-2">
      <div className="flex h-full flex-col justify-between gap-8">
        <header className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-teal-100/70">
              <Activity aria-hidden="true" size={16} />
              Activity pulse
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-white">Learning contribution map</h2>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.045] text-slate-200">
            <CalendarDays aria-hidden="true" size={20} />
          </div>
        </header>

        <section className="space-y-5" aria-label="Mock learning activity chart">
          <div className="grid grid-flow-col grid-rows-7 gap-2 overflow-hidden">
            {activityCells.map((tone, index) => (
              <span
                aria-hidden="true"
                className={`aspect-square min-h-3 rounded-[0.35rem] border border-white/[0.045] ${cellTone[tone]}`}
                key={`${tone}-${index}`}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-400">
            <span>10 week learning rhythm</span>
            <span className="text-slate-300">312 actions logged</span>
          </div>
        </section>
      </div>
    </MotionItem>
  );
}
