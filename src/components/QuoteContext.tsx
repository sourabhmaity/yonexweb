"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { CheckCircle2, FileText, Mail, Phone, Send, X } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PRODUCTS } from "@/data/products";

interface QuoteModalState {
  isOpen: boolean;
  preselectedProduct: string;
}

interface QuoteContextValue {
  openQuoteModal: (productName?: string) => void;
  closeQuoteModal: () => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function useQuoteModal(): QuoteContextValue {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error("useQuoteModal must be used inside QuoteProvider");
  }
  return ctx;
}

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [modalState, setModalState] = useState<QuoteModalState>({
    isOpen: false,
    preselectedProduct: "",
  });

  const [companyName, setCompanyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [productName, setProductName] = useState("");
  const [quantitySpecs, setQuantitySpecs] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const openQuoteModal = useCallback((selected?: string) => {
    setProductName(selected ?? "");
    setSubmittedRef(null);
    setModalState({ isOpen: true, preselectedProduct: selected ?? "" });
  }, []);

  const closeQuoteModal = useCallback(() => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && modalState.isOpen) {
        closeQuoteModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalState.isOpen, closeQuoteModal]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`YES-RFQ-${new Date().getFullYear()}-${randomCode}`);
  };

  const resetForm = () => {
    setCompanyName("");
    setContactPerson("");
    setPhone("");
    setEmail("");
    setProductName(modalState.preselectedProduct);
    setQuantitySpecs("");
    setSubmittedRef(null);
  };

  return (
    <QuoteContext.Provider value={{ openQuoteModal, closeQuoteModal }}>
      {children}

      {modalState.isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-xs transition-opacity"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-drawer-title"
          onClick={closeQuoteModal}
        >
          <div
            className="relative w-full max-w-lg bg-white h-full overflow-y-auto shadow-2xl border-l border-slate-200 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-[#0F172A] text-white px-6 py-5 flex items-start justify-between border-b-4 border-[#D31118]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-red-400">
                  Technical Sales &amp; Estimation Desk
                </p>
                <h2 id="quote-drawer-title" className="text-xl font-bold mt-1">
                  Request a Quote / Datasheet
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  {COMPANY_INFO.shortName} • Kolkata
                </p>
              </div>
              <button
                type="button"
                onClick={closeQuoteModal}
                className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                aria-label="Close Quote Drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 flex-1">
              {submittedRef ? (
                <div className="py-8 text-center space-y-5">
                  <div className="mx-auto w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
                      Inquiry Logged • Ref: {submittedRef}
                    </p>
                    <h3 className="text-xl font-bold text-[#0F172A] mt-1">
                      RFQ Request Prepared
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto">
                      Thank you, <span className="font-semibold text-[#0F172A]">{contactPerson}</span> from{" "}
                      <span className="font-semibold text-[#0F172A]">{companyName}</span>. Our engineering team
                      will respond with pricing, lead time, and technical datasheets.
                    </p>
                  </div>

                  <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-4 text-left text-xs space-y-2">
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">Product / Service:</span>
                      <span className="font-semibold text-[#0F172A] text-right">
                        {productName || "General Instrumentation / Turnkey Inquiry"}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">Contact Phone:</span>
                      <span className="font-medium text-[#0F172A]">{phone}</span>
                    </div>
                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">Contact Email:</span>
                      <span className="font-medium text-[#0F172A]">{email}</span>
                    </div>
                  </div>

                  <div className="bg-slate-900 text-slate-200 rounded-lg p-4 text-xs text-left space-y-2">
                    <p className="font-semibold text-white">Need Urgent Plant Support?</p>
                    <div className="flex flex-wrap gap-4 pt-1">
                      <a
                        href={COMPANY_INFO.contact.phoneHref}
                        className="inline-flex items-center gap-1.5 text-red-400 hover:text-red-300"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        {COMPANY_INFO.contact.phone}
                      </a>
                      <a
                        href={COMPANY_INFO.contact.emailHref}
                        className="inline-flex items-center gap-1.5 text-red-400 hover:text-red-300"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        {COMPANY_INFO.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-4 py-2 text-sm font-semibold rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50"
                    >
                      Submit Another Inquiry
                    </button>
                    <button
                      type="button"
                      onClick={closeQuoteModal}
                      className="px-5 py-2 text-sm font-semibold rounded-md bg-[#D31118] text-white hover:bg-[#A80D13]"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="bg-[#F8FAFC] border border-slate-200 rounded-md p-3 flex items-start gap-2.5 text-xs text-slate-600">
                    <FileText className="w-4 h-4 text-[#D31118] shrink-0 mt-0.5" />
                    <span>
                      Share your process range, connection size, or panel BOQ for a prompt commercial offer and technical datasheet.
                    </span>
                  </div>

                  <div>
                    <label htmlFor="rfq-product" className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1">
                      Product / Requirement
                    </label>
                    <input
                      id="rfq-product"
                      type="text"
                      list="yonex-product-list"
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      placeholder="e.g. Pressure Gauges, Control Panels, Turnkey C&I..."
                      className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#D31118] focus:outline-none focus:ring-1 focus:ring-[#D31118]"
                    />
                    <datalist id="yonex-product-list">
                      {PRODUCTS.map((p) => (
                        <option key={p.id} value={p.name} />
                      ))}
                      <option value="Turnkey Field Instrumentation & Automation Project" />
                      <option value="Erection, Commissioning & Calibration Service" />
                    </datalist>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rfq-company" className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1">
                        Company Name *
                      </label>
                      <input
                        id="rfq-company"
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Plant / EPC / Company"
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#D31118] focus:outline-none focus:ring-1 focus:ring-[#D31118]"
                      />
                    </div>
                    <div>
                      <label htmlFor="rfq-person" className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1">
                        Contact Person *
                      </label>
                      <input
                        id="rfq-person"
                        type="text"
                        required
                        value={contactPerson}
                        onChange={(e) => setContactPerson(e.target.value)}
                        placeholder="Full Name"
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#D31118] focus:outline-none focus:ring-1 focus:ring-[#D31118]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rfq-phone" className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1">
                        Phone / Mobile *
                      </label>
                      <input
                        id="rfq-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#D31118] focus:outline-none focus:ring-1 focus:ring-[#D31118]"
                      />
                    </div>
                    <div>
                      <label htmlFor="rfq-email" className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1">
                        Work Email *
                      </label>
                      <input
                        id="rfq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="engineer@company.com"
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#D31118] focus:outline-none focus:ring-1 focus:ring-[#D31118]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rfq-specs" className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1">
                      Quantity &amp; Technical Specifications *
                    </label>
                    <textarea
                      id="rfq-specs"
                      rows={4}
                      required
                      value={quantitySpecs}
                      onChange={(e) => setQuantitySpecs(e.target.value)}
                      placeholder="Specify quantity, process range (e.g. 0–100 Kg/cm²), dial size, wetted material (SS316), connection thread, or enclosure (WP/FLP)..."
                      className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#D31118] focus:outline-none focus:ring-1 focus:ring-[#D31118]"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-3">
                    <span className="text-[11px] text-slate-500">
                      Direct line: {COMPANY_INFO.contact.phone}
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#D31118] hover:bg-[#A80D13] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      Submit Quote Request
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </QuoteContext.Provider>
  );
}
