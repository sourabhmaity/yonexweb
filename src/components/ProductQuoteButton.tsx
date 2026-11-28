"use client";

import React from "react";
import { FileText } from "lucide-react";
import { useQuoteModal } from "./QuoteContext";

export function ProductQuoteButton({
  productName,
  label = "Request Technical Datasheet / Quote",
  variant = "primary",
}: {
  productName: string;
  label?: string;
  variant?: "primary" | "outline";
}) {
  const { openQuoteModal } = useQuoteModal();

  if (variant === "outline") {
    return (
      <button
        type="button"
        onClick={() => openQuoteModal(productName)}
        className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md border border-[#D31118] text-[#D31118] hover:bg-[#D31118] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
      >
        <FileText className="w-3.5 h-3.5" />
        {label}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => openQuoteModal(productName)}
      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#D31118] hover:bg-[#A80D13] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
    >
      <FileText className="w-4 h-4" />
      {label}
    </button>
  );
}
