"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Factory,
  Mail,
  Menu,
  Package,
  Phone,
  ShieldCheck,
  X,
  ArrowRight,
} from "lucide-react";
import { COMPANY_INFO, SERVICES } from "@/data/company";
import { MANUFACTURING_PRODUCTS, TRADING_PRODUCTS } from "@/data/products";
import { YonexLogo } from "./YonexLogo";
import { useQuoteModal } from "./QuoteContext";

type OpenMenu = "products" | "services" | "projects" | "about" | null;

export function SiteHeader() {
  const pathname = usePathname();
  const { openQuoteModal } = useQuoteModal();
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm">
      {/* Top Utility Bar */}
      <div className="bg-[#0F172A] text-slate-200 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D31118]" />
              {COMPANY_INFO.isoCertification} | Since {COMPANY_INFO.establishedYear}
            </span>
            <span className="hidden md:inline text-slate-500">|</span>
            <a
              href={COMPANY_INFO.contact.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              {COMPANY_INFO.contact.phone}
            </a>
            <a
              href={COMPANY_INFO.contact.emailHref}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              {COMPANY_INFO.contact.email}
            </a>
          </div>

          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="inline-flex items-center gap-1.5 bg-[#D31118] hover:bg-[#A80D13] text-white font-semibold px-3 py-1 rounded text-xs transition-colors cursor-pointer"
          >
            Request a Quote
          </button>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <div
        className="bg-white/95 backdrop-blur-md border-b border-slate-200 relative"
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" onClick={closeAll} className="shrink-0">
            <YonexLogo variant="light" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-700">
            <Link
              href="/"
              onClick={closeAll}
              className={`px-3 py-2 rounded-md transition-colors ${
                isActive("/")
                  ? "text-[#D31118] font-semibold bg-red-50/60"
                  : "hover:text-[#D31118] hover:bg-slate-50"
              }`}
            >
              Home
            </Link>

            {/* Products Mega-Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("products")}
            >
              <Link
                href="/products"
                onClick={closeAll}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-md transition-colors ${
                  isActive("/products") || openMenu === "products"
                    ? "text-[#D31118] font-semibold bg-red-50/60"
                    : "hover:text-[#D31118] hover:bg-slate-50"
                }`}
              >
                Products
                <ChevronDown className="w-4 h-4" />
              </Link>
            </div>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("services")}
            >
              <Link
                href="/services"
                onClick={closeAll}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-md transition-colors ${
                  isActive("/services") || openMenu === "services"
                    ? "text-[#D31118] font-semibold bg-red-50/60"
                    : "hover:text-[#D31118] hover:bg-slate-50"
                }`}
              >
                Services/Activities
                <ChevronDown className="w-4 h-4" />
              </Link>

              {openMenu === "services" && (
                <div className="absolute left-0 top-full pt-2 w-72 z-50">
                  <div className="bg-white rounded-lg shadow-xl border border-slate-200 p-2">
                    {SERVICES.map((srv) => (
                      <Link
                        key={srv.id}
                        href={`/services#${srv.slug}`}
                        onClick={closeAll}
                        className="block px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-slate-50 hover:text-[#D31118] transition-colors"
                      >
                        {srv.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/industries"
              onClick={closeAll}
              onMouseEnter={() => setOpenMenu(null)}
              className={`px-3 py-2 rounded-md transition-colors ${
                isActive("/industries")
                  ? "text-[#D31118] font-semibold bg-red-50/60"
                  : "hover:text-[#D31118] hover:bg-slate-50"
              }`}
            >
              Industries We Cater To
            </Link>

            {/* Projects & Clients Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("projects")}
            >
              <Link
                href="/projects"
                onClick={closeAll}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-md transition-colors ${
                  isActive("/projects") || openMenu === "projects"
                    ? "text-[#D31118] font-semibold bg-red-50/60"
                    : "hover:text-[#D31118] hover:bg-slate-50"
                }`}
              >
                Projects &amp; Clients
                <ChevronDown className="w-4 h-4" />
              </Link>

              {openMenu === "projects" && (
                <div className="absolute left-0 top-full pt-2 w-56 z-50">
                  <div className="bg-white rounded-lg shadow-xl border border-slate-200 p-2">
                    <Link
                      href="/projects?tab=references"
                      onClick={closeAll}
                      className="block px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-slate-50 hover:text-[#D31118]"
                    >
                      Project References
                    </Link>
                    <Link
                      href="/projects?tab=ongoing"
                      onClick={closeAll}
                      className="block px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-slate-50 hover:text-[#D31118]"
                    >
                      Ongoing Projects
                    </Link>
                    <Link
                      href="/projects?tab=clients"
                      onClick={closeAll}
                      className="block px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-slate-50 hover:text-[#D31118]"
                    >
                      Client List
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* About Us Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("about")}
            >
              <Link
                href="/about"
                onClick={closeAll}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-md transition-colors ${
                  isActive("/about") || openMenu === "about"
                    ? "text-[#D31118] font-semibold bg-red-50/60"
                    : "hover:text-[#D31118] hover:bg-slate-50"
                }`}
              >
                About Us
                <ChevronDown className="w-4 h-4" />
              </Link>

              {openMenu === "about" && (
                <div className="absolute right-0 top-full pt-2 w-52 z-50">
                  <div className="bg-white rounded-lg shadow-xl border border-slate-200 p-2">
                    <Link
                      href="/about#profile"
                      onClick={closeAll}
                      className="block px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-slate-50 hover:text-[#D31118]"
                    >
                      Company Profile
                    </Link>
                    <Link
                      href="/about#expertise"
                      onClick={closeAll}
                      className="block px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-slate-50 hover:text-[#D31118]"
                    >
                      Our Expertise
                    </Link>
                    <Link
                      href="/about#certifications"
                      onClick={closeAll}
                      className="block px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-slate-50 hover:text-[#D31118]"
                    >
                      Certifications
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/contact"
              onClick={closeAll}
              onMouseEnter={() => setOpenMenu(null)}
              className={`px-3 py-2 rounded-md transition-colors ${
                isActive("/contact")
                  ? "text-[#D31118] font-semibold bg-red-50/60"
                  : "hover:text-[#D31118] hover:bg-slate-50"
              }`}
            >
              Contact Us
            </Link>
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-md text-slate-700 hover:bg-slate-100"
            aria-label="Toggle Navigation Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Full-Width 2-Column Products Mega-Menu */}
        {openMenu === "products" && (
          <div className="hidden lg:block absolute left-0 right-0 top-full bg-white border-b border-slate-200 shadow-2xl z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="grid grid-cols-12 gap-8">
                {/* Column 1: Manufacturing Items (10) */}
                <div className="col-span-5 pr-6 border-r border-slate-200">
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <Factory className="w-4 h-4 text-[#D31118]" />
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                        Manufacturing Items (10)
                      </h3>
                    </div>
                    <Link
                      href="/products?category=manufacturing"
                      onClick={closeAll}
                      className="text-xs font-semibold text-[#D31118] hover:underline"
                    >
                      Filter All
                    </Link>
                  </div>
                  <ul className="grid grid-cols-1 gap-1">
                    {MANUFACTURING_PRODUCTS.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeAll}
                          className="group flex items-center justify-between px-2.5 py-1.5 rounded text-xs sm:text-sm text-slate-700 hover:bg-red-50/70 hover:text-[#D31118] transition-colors"
                        >
                          <span className="font-medium">
                            {item.order}. {item.name}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2: Trading Items (16) */}
                <div className="col-span-7">
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-[#D31118]" />
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                        Trading Items (16)
                      </h3>
                    </div>
                    <Link
                      href="/products?category=trading"
                      onClick={closeAll}
                      className="text-xs font-semibold text-[#D31118] hover:underline"
                    >
                      Filter All
                    </Link>
                  </div>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
                    {TRADING_PRODUCTS.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeAll}
                          className="group flex items-center justify-between px-2.5 py-1.5 rounded text-xs sm:text-sm text-slate-700 hover:bg-slate-100 hover:text-[#D31118] transition-colors"
                        >
                          <span className="truncate font-medium">
                            {item.order}. {item.name}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Mega-Menu Bottom Bar */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <span>
                  Custom ranges, SS316 wetted parts &amp; hazardous-area (Ex-d) assemblies available on order.
                </span>
                <div className="flex items-center gap-3">
                  <Link
                    href="/products"
                    onClick={closeAll}
                    className="font-semibold text-[#0F172A] hover:text-[#D31118]"
                  >
                    Browse Full 26-Line Catalog →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 max-h-[80vh] overflow-y-auto px-4 py-4 space-y-2">
            <Link
              href="/"
              onClick={closeAll}
              className="block px-3 py-2 rounded-md text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Home
            </Link>

            {/* Mobile Products */}
            <div className="border border-slate-200 rounded-md">
              <button
                type="button"
                onClick={() =>
                  setMobileSection(mobileSection === "products" ? null : "products")
                }
                className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-slate-800"
              >
                <span>Products (26 Lines)</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileSection === "products" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSection === "products" && (
                <div className="px-3 pb-3 space-y-3 border-t border-slate-100 pt-2">
                  <Link
                    href="/products"
                    onClick={closeAll}
                    className="block text-xs font-bold text-[#D31118]"
                  >
                    View All Products Catalog →
                  </Link>
                  <div>
                    <p className="text-[11px] font-bold uppercase text-slate-500 mb-1">
                      Manufacturing Items
                    </p>
                    <div className="grid grid-cols-1 gap-1">
                      {MANUFACTURING_PRODUCTS.map((p) => (
                        <Link
                          key={p.id}
                          href={`/products/${p.slug}`}
                          onClick={closeAll}
                          className="text-xs py-1 text-slate-700 hover:text-[#D31118]"
                        >
                          {p.order}. {p.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase text-slate-500 mb-1">
                      Trading Items
                    </p>
                    <div className="grid grid-cols-1 gap-1">
                      {TRADING_PRODUCTS.map((p) => (
                        <Link
                          key={p.id}
                          href={`/products/${p.slug}`}
                          onClick={closeAll}
                          className="text-xs py-1 text-slate-700 hover:text-[#D31118]"
                        >
                          {p.order}. {p.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Services */}
            <div className="border border-slate-200 rounded-md">
              <button
                type="button"
                onClick={() =>
                  setMobileSection(mobileSection === "services" ? null : "services")
                }
                className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-slate-800"
              >
                <span>Services / Activities</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileSection === "services" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileSection === "services" && (
                <div className="px-3 pb-3 space-y-1 border-t border-slate-100 pt-2">
                  {SERVICES.map((s) => (
                    <Link
                      key={s.id}
                      href={`/services#${s.slug}`}
                      onClick={closeAll}
                      className="block text-xs py-1 text-slate-700 hover:text-[#D31118]"
                    >
                      {s.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/industries"
              onClick={closeAll}
              className="block px-3 py-2 rounded-md text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Industries We Cater To
            </Link>

            <Link
              href="/projects"
              onClick={closeAll}
              className="block px-3 py-2 rounded-md text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Projects &amp; Clients
            </Link>

            <Link
              href="/about"
              onClick={closeAll}
              className="block px-3 py-2 rounded-md text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              About Us &amp; Certifications
            </Link>

            <Link
              href="/contact"
              onClick={closeAll}
              className="block px-3 py-2 rounded-md text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Contact Us
            </Link>

            <button
              type="button"
              onClick={() => {
                closeAll();
                openQuoteModal();
              }}
              className="w-full mt-2 py-2.5 rounded-md bg-[#D31118] text-white text-sm font-semibold"
            >
              Request a Quote
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
