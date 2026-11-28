"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Product Supply / Technical Quotation");
  const [message, setMessage] = useState("");
  const [sentRef, setSentRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = Math.floor(1000 + Math.random() * 9000);
    setSentRef(`YES-INQ-${new Date().getFullYear()}-${code}`);
  };

  if (sentRef) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center space-y-4">
        <div className="mx-auto w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <p className="text-xs font-mono uppercase tracking-wider text-slate-500">
          Inquiry Reference: {sentRef}
        </p>
        <h3 className="text-xl font-bold text-[#0F172A]">
          Thank You for Contacting Yonex Engineering
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Your message regarding <strong className="text-[#0F172A]">{subject}</strong> has been logged for{" "}
          <strong className="text-[#0F172A]">{company || name}</strong>. Our Kolkata sales &amp; engineering desk will follow up promptly.
        </p>
        <button
          type="button"
          onClick={() => {
            setName("");
            setCompany("");
            setPhone("");
            setEmail("");
            setMessage("");
            setSentRef(null);
          }}
          className="px-5 py-2 rounded-md bg-[#D31118] text-white text-sm font-semibold cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-5"
    >
      <div>
        <h2 className="text-xl font-bold text-[#0F172A]">Send an Engineering / Sales Inquiry</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Submit your BOQ, calibration request, or turnkey project requirement.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1">
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#D31118] focus:outline-none focus:ring-1 focus:ring-[#D31118]"
          />
        </div>
        <div>
          <label htmlFor="contact-company" className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1">
            Company / Plant Name *
          </label>
          <input
            id="contact-company"
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Organization"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#D31118] focus:outline-none focus:ring-1 focus:ring-[#D31118]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1">
            Phone / Mobile *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#D31118] focus:outline-none focus:ring-1 focus:ring-[#D31118]"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#D31118] focus:outline-none focus:ring-1 focus:ring-[#D31118]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1">
          Inquiry Category
        </label>
        <select
          id="contact-subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A] bg-white focus:border-[#D31118] focus:outline-none focus:ring-1 focus:ring-[#D31118]"
        >
          <option value="Product Supply / Technical Quotation">Product Supply / Technical Quotation</option>
          <option value="Custom Control Panels (MCC / PLC / PDB)">Custom Control Panels (MCC / PLC / PDB)</option>
          <option value="Turnkey C&I / Electrical Project">Turnkey C&amp;I / Electrical Project</option>
          <option value="Erection, Commissioning & Calibration">Erection, Commissioning &amp; Calibration</option>
          <option value="Vendor Empanelment / ISO Credentials">Vendor Empanelment / ISO Credentials</option>
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wide text-slate-700 mb-1">
          Requirement Details *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe required instruments, quantities, operating pressure/temperature ranges, or site location..."
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-[#0F172A] focus:border-[#D31118] focus:outline-none focus:ring-1 focus:ring-[#D31118]"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#D31118] hover:bg-[#A80D13] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4" />
        Submit Inquiry
      </button>
    </form>
  );
}
