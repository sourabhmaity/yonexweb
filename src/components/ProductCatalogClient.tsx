"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Factory, Package, Search, X } from "lucide-react";
import { ProductCategory, PRODUCTS } from "@/data/products";
import { useQuoteModal } from "./QuoteContext";

type FilterTab = "all" | ProductCategory;

export function ProductCatalogClient() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("category");
  const initialTab: FilterTab =
    initialParam === "manufacturing" || initialParam === "trading"
      ? initialParam
      : "all";

  const [activeTab, setActiveTab] = useState<FilterTab>(initialTab);
  const [query, setQuery] = useState("");
  const { openQuoteModal } = useQuoteModal();

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      if (activeTab !== "all" && item.category !== activeTab) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.name,
        item.shortName,
        item.keyHighlight,
        item.shortDescription,
        item.badgeText,
        ...item.variants.map((v) => `${v.name} ${v.modelCode ?? ""} ${v.details}`),
        ...item.specifications.map((s) => `${s.parameter} ${s.value}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeTab, query]);

  const mfgCount = PRODUCTS.filter((p) => p.category === "manufacturing").length;
  const trdCount = PRODUCTS.filter((p) => p.category === "trading").length;

  return (
    <div className="space-y-8">
      {/* Filter Controls Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "all"
                ? "bg-[#D31118] text-white"
                : "bg-[#F8FAFC] text-slate-700 hover:bg-slate-200"
            }`}
          >
            All Products ({PRODUCTS.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("manufacturing")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "manufacturing"
                ? "bg-[#D31118] text-white"
                : "bg-[#F8FAFC] text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Factory className="w-4 h-4" />
            Manufacturing ({mfgCount})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("trading")}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === "trading"
                ? "bg-[#D31118] text-white"
                : "bg-[#F8FAFC] text-slate-700 hover:bg-slate-200"
            }`}
          >
            <Package className="w-4 h-4" />
            Trading ({trdCount})
          </button>
        </div>

        {/* Live Search Bar */}
        <div className="relative w-full lg:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search gauges, models (0001LG, 0002HF), panels, PLC..."
            aria-label="Search products and specifications"
            className="w-full pl-10 pr-9 py-2 rounded-md border border-slate-300 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#D31118] focus:outline-none focus:ring-1 focus:ring-[#D31118]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-600">
        <span>
          Showing <strong className="text-[#0F172A]">{filteredProducts.length}</strong> of{" "}
          {PRODUCTS.length} product lines
          {query ? ` matching "${query}"` : ""}
        </span>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-bold text-[#0F172A]">
            No product lines matched &ldquo;{query}&rdquo;
          </p>
          <p className="text-sm text-slate-600">
            Try searching by instrument type, model code (e.g., 0001LG, 0002HF, HART, ACB), or clear filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveTab("all");
            }}
            className="px-4 py-2 rounded-md bg-[#D31118] text-white text-xs font-semibold cursor-pointer"
          >
            Reset Catalog Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="bg-white rounded-xl border border-slate-200 hover:border-[#D31118]/60 hover:shadow-md transition-all flex flex-col justify-between p-6"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded ${
                      product.category === "manufacturing"
                        ? "bg-red-50 text-[#D31118] border border-red-200"
                        : "bg-slate-100 text-[#1E293B] border border-slate-200"
                    }`}
                  >
                    {product.category === "manufacturing" ? (
                      <Factory className="w-3 h-3" />
                    ) : (
                      <Package className="w-3 h-3" />
                    )}
                    {product.category === "manufacturing" ? "Manufacturing" : "Trading"}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    #{product.category === "manufacturing" ? "MFG" : "TRD"}-
                    {String(product.order).padStart(2, "0")}
                  </span>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[#0F172A]">
                    <Link
                      href={`/products/${product.slug}`}
                      className="hover:text-[#D31118] transition-colors"
                    >
                      {product.name}
                    </Link>
                  </h2>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">
                    {product.badgeText}
                  </p>
                </div>

                <div className="bg-[#F8FAFC] border border-slate-200 rounded-md px-3 py-2 text-xs font-mono text-[#0F172A] tabular-specs">
                  {product.keyHighlight}
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {product.shortDescription}
                </p>

                <div className="text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">
                    {product.variants.length} Variants / Configurations
                  </span>{" "}
                  • {product.specifications.length} Spec Parameters
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F172A] hover:text-[#D31118] transition-colors"
                >
                  View Spec Table
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openQuoteModal(product.name)}
                  className="px-3 py-1.5 rounded bg-[#D31118] hover:bg-[#A80D13] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Request Quote
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
