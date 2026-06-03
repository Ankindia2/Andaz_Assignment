"use client";

import type { Course } from "@/types/course";
import { BentoGrid } from "./BentoGrid";
import { Sidebar } from "./Sidebar";

type DashboardProps = {
  courses: Course[];
  error?: string;
};

export function Dashboard({ courses, error }: DashboardProps) {
  return (
    <section className="app-shell min-h-screen bg-[#050607]" aria-label="Next-Gen Learning Dashboard">
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="w-full px-4 pb-28 pt-5 md:px-6 md:pb-8 lg:px-8">
          <header className="mx-auto mb-6 flex max-w-7xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <section>
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-slate-500">
                Student dashboard
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-white md:text-3xl">
                Next-Gen Learning Dashboard
              </h2>
            </section>
            <section className="grid grid-cols-3 gap-2 rounded-[1.25rem] border border-white/[0.08] bg-white/[0.035] p-2 text-center backdrop-blur">
              <article className="px-3 py-2">
                <p className="text-lg font-semibold text-white">4.8</p>
                <p className="text-xs text-slate-500">GPA</p>
              </article>
              <article className="px-3 py-2">
                <p className="text-lg font-semibold text-white">12</p>
                <p className="text-xs text-slate-500">Badges</p>
              </article>
              <article className="px-3 py-2">
                <p className="text-lg font-semibold text-white">96%</p>
                <p className="text-xs text-slate-500">Focus</p>
              </article>
            </section>
          </header>

          <section className="mx-auto max-w-7xl" aria-label="Learning overview">
            <BentoGrid courses={courses} error={error} />
          </section>
        </main>
      </div>
    </section>
  );
}
