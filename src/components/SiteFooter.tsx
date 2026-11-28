"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/company";
import { YonexLogo } from "./YonexLogo";
import { useQuoteModal } from "./QuoteContext";

export function SiteFooter() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t-4 border-[#D31118]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Column 1: Brand & Statutory */}
          <div className="lg:col-span-4 space-y-4">
            <YonexLogo variant="dark" />
            <p className="text-sm text-slate-400 leading-relaxed">
              {COMPANY_INFO.legalName} is an established Electrical, Instrumentation, and Turnkey Automation contractor and manufacturer operating from Kolkata since {COMPANY_INFO.establishedYear}.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#1E293B] border border-slate-700 text-xs font-semibold text-white">
              <ShieldCheck className="w-4 h-4 text-[#D31118]" />
              {COMPANY_INFO.isoCertification}
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  Product Catalog
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-white transition-colors">
                  Industries We Cater To
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-white transition-colors">
                  Projects &amp; Clients
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Core Activities
            </h3>
            <ul className="space-y-2 text-sm">
              {SERVICES.map((srv) => (
                <li key={srv.id}>
                  <Link
                    href={`/services#${srv.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => openQuoteModal()}
                className="text-xs font-semibold text-red-400 hover:text-red-300 underline underline-offset-4 cursor-pointer"
              >
                Request Technical Quote →
              </button>
            </div>
          </div>

          {/* Column 4: Registered Office & Phones */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Registered Office
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D31118] shrink-0 mt-1" />
                <span className="text-slate-300 leading-snug">
                  {COMPANY_INFO.address.full}
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D31118] shrink-0 mt-1" />
                <div className="space-y-1">
                  <div>
                    <span className="text-slate-400 text-xs block">Office / Tele Fax:</span>
                    <a href={COMPANY_INFO.contact.phoneHref} className="hover:text-white font-medium">
                      {COMPANY_INFO.contact.phone}
                    </a>
                  </div>
                  <div>
                    <span className="text-slate-400 text-xs block">Mobile:</span>
                    <span className="text-xs text-slate-300 leading-relaxed block">
                      +91 9433032580, 9830260945, 9433024847
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D31118] shrink-0" />
                <a
                  href={COMPANY_INFO.contact.emailHref}
                  className="hover:text-white font-medium"
                >
                  {COMPANY_INFO.contact.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Statutory Badges & Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-slate-300">
            <span>{COMPANY_INFO.isoCertification}</span>
            <span className="text-slate-600">|</span>
            <span>CIN: {COMPANY_INFO.cin}</span>
            <span className="text-slate-600">|</span>
            <span>MSME: {COMPANY_INFO.msme}</span>
          </div>
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
