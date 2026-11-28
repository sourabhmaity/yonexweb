import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { INDUSTRIES } from "@/data/company";
import { IconMapper } from "@/components/IconMapper";
import { ProductQuoteButton } from "@/components/ProductQuoteButton";

export const metadata: Metadata = {
  title: "Industries We Cater To — 15 Core Process Sectors",
  description:
    "Process instrumentation, control panels, and turnkey automation across Aluminum, Fertilizer, Oil, Pharmaceutical, Brewery, Foundry, Paint, Steel, Cement, Glass, Paper, Sugar, Chemical, Mining, and Power.",
};

export default function IndustriesPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* Header */}
      <section className="bg-[#0F172A] text-white py-12 border-b-4 border-[#D31118]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-red-400">
            Cross-Industry Domain Expertise
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
            15 Core Industries We Cater To
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-3xl">
            From molten non-ferrous foundries and integrated steel plants to hazardous chemical complexes, captive power boilers, and pharmaceutical clean utilities.
          </p>

          <div className="flex flex-wrap gap-2 mt-6">
            {INDUSTRIES.map((ind) => (
              <a
                key={ind.id}
                href={`#${ind.slug}`}
                className="px-3 py-1 rounded bg-[#1E293B] hover:bg-[#D31118] border border-slate-700 text-xs font-semibold text-slate-200 hover:text-white transition-colors"
              >
                {ind.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 15 Industries Detailed Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((industry) => (
            <article
              key={industry.id}
              id={industry.slug}
              className="scroll-mt-32 bg-white rounded-xl border border-slate-200 shadow-2xs p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center text-[#D31118] shrink-0">
                    <IconMapper name={industry.iconName} className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-[#0F172A]">
                      {industry.name}
                    </h2>
                    <p className="text-xs text-slate-500">{industry.shortDesc}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Key Process Applications
                  </h3>
                  <ul className="space-y-1.5">
                    {industry.applications.map((app) => (
                      <li key={app} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D31118] shrink-0 mt-1" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Typical Instruments Supplied
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {industry.typicalInstruments.map((inst) => (
                      <span
                        key={inst}
                        className="px-2.5 py-1 rounded bg-[#F8FAFC] border border-slate-200 text-[11px] font-semibold text-[#0F172A]"
                      >
                        {inst}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                <Link
                  href="/products"
                  className="text-xs font-bold text-[#0F172A] hover:text-[#D31118] inline-flex items-center gap-1"
                >
                  Browse Catalog
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <ProductQuoteButton
                  productName={`${industry.name} Plant Instrumentation Package`}
                  label="Inquire for Sector"
                  variant="outline"
                />
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
