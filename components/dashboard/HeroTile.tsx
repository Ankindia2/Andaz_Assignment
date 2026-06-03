"use client";

import { Flame, GraduationCap, TrendingUp } from "lucide-react";
import { MotionItem } from "./MotionContainer";

export function HeroTile() {
  return (
    <MotionItem className="card-glow grain flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#0d0f12]/88 p-6 shadow-2xl shadow-black/30 backdrop-blur md:p-8 lg:col-span-2 lg:row-span-2">
      <header className="flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-teal-200/15 bg-teal-200/10 text-teal-100">
          <GraduationCap aria-hidden="true" size={24} />
        </div>
        <div className="rounded-full border border-amber-200/15 bg-amber-200/10 px-3 py-1 text-sm font-medium text-amber-100">
          18 day streak
        </div>
      </header>

      <section className="max-w-xl space-y-5">
        <p className="text-sm font-medium uppercase tracking-[0.28em] text-teal-100/70">
          Neural learning console
        </p>
        <div className="space-y-3">
          <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
            Welcome back, Ankit
          </h1>
          <p className="max-w-lg text-base leading-7 text-slate-300">
            Your adaptive study plan is synced. Keep the streak alive with one focused lesson today.
          </p>
        </div>
      </section>

      <footer className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-4">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Flame aria-hidden="true" size={16} className="text-amber-200" />
            Daily focus
          </div>
          <p className="mt-2 text-2xl font-semibold text-white">42 min</p>
        </div>
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.045] p-4">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <TrendingUp aria-hidden="true" size={16} className="text-emerald-200" />
            Weekly growth
          </div>
          <p className="mt-2 text-2xl font-semibold text-white">+14%</p>
        </div>
      </footer>
    </MotionItem>
  );
}
