import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Award, CheckCircle2, Compass, Factory, ShieldCheck, Wrench } from "lucide-react";
import { CERTIFICATIONS, COMPANY_INFO } from "@/data/company";
import { ProductQuoteButton } from "@/components/ProductQuoteButton";

export const metadata: Metadata = {
  title: "About Us — Company Profile, Expertise & Certifications",
  description:
    "Established in 1995 in Kolkata, Yonex Engineering Services Private Limited is an ISO 9001:2015 certified Electrical, Instrumentation, and Turnkey Automation manufacturer and contractor.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* Header */}
      <section className="bg-[#0F172A] text-white py-12 border-b-4 border-[#D31118]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-red-400">
            Operating Since {COMPANY_INFO.establishedYear} • Kolkata, India
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-2">
            About {COMPANY_INFO.shortName}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-3xl">
            Three decades of process instrumentation manufacturing, OEM automation trading, and turnkey electrical &amp; C&amp;I execution.
          </p>

          <div className="flex flex-wrap gap-2 mt-6">
            <a
              href="#profile"
              className="px-3.5 py-1.5 rounded-md bg-[#1E293B] hover:bg-[#D31118] border border-slate-700 text-xs font-semibold transition-colors"
            >
              Company Profile
            </a>
            <a
              href="#expertise"
              className="px-3.5 py-1.5 rounded-md bg-[#1E293B] hover:bg-[#D31118] border border-slate-700 text-xs font-semibold transition-colors"
            >
              Our Expertise
            </a>
            <a
              href="#certifications"
              className="px-3.5 py-1.5 rounded-md bg-[#1E293B] hover:bg-[#D31118] border border-slate-700 text-xs font-semibold transition-colors"
            >
              Certifications &amp; Credentials
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Section 1: Company Profile */}
        <section id="profile" className="scroll-mt-32 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D31118]">
            <Award className="w-4 h-4" />
            Company Profile
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl font-extrabold text-[#0F172A]">
                {COMPANY_INFO.legalName}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Incorporated in 1995 and headquartered in Beliaghata, Kolkata,{" "}
                <strong className="text-[#0F172A]">{COMPANY_INFO.legalName}</strong>{" "}
                serves as a trusted engineering partner to heavy process industries across India.
              </p>
              <p className="text-slate-600 leading-relaxed">
                We unite two complementary strengths under one roof: precision in-house manufacturing of pressure, temperature, level, flow sensors, industrial hardware fittings, and custom control panels—paired with authorized trading of smart HART/Fieldbus transmitters, valves, PLCs, and VFDs.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Supported by dedicated C&amp;I and electrical engineering teams, we guide clients from initial hardware analysis and sizing all the way through field erection, loop checking, calibration, and long-term plant maintenance.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0F172A] border-b border-slate-200 pb-2">
                Corporate Fact Sheet
              </h3>
              <dl className="space-y-2.5 text-xs sm:text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">Year Established</dt>
                  <dd className="font-bold text-[#0F172A]">{COMPANY_INFO.establishedYear}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">Quality System</dt>
                  <dd className="font-bold text-[#0F172A]">{COMPANY_INFO.isoCertification}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">CIN</dt>
                  <dd className="font-mono font-semibold text-[#0F172A]">{COMPANY_INFO.cin}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">MSME Reg.</dt>
                  <dd className="font-mono font-semibold text-[#0F172A]">{COMPANY_INFO.msme}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">GSTIN</dt>
                  <dd className="font-mono font-semibold text-[#0F172A]">{COMPANY_INFO.gst}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-500">PAN</dt>
                  <dd className="font-mono font-semibold text-[#0F172A]">{COMPANY_INFO.pan}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Section 2: Our Expertise */}
        <section id="expertise" className="scroll-mt-32 space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#D31118]">
              Engineering Strength
            </p>
            <h2 className="text-2xl font-extrabold text-[#0F172A] mt-1">
              Our Core Expertise
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-red-50 text-[#D31118] flex items-center justify-center">
                <Factory className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F172A]">
                Custom Instrument &amp; Panel Manufacturing
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Fabrication and calibration of Bourdon/diaphragm gauges, -18°C to 650°C thermometers, magnetic level gauges (Model-0001LG), molten metal thermocouples (up to +2300°C), primary flow elements, and up to 1000A ACB PDB &amp; PLC panels.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-red-50 text-[#D31118] flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F172A]">
                Design &amp; Hardware Selection
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Process datasheet analysis, orifice &amp; control valve sizing, wetted-material selection for corrosive chemicals/slurries, and detailed GA/SLD wiring schematics tailored for zero-bottleneck plant operation.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-red-50 text-[#D31118] flex items-center justify-center">
                <Wrench className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0F172A]">
                Field Erection, Commissioning &amp; Calibration
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Dedicated site teams for impulse piping, armored cabling, glanding, marshalling termination, loop checking, cold/hot plant commissioning, and periodic shutdown calibration.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Certifications */}
        <section id="certifications" className="scroll-mt-32 space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#D31118]">
              Quality &amp; Statutory Compliance
            </p>
            <h2 className="text-2xl font-extrabold text-[#0F172A] mt-1">
              Certifications &amp; Statutory Registrations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="bg-white rounded-xl border border-slate-200 p-6 space-y-3 shadow-2xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D31118]">
                    <ShieldCheck className="w-4 h-4" />
                    {cert.highlight}
                  </span>
                  <span className="text-xs font-mono bg-[#0F172A] text-white px-2.5 py-0.5 rounded">
                    {cert.code}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A]">{cert.name}</h3>
                <p className="text-xs font-semibold text-slate-500">{cert.issuerOrScope}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{cert.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#0F172A] text-white rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                Ready for Vendor Registration &amp; Technical Audits
              </div>
              <p className="text-sm text-slate-300">
                Need copies of our ISO 9001:2015 certificate, MSME Udyam, or GST registration for procurement onboarding?
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <ProductQuoteButton
                productName="Company Credential & ISO Certificate Request"
                label="Request Credentials"
              />
              <Link
                href="/contact"
                className="px-5 py-3 rounded-md border border-slate-600 hover:border-white text-sm font-semibold transition-colors"
              >
                Contact Office
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
