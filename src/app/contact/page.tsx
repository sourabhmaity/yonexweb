import React from "react";
import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact Us — Kolkata Registered Office & Sales Desk",
  description:
    "Contact Yonex Engineering Services Private Limited at 4, Abinash Sashmal Lane, Beliaghata, Kolkata – 700010. Call +91 (033) 23730345 or email yonex1991@gmail.com.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <section className="bg-[#0F172A] text-white py-12 border-b-4 border-[#D31118]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-red-400">
            Sales, Engineering &amp; Service Desk
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-3xl">
            Reach our Kolkata office for product datasheets, custom panel fabrication quotes, calibration schedules, and turnkey C&amp;I project discussions.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Form */}
          <div className="lg:col-span-7">
            <ContactFormClient />
          </div>

          {/* Right 5 Columns: Office Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0F172A] text-white rounded-xl p-6 sm:p-7 space-y-5 shadow-md">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-red-400">
                  Registered Office &amp; Works Coordination
                </p>
                <h2 className="text-lg font-bold mt-1">{COMPANY_INFO.legalName}</h2>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D31118] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Address</p>
                    <p className="text-slate-300 mt-0.5 leading-relaxed">
                      {COMPANY_INFO.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#D31118] shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <div>
                      <p className="font-semibold text-white">Phone / Tele Fax</p>
                      <a
                        href={COMPANY_INFO.contact.phoneHref}
                        className="text-slate-300 hover:text-white font-mono"
                      >
                        {COMPANY_INFO.contact.phone}
                      </a>
                    </div>
                    <div>
                      <p className="font-semibold text-white">Direct Mobile Lines</p>
                      <ul className="space-y-1 text-slate-300 text-xs mt-1">
                        {COMPANY_INFO.contact.mobiles.map((m) => (
                          <li key={m.number} className="flex items-center justify-between gap-3">
                            <span className="text-slate-400">{m.label}:</span>
                            <a href={m.href} className="font-mono text-slate-200 hover:text-white">
                              {m.number}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#D31118] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <a
                      href={COMPANY_INFO.contact.emailHref}
                      className="text-red-400 hover:text-red-300 font-medium"
                    >
                      {COMPANY_INFO.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#D31118] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Business Hours</p>
                    <p className="text-slate-300 text-xs mt-0.5">
                      {COMPANY_INFO.contact.businessHours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-1.5 text-xs font-mono text-slate-300">
                <div className="flex items-center gap-1.5 text-white font-sans font-semibold">
                  <ShieldCheck className="w-4 h-4 text-[#D31118]" />
                  {COMPANY_INFO.isoCertification}
                </div>
                <p>CIN: {COMPANY_INFO.cin}</p>
                <p>MSME: {COMPANY_INFO.msme} | GST: {COMPANY_INFO.gst}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
