import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardCheck } from "lucide-react";
import { SERVICES } from "@/data/company";
import { IconMapper } from "@/components/IconMapper";
import { ProductQuoteButton } from "@/components/ProductQuoteButton";

export const metadata: Metadata = {
  title: "Services & Activities — Manufacturing, Engineering & Turnkey C&I",
  description:
    "Explore Yonex Engineering's 5 core activities: In-house Manufacturing, Trading & Marketing, Design & Detail Engineering, Erection/Commissioning & Calibration, and Turnkey Projects.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* Header */}
      <section className="bg-[#0F172A] text-white py-12 border-b-4 border-[#D31118]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-red-400">
            5 Core Engineering Activities • Since 1995
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
            Services &amp; Activities
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-3xl">
            From in-house sensor &amp; panel manufacturing to design engineering, field erection, calibration, and single-point turnkey plant automation.
          </p>

          {/* Quick Jump Anchors */}
          <div className="flex flex-wrap gap-2 mt-6">
            {SERVICES.map((srv, idx) => (
              <a
                key={srv.id}
                href={`#${srv.slug}`}
                className="px-3 py-1.5 rounded-md bg-[#1E293B] hover:bg-[#D31118] border border-slate-700 text-xs font-semibold text-slate-200 hover:text-white transition-colors"
              >
                0{idx + 1}. {srv.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Service Detail Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {SERVICES.map((service, index) => (
          <article
            key={service.id}
            id={service.slug}
            className="scroll-mt-32 bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden"
          >
            <div className="bg-[#1E293B] text-white px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-lg bg-[#D31118] flex items-center justify-center text-white shrink-0">
                  <IconMapper name={service.iconName} className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono text-red-300 uppercase tracking-wider">
                    Activity 0{index + 1}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold">{service.title}</h2>
                </div>
              </div>
              <ProductQuoteButton
                productName={`Service Inquiry: ${service.title}`}
                label="Discuss Requirement"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                {service.description}
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-lg p-5 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                    Technical Scope &amp; Capabilities
                  </h3>
                  <ul className="space-y-2.5">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#D31118] shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-5 space-y-3 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] flex items-center gap-2">
                      <ClipboardCheck className="w-4 h-4 text-[#D31118]" />
                      Key Deliverables
                    </h3>
                    <ul className="space-y-2">
                      {service.deliverables.map((del) => (
                        <li
                          key={del}
                          className="text-sm text-slate-700 px-3 py-2 rounded bg-[#F8FAFC] border border-slate-100 font-medium"
                        >
                          {del}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4">
                    <Link
                      href="/products"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D31118] hover:underline"
                    >
                      Explore Related Product Catalog
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
