import type { Metadata } from "next";
import "./globals.css";
import { QuoteProvider } from "@/components/QuoteContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: {
    default: `${COMPANY_INFO.shortName} | Process Instrumentation, Control Panels & Turnkey Automation`,
    template: `%s | ${COMPANY_INFO.shortName}`,
  },
  description:
    "ISO 9001:2015 Certified Electrical, Instrumentation, and Turnkey Automation contractor and manufacturer in Kolkata since 1995. Pressure/Temperature/Level Gauges, Thermocouples, Control Panels, HART Transmitters & C&I Commissioning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] antialiased">
        <QuoteProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </QuoteProvider>
      </body>
    </html>
  );
}
