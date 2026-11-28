import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Factory,
  Layers,
  Package,
  ShieldCheck,
} from "lucide-react";
import {
  getProductBySlug,
  MANUFACTURING_PRODUCTS,
  PRODUCTS,
  TRADING_PRODUCTS,
} from "@/data/products";
import { ProductQuoteButton } from "@/components/ProductQuoteButton";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: `${product.name} — Technical Specifications`,
    description: `${product.shortDescription} (${product.keyHighlight})`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const siblingProducts =
    product.category === "manufacturing" ? MANUFACTURING_PRODUCTS : TRADING_PRODUCTS;

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* Top Dark Industrial Header */}
      <section className="bg-[#0F172A] text-white py-10 border-b-4 border-[#D31118]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {/* Breadcrumb */}
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-slate-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/products" className="hover:text-white">
              Products
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link
              href={`/products?category=${product.category}`}
              className="hover:text-white capitalize"
            >
              {product.category === "manufacturing" ? "Manufacturing Items" : "Trading Items"}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white font-semibold">{product.name}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#D31118] text-white text-xs font-bold uppercase tracking-wider">
                  {product.category === "manufacturing" ? (
                    <Factory className="w-3.5 h-3.5" />
                  ) : (
                    <Package className="w-3.5 h-3.5" />
                  )}
                  {product.category === "manufacturing"
                    ? "In-House Manufacturing"
                    : "Authorized Trading"}
                </span>
                <span className="text-xs font-mono text-slate-300 bg-[#1E293B] px-2.5 py-0.5 rounded border border-slate-700">
                  {product.badgeText}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold">{product.name}</h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="shrink-0">
              <ProductQuoteButton productName={product.name} />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left 8 Columns: Specs, Variants, Applications */}
          <div className="lg:col-span-8 space-y-8">
            {/* Key Technical Highlight Box */}
            <div className="bg-white border-l-4 border-[#D31118] border-y border-r border-slate-200 rounded-r-xl p-5 shadow-2xs">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Summary Rating &amp; Capabilities
              </p>
              <p className="text-base sm:text-lg font-mono font-bold text-[#0F172A] mt-1 tabular-specs">
                {product.keyHighlight}
              </p>
            </div>

            {/* Technical Specification Table */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
              <div className="bg-[#1E293B] text-white px-6 py-4 flex items-center justify-between">
                <h2 className="text-base sm:text-lg font-bold">
                  Technical Specification Table
                </h2>
                <span className="text-xs font-mono text-slate-300">
                  ISO 9001:2015 Controlled
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-600">
                      <th className="py-3 px-6 w-1/3">Parameter</th>
                      <th className="py-3 px-6">Specification / Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {product.specifications.map((row, idx) => (
                      <tr
                        key={row.parameter}
                        className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}
                      >
                        <td className="py-3.5 px-6 font-semibold text-[#0F172A] align-top">
                          {row.parameter}
                        </td>
                        <td className="py-3.5 px-6 text-slate-700 font-mono text-xs sm:text-sm tabular-specs">
                          {row.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Sub-Variants / Model Configurations */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#D31118]" />
                  <h2 className="text-lg font-bold text-[#0F172A]">
                    Available Sub-Variants &amp; Model Configurations ({product.variants.length})
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.variants.map((variant) => (
                  <div
                    key={variant.name}
                    className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-4 space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#0F172A]">
                        {variant.name}
                      </h3>
                      {variant.modelCode && (
                        <span className="shrink-0 text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-[#0F172A] text-white">
                          {variant.modelCode}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {variant.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Applications & Standards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
                <h3 className="text-base font-bold text-[#0F172A]">
                  Typical Process Applications
                </h3>
                <ul className="space-y-2">
                  {product.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#D31118] shrink-0 mt-0.5" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
                <h3 className="text-base font-bold text-[#0F172A]">
                  Standards &amp; Quality Compliance
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.standards.map((std) => (
                    <span
                      key={std}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F8FAFC] border border-slate-200 text-xs font-semibold text-[#0F172A]"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-[#D31118]" />
                      {std}
                    </span>
                  ))}
                </div>
                <div className="pt-3">
                  <ProductQuoteButton
                    productName={product.name}
                    label="Request Datasheet / Custom Quote"
                    variant="outline"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Sibling Division Navigation */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5 space-y-4 sticky top-28">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A]">
                  {product.category === "manufacturing"
                    ? "Manufacturing Items (10)"
                    : "Trading Items (16)"}
                </h3>
                <Link
                  href="/products"
                  className="text-xs font-semibold text-[#D31118] hover:underline inline-flex items-center gap-1"
                >
                  <ArrowLeft className="w-3 h-3" />
                  All 26
                </Link>
              </div>

              <ul className="space-y-1 max-h-[55vh] overflow-y-auto pr-1">
                {siblingProducts.map((item) => {
                  const isCurrent = item.slug === product.slug;
                  return (
                    <li key={item.id}>
                      <Link
                        href={`/products/${item.slug}`}
                        className={`block px-3 py-2 rounded-md text-xs sm:text-sm transition-colors ${
                          isCurrent
                            ? "bg-[#D31118] text-white font-semibold"
                            : "text-slate-700 hover:bg-slate-100 hover:text-[#D31118]"
                        }`}
                      >
                        {item.order}. {item.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-3 border-t border-slate-100 space-y-2">
                <p className="text-xs text-slate-500">
                  Need sizing assistance or custom connection threads?
                </p>
                <ProductQuoteButton
                  productName={product.name}
                  label="Request Quote for This Product"
                />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
