"use client";

import { ErrorState } from "@/components/dashboard/ErrorState";

export default function Error() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050607] p-6">
      <ErrorState
        title="Dashboard could not render"
        message="Something unexpected happened while preparing the learning dashboard. Refresh the page or check the local console for details."
      />
    </main>
  );
}
