import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProjectsClient } from "@/components/ProjectsClient";

export const metadata: Metadata = {
  title: "Projects & Clients — Turnkey References & Sector Experience",
  description:
    "Explore Yonex Engineering's completed turnkey instrumentation project references, ongoing field executions, and industrial client sectors.",
};

export default function ProjectsPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <section className="bg-[#0F172A] text-white py-12 border-b-4 border-[#D31118]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-red-400">
            Field Execution &amp; Industrial Track Record
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
            Projects &amp; Clients
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-3xl">
            Representative turnkey C&amp;I project references, ongoing execution packages, and core industrial sectors supported by Yonex Engineering Services Pvt. Ltd.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Suspense
          fallback={
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-sm text-slate-500">
              Loading projects &amp; client directory...
            </div>
          }
        >
          <ProjectsClient />
        </Suspense>
      </section>
    </div>
  );
}
