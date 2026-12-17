import React from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Check, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fbfbf9]">
      <Header />

      <main className="flex-grow max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#0284c7] font-code">
            TRANSPARENT USAGE & PLANS
          </span>
          <h1 className="font-editorial-headline text-4xl sm:text-5xl font-normal text-navy tracking-tight mt-2 mb-4">
            Predictable Compute & ModelOps Pricing
          </h1>
          <p className="font-editorial-body text-navy-secondary text-base font-light">
            Platform subscription tiers are completely independent of underlying cloud provider infrastructure costs. Control spending with configurable monthly caps.
          </p>
        </div>

        {/* Pricing Tiers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Free Developer */}
          <div className="bg-white p-8 rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-navy-muted mb-2 font-code">
                Individual / Research
              </div>
              <h3 className="font-editorial-headline text-2xl font-bold text-navy">
                Developer Tier
              </h3>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-bold text-navy font-editorial-headline">$0</span>
                <span className="text-xs text-navy-muted font-code ml-1">/ month</span>
              </div>
              <p className="text-xs text-navy-secondary leading-relaxed mb-6 font-editorial-body">
                For individual researchers and engineers evaluating local runtime serving and small fine-tuning jobs.
              </p>
              <ul className="space-y-3 text-xs text-navy-secondary font-code border-t border-[rgba(15,23,42,0.06)] pt-6">
                <li className="flex items-center">
                  <Check className="w-4 h-4 mr-2 text-emerald-600 flex-shrink-0" />
                  <span>Local Engine Runtime access</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 mr-2 text-emerald-600 flex-shrink-0" />
                  <span>Up to 2 active projects</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 mr-2 text-emerald-600 flex-shrink-0" />
                  <span>1 concurrent deployment</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 mr-2 text-emerald-600 flex-shrink-0" />
                  <span>$50 monthly budget guard</span>
                </li>
              </ul>
            </div>
            <div className="pt-8">
              <Link
                href="/console/overview"
                className="w-full h-10 inline-flex items-center justify-center text-xs font-semibold text-navy bg-white border border-[rgba(15,23,42,0.15)] hover:bg-[#f4f4f0] rounded-md transition-all font-code"
              >
                Start Free in Console
              </Link>
            </div>
          </div>

          {/* Research Grant */}
          <div className="bg-white p-8 rounded-xl border-2 border-[#8b0000] shadow-prestige flex flex-col justify-between relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-[#8b0000] text-white text-[10px] uppercase tracking-widest font-bold rounded-full font-code">
              Prestige Research
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#8b0000] mb-2 font-code">
                Academic & Labs
              </div>
              <h3 className="font-editorial-headline text-2xl font-bold text-navy">
                Research Grant
              </h3>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-bold text-navy font-editorial-headline">$150</span>
                <span className="text-xs text-navy-muted font-code ml-1">/ seat / mo</span>
              </div>
              <p className="text-xs text-navy-secondary leading-relaxed mb-6 font-editorial-body">
                For multi-disciplinary teams running experiment tracking, dataset versioning, and distributed training jobs.
              </p>
              <ul className="space-y-3 text-xs text-navy-secondary font-code border-t border-[rgba(15,23,42,0.06)] pt-6">
                <li className="flex items-center">
                  <Check className="w-4 h-4 mr-2 text-emerald-600 flex-shrink-0" />
                  <span>Multi-provider adapters (AWS/GCP)</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 mr-2 text-emerald-600 flex-shrink-0" />
                  <span>Unlimited model versions</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 mr-2 text-emerald-600 flex-shrink-0" />
                  <span>Distributed fine-tuning jobs</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 mr-2 text-emerald-600 flex-shrink-0" />
                  <span>Role-based team permissions</span>
                </li>
              </ul>
            </div>
            <div className="pt-8">
              <Link
                href="/console/overview"
                className="w-full h-10 inline-flex items-center justify-center text-xs font-semibold text-white bg-[#8b0000] hover:bg-[#700000] rounded-md transition-all shadow-sm font-code"
              >
                Apply for Research Tier
              </Link>
            </div>
          </div>

          {/* Scale Enterprise */}
          <div className="bg-white p-8 rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-navy-muted mb-2 font-code">
                Enterprise AI Cloud
              </div>
              <h3 className="font-editorial-headline text-2xl font-bold text-navy">
                Scale Enterprise
              </h3>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-bold text-navy font-editorial-headline">Custom</span>
              </div>
              <p className="text-xs text-navy-secondary leading-relaxed mb-6 font-editorial-body">
                Dedicated VPC endpoints, custom GPU cluster adapters, SOC2 audit support, and bespoke SLA commitments.
              </p>
              <ul className="space-y-3 text-xs text-navy-secondary font-code border-t border-[rgba(15,23,42,0.06)] pt-6">
                <li className="flex items-center">
                  <Check className="w-4 h-4 mr-2 text-emerald-600 flex-shrink-0" />
                  <span>Bring-Your-Own-Cloud (BYOC)</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 mr-2 text-emerald-600 flex-shrink-0" />
                  <span>Zero telemetry retention</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 mr-2 text-emerald-600 flex-shrink-0" />
                  <span>Custom billing invoices & wire</span>
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 mr-2 text-emerald-600 flex-shrink-0" />
                  <span>24/7 dedicated engineering SLA</span>
                </li>
              </ul>
            </div>
            <div className="pt-8">
              <Link
                href="/#contact"
                className="w-full h-10 inline-flex items-center justify-center text-xs font-semibold text-navy bg-white border border-[rgba(15,23,42,0.15)] hover:bg-[#f4f4f0] rounded-md transition-all font-code"
              >
                Contact Enterprise Sales
              </Link>
            </div>
          </div>
        </div>

        {/* Honest Billing Transparency Notice */}
        <div className="p-6 rounded-xl bg-white border border-[rgba(15,23,42,0.08)] text-xs text-navy-secondary space-y-2">
          <div className="flex items-center space-x-2 text-navy font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Honest Billing Transparency</span>
          </div>
          <p className="leading-relaxed">
            Astropic Cloud does not invent infrastructure pricing. Compute costs incurred on external cloud providers (AWS, GCP, Azure) are reported directly based on authoritative provider telemetry when adapters are configured with customer credentials.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
