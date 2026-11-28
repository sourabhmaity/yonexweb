"use client";

import React, { useState } from "react";

interface YonexLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function YonexLogo({ variant = "light", className = "" }: YonexLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <div className={`inline-flex items-center gap-3 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.jpg"
          alt="Yonex Engineering Services Private Limited Logo"
          className="h-11 w-auto object-contain"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  const primaryTextColor = variant === "dark" ? "text-white" : "text-[#0F172A]";
  const subTextColor = variant === "dark" ? "text-slate-300" : "text-slate-600";

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="54"
        height="36"
        viewBox="0 0 108 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Yonex Engineering Red Oval Emblem"
        className="shrink-0"
      >
        <ellipse cx="54" cy="36" rx="51" ry="33" fill="#D31118" />
        <ellipse
          cx="54"
          cy="36"
          rx="45"
          ry="27"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeOpacity="0.92"
        />
        <text
          x="54"
          y="42"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="20"
          fontWeight="800"
          letterSpacing="1.8"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          YONEX
        </text>
      </svg>
      <div className="flex flex-col leading-none">
        <span className={`text-sm sm:text-base font-extrabold tracking-tight ${primaryTextColor}`}>
          YONEX ENGINEERING
        </span>
        <span className={`text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase mt-0.5 ${subTextColor}`}>
          Services Pvt. Ltd.
        </span>
      </div>
    </div>
  );
}
