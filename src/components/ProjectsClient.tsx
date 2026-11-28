"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Building2, CheckCircle2, Clock, MapPin, Wrench } from "lucide-react";
import { CLIENT_SECTORS, PROJECTS } from "@/data/company";
import { useQuoteModal } from "./QuoteContext";

type ProjectTab = "references" | "ongoing" | "clients";

export function ProjectsClient() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const initialTab: ProjectTab =
    tabParam === "ongoing" || tabParam === "clients" ? tabParam : "references";

  const [activeTab, setActiveTab] = useState<ProjectTab>(initialTab);
  const [sectorFilter, setSectorFilter] = useState<string>("All");
  const { openQuoteModal } = useQuoteModal();

  const referenceProjects = PROJECTS.filter((p) => p.status === "completed");
  const ongoingProjects = PROJECTS.filter((p) => p.status === "ongoing");

  const sectors = useMemo(() => {
    const list =
      activeTab === "references"
        ? referenceProjects.map((p) => p.sector)
        : activeTab === "ongoing"
          ? ongoingProjects.map((p) => p.sector)
          : [];
    return ["All", ...Array.from(new Set(list))];
  }, [activeTab, referenceProjects, ongoingProjects]);

  const displayedProjects = useMemo(() => {
    const source = activeTab === "ongoing" ? ongoingProjects : referenceProjects;
    if (sectorFilter === "All") return source;
    return source.filter((p) => p.sector === sectorFilter);
  }, [activeTab, sectorFilter, ongoingProjects, referenceProjects]);

  const handleTabChange = (tab: ProjectTab) => {
    setActiveTab(tab);
    setSectorFilter("All");
  };

  return (
    <div className="space-y-8">
      {/* Top Tabs */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleTabChange("references")}
            className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "references"
                ? "bg-[#D31118] text-white"
                : "bg-[#F8FAFC] text-slate-700 hover:bg-slate-200"
            }`}
          >
            Project References ({referenceProjects.length})
          </button>
          <button
            type="button"
            onClick={() => handleTabChange("ongoing")}
            className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "ongoing"
                ? "bg-[#D31118] text-white"
                : "bg-[#F8FAFC] text-slate-700 hover:bg-slate-200"
            }`}
          >
            Ongoing Projects ({ongoingProjects.length})
          </button>
          <button
            type="button"
            onClick={() => handleTabChange("clients")}
            className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "clients"
                ? "bg-[#D31118] text-white"
                : "bg-[#F8FAFC] text-slate-700 hover:bg-slate-200"
            }`}
          >
            Client List &amp; Sectors ({CLIENT_SECTORS.length})
          </button>
        </div>

        {activeTab !== "clients" && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-slate-500 mr-1">Sector:</span>
            {sectors.map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setSectorFilter(sec)}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                  sectorFilter === sec
                    ? "bg-[#0F172A] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {sec}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Tab Content */}
      {activeTab === "clients" ? (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
            <h2 className="text-xl font-bold text-[#0F172A]">
              Industrial Client Sectors Served Since 1995
            </h2>
            <p className="text-sm text-slate-600">
              Yonex Engineering Services supports heavy process industries, EPC contractors, and plant maintenance divisions across Eastern India and nationwide. Contact our Kolkata office for formal vendor empanelment dossiers and client reference letters.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CLIENT_SECTORS.map((cs) => (
              <div
                key={cs.id}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#0F172A] text-white flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5 text-red-400" />
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A]">{cs.sector}</h3>
                </div>

                <ul className="space-y-2">
                  {cs.representativeEntities.map((entity) => (
                    <li
                      key={entity}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#D31118] shrink-0 mt-0.5" />
                      <span>{entity}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-slate-100 text-xs text-slate-600">
                  <span className="font-semibold text-[#0F172A]">Typical Scope: </span>
                  {cs.engagementScope}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#1E293B] text-white rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold">Need Vendor Empanelment or Reference List?</h3>
              <p className="text-xs text-slate-300 mt-1">
                Request our ISO 9001:2015, MSME, and past-performance credential pack.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openQuoteModal("Vendor Empanelment & Project Credential Pack")}
              className="px-4 py-2.5 rounded-md bg-[#D31118] hover:bg-[#A80D13] text-white text-xs font-semibold shrink-0 cursor-pointer"
            >
              Request Credential Pack
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedProjects.map((project) => (
            <article
              key={project.id}
              className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-[#0F172A] text-white text-xs font-bold uppercase tracking-wider">
                    {project.sector}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded ${
                      project.status === "ongoing"
                        ? "bg-amber-50 text-amber-700 border border-amber-200"
                        : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    }`}
                  >
                    {project.status === "ongoing" ? (
                      <Clock className="w-3.5 h-3.5" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    )}
                    {project.year}
                  </span>
                </div>

                <h2 className="text-lg font-extrabold text-[#0F172A]">
                  {project.title}
                </h2>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                  <span className="font-medium text-slate-700">{project.clientType}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#D31118]" />
                    {project.location}
                  </span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {project.summary}
                </p>

                <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-4 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Executed C&amp;I / Electrical Scope
                  </p>
                  <ul className="space-y-1.5">
                    {project.scope.map((s) => (
                      <li key={s} className="flex items-start gap-2 text-xs text-slate-700">
                        <Wrench className="w-3.5 h-3.5 text-[#D31118] shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-400">
                  ID: {project.id.toUpperCase()}
                </span>
                <button
                  type="button"
                  onClick={() => openQuoteModal(`Similar Turnkey Scope: ${project.title}`)}
                  className="text-xs font-semibold text-[#D31118] hover:underline cursor-pointer"
                >
                  Request Similar Package Quote →
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
