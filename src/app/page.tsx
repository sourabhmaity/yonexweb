"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Cpu,
  Factory,
  Gauge,
  Package,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { COMPANY_INFO, INDUSTRIES, SERVICES } from "@/data/company";
import {
  FEATURED_MANUFACTURED_PRODUCTS,
  MANUFACTURING_PRODUCTS,
  TRADING_PRODUCTS,
} from "@/data/products";
import { HeroCarousel } from "@/components/HeroCarousel";
import { IconMapper } from "@/components/IconMapper";
import { useQuoteModal } from "@/components/QuoteContext";

export default function HomePage() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <div>
      {/* 1. Hero Banner / Carousel */}
      <HeroCarousel />

      {/* 2. Credibility & Legacy Bar */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {COMPANY_INFO.credibilityMetrics.map((metric) => (
              <div
                key={metric.label}
                className="flex items-center gap-3.5 px-4 py-3 rounded-lg bg-[#F8FAFC] border border-slate-200"
              >
                <div className="w-2 h-10 rounded-full bg-[#D31118] shrink-0" />
                <div>
                  <div className="text-lg sm:text-xl font-extrabold text-[#0F172A] tabular-specs">
                    {metric.value}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-600">
                    {metric.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Who We Are & Why Yonex (Split Section) */}
      <section className="py-14 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D31118]">
                <Award className="w-4 h-4" />
                Established 1995 • Kolkata, India
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                Dedicated Control, Instrumentation &amp; Electrical Engineering Partner
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Operating since 1995,{" "}
                <strong className="text-[#0F172A]">{COMPANY_INFO.legalName}</strong>{" "}
                combines in-house precision instrument manufacturing with turnkey electrical and process automation execution.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Our dedicated field teams handle C&amp;I and electrical erection, commissioning, preventive maintenance, and NABL-traceable calibration—guiding industrial plants from initial hardware analysis and sizing right through to reliable field installation for optimum operational value.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold transition-colors"
                >
                  About Yonex Engineering
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-[#0F172A] text-sm font-semibold transition-colors"
                >
                  View Project References
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-5">
                <h3 className="text-lg font-bold text-[#0F172A] border-b border-slate-100 pb-3">
                  Why Process Plants Trust Yonex Engineering
                </h3>
                <ul className="space-y-4">
                  {[
                    {
                      title: "Hardware Analysis to Field Installation",
                      desc: "Engineering support covering instrument selection, orifice/valve sizing, panel schematics, impulse hook-up, and live loop commissioning.",
                    },
                    {
                      title: "Single-Source Manufacturing + Trading",
                      desc: "Eliminate multi-vendor delays by sourcing manufactured gauges, thermocouples & panels alongside smart HART/FF transmitters and PLCs.",
                    },
                    {
                      title: "ISO 9001:2015 Audited Quality & Calibration",
                      desc: "Every manufactured gauge, switch, sensor, and control panel undergoes rigorous hydrostatic, thermal, and functional testing prior to dispatch.",
                    },
                    {
                      title: "Dedicated C&I Maintenance & Shutdown Teams",
                      desc: "Rapid mobilization across Eastern India and nationwide process sites for AMC support, fault diagnosis, and annual calibration.",
                    },
                  ].map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#D31118] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-sm font-bold text-[#0F172A]">{item.title}</div>
                        <div className="text-xs sm:text-sm text-slate-600 mt-0.5">{item.desc}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Two Core Divisions Showcase (2-Column Cards) */}
      <section className="py-14 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-wider text-[#D31118]">
              Dual Engineering Capability
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-1">
              Two Integrated Product Divisions
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* In-House Manufacturing Card */}
            <div className="rounded-xl bg-[#0F172A] text-white p-7 sm:p-8 flex flex-col justify-between border-t-4 border-[#D31118] shadow-lg">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-400">
                    <Factory className="w-4 h-4" />
                    Division 01 • 10 Product Lines
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#1E293B] text-xs font-mono text-slate-300">
                    Kolkata Works
                  </span>
                </div>
                <h3 className="text-2xl font-bold">In-House Manufacturing</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Custom gauges, mercury &amp; dial thermometers, magnetic liquid level gauges, float &amp; displacement level switches, metal &amp; molten-metal thermocouples/RTDs, primary flow elements, MCC/PLC/instrument control panels, and SS/MS/CS hardware fittings.
                </p>
                <div className="grid grid-cols-2 gap-2 pt-2 text-xs text-slate-300">
                  {MANUFACTURING_PRODUCTS.slice(0, 6).map((p) => (
                    <Link
                      key={p.id}
                      href={`/products/${p.slug}`}
                      className="flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D31118]" />
                      <span className="truncate">{p.name}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between">
                <Link
                  href="/products?category=manufacturing"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-red-400 transition-colors"
                >
                  Explore 10 Manufactured Lines
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Authorized Trading & Automation Card */}
            <div className="rounded-xl bg-[#1E293B] text-white p-7 sm:p-8 flex flex-col justify-between border-t-4 border-slate-500 shadow-lg">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                    <Package className="w-4 h-4 text-[#D31118]" />
                    Division 02 • 16 Product Lines
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#0F172A] text-xs font-mono text-slate-300">
                    OEM &amp; Automation
                  </span>
                </div>
                <h3 className="text-2xl font-bold">Authorized Trading &amp; Automation</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  HART &amp; Foundation Fieldbus transmitters, ultrasonic &amp; radar level transmitters, control &amp; butterfly valves, actuators with positioners, PLCs &amp; spare cards, VFDs/drives, PID controllers, paperless recorders, annunciators, and CO gas detectors.
                </p>
                <div className="grid grid-cols-2 gap-2 pt-2 text-xs text-slate-300">
                  {TRADING_PRODUCTS.slice(0, 6).map((p) => (
                    <Link
                      key={p.id}
                      href={`/products/${p.slug}`}
                      className="flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                      <span className="truncate">{p.shortName}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-700 flex items-center justify-between">
                <Link
                  href="/products?category=trading"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-red-400 transition-colors"
                >
                  Explore 16 Trading Lines
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Manufactured Products (With Real Spec Previews) */}
      <section className="py-14 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#D31118]">
                Engineered Specifications
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-1">
                Featured Manufactured Products
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D31118] hover:text-[#A80D13]"
            >
              View All 26 Product Lines
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURED_MANUFACTURED_PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl border border-slate-200 hover:border-[#D31118]/60 hover:shadow-md transition-all flex flex-col justify-between p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-red-50 text-[#D31118]">
                      {product.badgeText}
                    </span>
                    <Gauge className="w-4 h-4 text-slate-400 shrink-0" />
                  </div>

                  <h3 className="text-base font-bold text-[#0F172A] leading-snug">
                    <Link
                      href={`/products/${product.slug}`}
                      className="hover:text-[#D31118] transition-colors"
                    >
                      {product.name}
                    </Link>
                  </h3>

                  <div className="bg-[#F8FAFC] border border-slate-200 rounded-md px-3 py-2 text-xs font-mono text-[#0F172A] tabular-specs leading-relaxed">
                    {product.keyHighlight}
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-xs font-bold text-[#0F172A] hover:text-[#D31118] inline-flex items-center gap-1"
                  >
                    Full Specs
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => openQuoteModal(product.name)}
                    className="text-xs font-semibold text-[#D31118] hover:underline cursor-pointer"
                  >
                    Get Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 5 Core Services / Activities Grid */}
      <section className="py-14 sm:py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#D31118]">
                Lifecycle Execution
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-1">
                5 Core Services &amp; Activities
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D31118] hover:text-[#A80D13]"
            >
              Explore Service Capabilities
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {SERVICES.map((service, index) => (
              <Link
                key={service.id}
                href={`/services#${service.slug}`}
                className="group bg-[#F8FAFC] hover:bg-[#0F172A] border border-slate-200 hover:border-[#0F172A] rounded-xl p-5 transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-white group-hover:bg-[#D31118] border border-slate-200 group-hover:border-[#D31118] flex items-center justify-center text-[#D31118] group-hover:text-white transition-colors">
                      <IconMapper name={service.iconName} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono text-slate-400 group-hover:text-slate-500">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0F172A] group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 group-hover:text-slate-300 leading-relaxed">
                    {service.summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200 group-hover:border-slate-700 text-xs font-semibold text-[#D31118] group-hover:text-red-400 inline-flex items-center gap-1">
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 15 Industries We Cater To (Clean Icon Grid) */}
      <section className="py-14 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#D31118]">
                Cross-Sector Proven
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-1">
                15 Industries We Cater To
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#D31118] hover:text-[#A80D13]"
            >
              Industry Applications Guide
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {INDUSTRIES.map((industry) => (
              <Link
                key={industry.id}
                href={`/industries#${industry.slug}`}
                className="group bg-white hover:border-[#D31118] border border-slate-200 rounded-xl p-4 flex items-center gap-3 shadow-2xs hover:shadow-sm transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-[#F8FAFC] group-hover:bg-red-50 border border-slate-200 group-hover:border-red-200 flex items-center justify-center text-[#0F172A] group-hover:text-[#D31118] shrink-0 transition-colors">
                  <IconMapper name={industry.iconName} className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-[#0F172A] group-hover:text-[#D31118] transition-colors">
                  {industry.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Engineering CTA Banner */}
      <section className="bg-[#1E293B] text-white py-12 border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-red-400">
              <ShieldCheck className="w-4 h-4" />
              Ready for Technical Evaluation or Plant Shutdown Support?
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Request Datasheets, Panel BOM Pricing, or Calibration Support
            </h2>
            <p className="text-sm text-slate-300">
              Connect with our Kolkata engineering desk for fast commercial proposals across all 26 product lines and turnkey C&amp;I scopes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="px-6 py-3 rounded-md bg-[#D31118] hover:bg-[#A80D13] text-white font-semibold text-sm transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <Wrench className="w-4 h-4" />
              Request a Quote
            </button>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-md border border-slate-500 hover:border-white text-white font-semibold text-sm transition-colors inline-flex items-center gap-2"
            >
              <Cpu className="w-4 h-4" />
              Contact Kolkata Office
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
