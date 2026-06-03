"use client";

import { SkeletonCard } from "./SkeletonCard";
import { Sidebar } from "./Sidebar";

export function DashboardSkeleton() {
  return (
    <section className="app-shell min-h-screen bg-[#050607]" aria-label="Loading Next-Gen Learning Dashboard">
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="w-full px-4 pb-28 pt-5 md:px-6 md:pb-8 lg:px-8">
          <header className="mx-auto mb-6 max-w-7xl">
            <div className="h-4 w-48 rounded-full bg-white/[0.06]" />
            <div className="mt-3 h-8 w-full max-w-md rounded-full bg-white/[0.08]" />
          </header>
          <section className="mx-auto grid max-w-7xl auto-rows-[minmax(220px,auto)] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <SkeletonCard className="min-h-[320px] md:col-span-2 md:row-span-2" />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard className="min-h-[320px] md:col-span-2" />
          </section>
        </main>
      </div>
    </section>
  );
}
