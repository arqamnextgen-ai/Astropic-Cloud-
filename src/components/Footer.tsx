import React from "react";
import Link from "next/link";
import { ShieldCheck, Activity } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#fbfbf9] hairline-t py-16 text-xs text-navy-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#0f172a] via-[#8b0000] to-[#0284c7] flex items-center justify-center p-[1px]">
                <div className="w-full h-full bg-[#fbfbf9] rounded-[6px] flex items-center justify-center">
                  <span className="font-editorial-headline font-bold text-xs bg-gradient-to-br from-[#0f172a] via-[#8b0000] to-[#0284c7] bg-clip-text text-transparent">
                    A
                  </span>
                </div>
              </div>
              <span className="font-editorial-headline text-base font-bold tracking-tight text-[#0f172a]">
                ASTROPIC CLOUD
              </span>
            </div>
            <p className="font-editorial-body text-xs text-navy-secondary leading-relaxed max-w-sm">
              The AI infrastructure and ModelOps layer of the Astropic ecosystem.
              Engineered for deterministic model deployment, high-throughput inference serving, and verifiable research workloads.
            </p>
            <div className="flex items-center space-x-2 text-[11px] text-navy-secondary font-code pt-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Platform Core: Operational</span>
              <span className="text-navy-light">|</span>
              <span className="text-azure">Local Runtime Online</span>
            </div>
          </div>

          {/* Infrastructure Column */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-widest text-navy">
              Infrastructure
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/#model-hosting" className="hover:text-navy transition-colors">
                  Inference Serving
                </Link>
              </li>
              <li>
                <Link href="/#compute" className="hover:text-navy transition-colors">
                  GPU Compute Clusters
                </Link>
              </li>
              <li>
                <Link href="/#training" className="hover:text-navy transition-colors">
                  Fine-Tuning Pipelines
                </Link>
              </li>
              <li>
                <Link href="/#modelops" className="hover:text-navy transition-colors">
                  Model Registry
                </Link>
              </li>
              <li>
                <Link href="/console/deployments" className="hover:text-navy transition-colors">
                  Deployments Engine
                </Link>
              </li>
            </ul>
          </div>

          {/* Ecosystem Column */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-widest text-navy">
              Ecosystem
            </h4>
            <ul className="space-y-2">
              <li>
                <span className="text-navy-secondary hover:text-navy cursor-pointer">
                  AURIX Autonomous Agents
                </span>
              </li>
              <li>
                <span className="text-navy-secondary hover:text-navy cursor-pointer">
                  Astropic AI Studio
                </span>
              </li>
              <li>
                <span className="text-navy-secondary hover:text-navy cursor-pointer">
                  Astropic API Platform
                </span>
              </li>
              <li>
                <span className="text-navy-secondary hover:text-navy cursor-pointer">
                  AGI / ASI Research Lab
                </span>
              </li>
            </ul>
          </div>

          {/* Governance & Trust */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-widest text-navy">
              Trust & Security
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/docs" className="hover:text-navy transition-colors">
                  Developer Documentation
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-navy transition-colors">
                  Transparent Pricing
                </Link>
              </li>
              <li>
                <span className="text-navy-secondary hover:text-navy cursor-pointer">
                  Tenant Isolation Architecture
                </span>
              </li>
              <li>
                <span className="text-navy-secondary hover:text-navy cursor-pointer">
                  Audit Logging Standards
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Silk Hairline & Copyright */}
        <div className="pt-8 hairline-t flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-navy-muted">
          <p>© {new Date().getFullYear()} ASTROPIC INC. All rights reserved. Sovereign Cloud Infrastructure.</p>
          <div className="flex items-center space-x-6">
            <span>SOC2 Type II Ready Controls</span>
            <span>Zero Data Scraping Guarantee</span>
            <span>Non-Custodial Artifact Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
