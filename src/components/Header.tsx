"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Terminal, Menu, X, ArrowUpRight, ShieldCheck, Cpu } from "lucide-react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full header-glass hairline-b transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Area & Baseline Alignment */}
          <div className="flex items-center space-x-3 flex-shrink-0">
            <Link href="/" className="group flex items-center space-x-2.5 focus:outline-none focus:ring-2 focus:ring-crimson/20 rounded-md py-1">
              {/* Astropic Cloud Gradient Monogram */}
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0f172a] via-[#8b0000] to-[#0284c7] flex items-center justify-center p-[1px] shadow-sm group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-[#fbfbf9] rounded-[7px] flex items-center justify-center">
                  <span className="font-editorial-headline font-bold text-sm bg-gradient-to-br from-[#0f172a] via-[#8b0000] to-[#0284c7] bg-clip-text text-transparent">
                    A
                  </span>
                </div>
              </div>
              <div className="flex items-baseline space-x-1.5">
                <span className="font-editorial-headline text-lg font-bold tracking-tight text-[#0f172a]">
                  ASTROPIC
                </span>
                <span className="font-editorial-body text-xs uppercase tracking-widest text-navy-muted font-medium">
                  CLOUD
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-azure-subtle text-azure border border-azure-border font-code ml-1">
                  v0.1
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links - Horizontally aligned along uniform baseline */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link
              href="/#platform"
              className="text-xs uppercase tracking-wider font-medium text-navy-secondary hover:text-navy transition-colors py-1"
            >
              Platform
            </Link>
            <Link
              href="/#model-hosting"
              className="text-xs uppercase tracking-wider font-medium text-navy-secondary hover:text-navy transition-colors py-1"
            >
              Model Hosting
            </Link>
            <Link
              href="/#compute"
              className="text-xs uppercase tracking-wider font-medium text-navy-secondary hover:text-navy transition-colors py-1"
            >
              Compute
            </Link>
            <Link
              href="/#training"
              className="text-xs uppercase tracking-wider font-medium text-navy-secondary hover:text-navy transition-colors py-1"
            >
              Fine-Tuning
            </Link>
            <Link
              href="/#modelops"
              className="text-xs uppercase tracking-wider font-medium text-navy-secondary hover:text-navy transition-colors py-1"
            >
              ModelOps
            </Link>
            <Link
              href="/docs"
              className="text-xs uppercase tracking-wider font-medium text-navy-secondary hover:text-navy transition-colors py-1"
            >
              Docs
            </Link>
            <Link
              href="/pricing"
              className="text-xs uppercase tracking-wider font-medium text-navy-secondary hover:text-navy transition-colors py-1"
            >
              Pricing
            </Link>
          </nav>

          {/* Desktop Action Buttons: Standardized 36px Height */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Secondary Developer Action */}
            <Link
              href="/console"
              className="h-9 px-4 inline-flex items-center justify-center text-xs font-medium text-[#0f172a] bg-white border border-[rgba(15,23,42,0.12)] hover:border-[rgba(15,23,42,0.25)] hover:bg-[#f4f4f0] rounded-md transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-azure/20 font-code"
            >
              <Terminal className="w-3.5 h-3.5 mr-1.5 text-azure" />
              Developer Console
            </Link>

            {/* Primary Action */}
            <Link
              href="/console/overview"
              className="h-9 px-4 inline-flex items-center justify-center text-xs font-semibold text-white bg-[#8b0000] hover:bg-[#700000] active:scale-[0.98] rounded-md transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-crimson/30"
            >
              Get Access
              <ArrowUpRight className="w-3.5 h-3.5 ml-1 opacity-80" />
            </Link>
          </div>

          {/* Mobile Hamburger Toggle for <1024px */}
          <div className="flex lg:hidden items-center space-x-2">
            <Link
              href="/console"
              className="h-8 px-2.5 inline-flex items-center justify-center text-[11px] font-medium text-[#0f172a] bg-white border border-[rgba(15,23,42,0.12)] rounded-md font-code"
            >
              <Terminal className="w-3 h-3 mr-1 text-azure" />
              Console
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="h-9 w-9 inline-flex items-center justify-center rounded-md text-navy hover:text-crimson hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-crimson"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Accessible Full-Width Slide-Down Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden w-full header-glass hairline-b px-4 pt-3 pb-6 space-y-4 animate-in slide-in-from-top-2 duration-200">
          <nav className="grid grid-cols-1 gap-2 pt-2">
            <Link
              href="/#platform"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-sm font-medium text-navy-secondary hover:text-navy hover:bg-black/5 rounded-md"
            >
              Platform Overview
            </Link>
            <Link
              href="/#model-hosting"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-sm font-medium text-navy-secondary hover:text-navy hover:bg-black/5 rounded-md"
            >
              Model Hosting & Endpoints
            </Link>
            <Link
              href="/#compute"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-sm font-medium text-navy-secondary hover:text-navy hover:bg-black/5 rounded-md"
            >
              GPU & CPU Compute
            </Link>
            <Link
              href="/#training"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-sm font-medium text-navy-secondary hover:text-navy hover:bg-black/5 rounded-md"
            >
              Training & Fine-Tuning
            </Link>
            <Link
              href="/#modelops"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-sm font-medium text-navy-secondary hover:text-navy hover:bg-black/5 rounded-md"
            >
              ModelOps Registry
            </Link>
            <Link
              href="/docs"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-sm font-medium text-navy-secondary hover:text-navy hover:bg-black/5 rounded-md"
            >
              Documentation & API Spec
            </Link>
            <Link
              href="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 text-sm font-medium text-navy-secondary hover:text-navy hover:bg-black/5 rounded-md"
            >
              Pricing & Budgets
            </Link>
          </nav>

          <div className="pt-2 border-t border-[rgba(15,23,42,0.07)] flex flex-col space-y-2">
            <Link
              href="/console"
              onClick={() => setMobileMenuOpen(false)}
              className="h-10 w-full inline-flex items-center justify-center text-xs font-medium text-navy bg-white border border-[rgba(15,23,42,0.12)] rounded-md font-code"
            >
              <Terminal className="w-4 h-4 mr-2 text-azure" />
              Open Developer Console
            </Link>
            <Link
              href="/console/overview"
              onClick={() => setMobileMenuOpen(false)}
              className="h-10 w-full inline-flex items-center justify-center text-xs font-semibold text-white bg-[#8b0000] hover:bg-[#700000] rounded-md shadow-sm"
            >
              Get Access to Astropic Cloud
              <ArrowUpRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
