"use client";

import { AlertTriangle } from "lucide-react";

type ErrorStateProps = {
  title?: string;
  message: string;
};

export function ErrorState({ title = "Unable to load courses", message }: ErrorStateProps) {
  return (
    <section className="card-glow max-w-2xl rounded-[1.75rem] border border-amber-200/15 bg-[#0d0f12]/90 p-6 shadow-2xl shadow-black/25 backdrop-blur">
      <div className="flex gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-200/20 bg-amber-200/10 text-amber-100">
          <AlertTriangle aria-hidden="true" size={22} />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-white">{title}</h2>
          <p className="text-sm leading-6 text-slate-300">{message}</p>
        </div>
      </div>
    </section>
  );
}
