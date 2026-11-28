import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";

export const metadata: Metadata = {
  title: "Product Catalog — Manufactured & Trading Instrumentation",
  description:
    "Browse 26 industrial product lines across in-house manufacturing (gauges, thermometers, level switches, thermocouples, flow sensors, control panels, fittings) and authorized trading (HART transmitters, radar level, valves, PLCs, drives).",
};

export default function ProductsPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* Page Header */}
      <section className="bg-[#0F172A] text-white py-12 border-b-4 border-[#D31118]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-red-400">
            26 Product Lines • Manufacturing &amp; Authorized Trading
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
            Industrial Product Catalog
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-3xl">
            Filter between Yonex&apos;s 10 in-house manufactured instrumentation &amp; panel lines and 16 authorized trading &amp; automation lines. Click any product for full technical specification tables and model codes.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Suspense
          fallback={
            <div className="bg-white border border-slate-200 rounded-xl p-8 text-sm text-slate-500">
              Loading product catalog...
            </div>
          }
        >
          <ProductCatalogClient />
        </Suspense>
      </section>
    </div>
  );
}
