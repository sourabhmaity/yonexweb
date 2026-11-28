"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Gauge, ShieldCheck, Wrench } from "lucide-react";
import { HERO_SLIDES } from "@/data/company";
import { useQuoteModal } from "./QuoteContext";

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { openQuoteModal } = useQuoteModal();

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const SlideIcon =
    activeIndex === 0 ? Gauge : activeIndex === 1 ? Wrench : ShieldCheck;

  return (
    <section
      className="relative bg-[#0F172A] text-white overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Industrial Gradient & Blueprint Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0B1120]" />
      <div className="absolute inset-0 industrial-grid-bg opacity-60" />
      <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[#D31118]/15 blur-3xl pointer-events-none" />
      <div className="absolute -left-20 bottom-0 w-72 h-72 rounded-full bg-red-600/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E293B] border border-slate-700 text-xs font-semibold text-slate-200">
              <span className="w-2 h-2 rounded-full bg-[#D31118]" />
              {current.badge}
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
              {current.headline}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              {current.subheadline}
            </p>

            {/* Technical Highlight Strip */}
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-slate-900/80 border border-slate-700/80 text-xs sm:text-sm font-mono text-slate-200">
              <SlideIcon className="w-4 h-4 text-[#D31118] shrink-0" />
              <span>{current.highlightMetric}</span>
            </div>

            {/* Dual CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#D31118] hover:bg-[#A80D13] text-white font-semibold text-sm sm:text-base shadow-lg shadow-red-950/30 transition-colors"
              >
                Explore Product Catalog
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => openQuoteModal()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border-2 border-white/80 hover:border-white hover:bg-white/10 text-white font-semibold text-sm sm:text-base transition-colors cursor-pointer"
              >
                Request a Quote
              </button>
            </div>
          </div>

          {/* Right Industrial Telemetry / Slide Panel */}
          <div className="lg:col-span-4">
            <div className="bg-[#1E293B]/90 border border-slate-700 rounded-xl p-6 shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Division Spotlight • 0{activeIndex + 1}/0{HERO_SLIDES.length}
                </span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#D31118]/20 text-red-300 border border-[#D31118]/40">
                  ISO 9001:2015
                </span>
              </div>

              <div>
                <p className="text-sm font-bold text-white">{current.imageOverlayLabel}</p>
                <p className="text-xs text-slate-400 mt-1">
                  Engineered for Aluminum, Steel, Power, Chemical, Cement, Pharma &amp; Process Plants.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3">
                  <div className="text-lg font-extrabold text-white tabular-specs">10</div>
                  <div className="text-slate-400 mt-0.5">Manufactured Lines</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3">
                  <div className="text-lg font-extrabold text-white tabular-specs">16</div>
                  <div className="text-slate-400 mt-0.5">Trading Lines</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3">
                  <div className="text-lg font-extrabold text-white tabular-specs">500 Kg/cm²</div>
                  <div className="text-slate-400 mt-0.5">Max Gauge Range</div>
                </div>
                <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3">
                  <div className="text-lg font-extrabold text-white tabular-specs">1000A ACB</div>
                  <div className="text-slate-400 mt-0.5">PDB Control Panels</div>
                </div>
              </div>

              {/* Slide Navigation Controls */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-700">
                <div className="flex items-center gap-2">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === activeIndex ? "w-8 bg-[#D31118]" : "w-2.5 bg-slate-600 hover:bg-slate-500"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous slide"
                    className="p-1.5 rounded border border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next slide"
                    className="p-1.5 rounded border border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
