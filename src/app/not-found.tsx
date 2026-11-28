import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16 bg-[#F8FAFC]">
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl p-8 text-center shadow-2xs space-y-4">
        <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#D31118]">
          Error 404
        </p>
        <h1 className="text-2xl font-extrabold text-[#0F172A]">Page Not Found</h1>
        <p className="text-sm text-slate-600">
          The requested page or technical datasheet could not be found. Browse our product catalog or return to the homepage.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#D31118] hover:bg-[#A80D13] text-white text-xs font-semibold"
          >
            Product Catalog
          </Link>
        </div>
      </div>
    </div>
  );
}
