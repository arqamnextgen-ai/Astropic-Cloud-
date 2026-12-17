"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderGit2,
  Rocket,
  Layers,
  Cpu,
  GitBranch,
  Database,
  BarChart2,
  Terminal,
  Activity,
  CreditCard,
  Key,
  Network,
  Settings,
  Menu,
  X,
  ShieldCheck,
  ChevronDown,
  User,
  ExternalLink
} from "lucide-react";

const NAV_GROUPS = [
  {
    title: "Core Platform",
    items: [
      { name: "Overview", href: "/console/overview", icon: LayoutDashboard },
      { name: "Projects", href: "/console/projects", icon: FolderGit2 },
    ],
  },
  {
    title: "ModelOps & Inference",
    items: [
      { name: "Deployments", href: "/console/deployments", icon: Rocket },
      { name: "Model Registry", href: "/console/models", icon: Layers },
      { name: "Inference Console", href: "/console/playground", icon: Terminal },
    ],
  },
  {
    title: "Compute & Training",
    items: [
      { name: "Compute Resources", href: "/console/compute", icon: Cpu },
      { name: "Training Jobs", href: "/console/training", icon: GitBranch },
      { name: "Datasets", href: "/console/datasets", icon: Database },
      { name: "Experiments", href: "/console/experiments", icon: BarChart2 },
    ],
  },
  {
    title: "Governance & Security",
    items: [
      { name: "Logs & Observability", href: "/console/logs", icon: Activity },
      { name: "Usage & Billing", href: "/console/billing", icon: CreditCard },
      { name: "API Keys", href: "/console/api-keys", icon: Key },
      { name: "Ecosystem Integrations", href: "/console/integrations", icon: Network },
      { name: "Settings", href: "/console/settings", icon: Settings },
    ],
  },
];

export default function ConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#fbfbf9] text-[#0f172a]">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy/40 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#fbfbf9] hairline-r flex flex-col justify-between transform transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-0 -translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full overflow-y-auto">
          {/* Header Brand */}
          <div className="h-16 flex items-center justify-between px-5 hairline-b flex-shrink-0">
            <Link href="/" className="flex items-center space-x-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#0f172a] via-[#8b0000] to-[#0284c7] flex items-center justify-center p-[1px]">
                <div className="w-full h-full bg-[#fbfbf9] rounded-[6px] flex items-center justify-center">
                  <span className="font-editorial-headline font-bold text-xs bg-gradient-to-br from-[#0f172a] via-[#8b0000] to-[#0284c7] bg-clip-text text-transparent">
                    A
                  </span>
                </div>
              </div>
              <div className="flex items-baseline space-x-1">
                <span className="font-editorial-headline font-bold text-sm tracking-tight text-navy">
                  ASTROPIC
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-crimson font-code">
                  CONSOLE
                </span>
              </div>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 rounded-md text-navy-muted hover:text-navy"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Organization & Project Context Switcher */}
          <div className="p-3 hairline-b bg-white/50">
            <div className="p-2.5 rounded-lg border border-[rgba(15,23,42,0.08)] bg-white text-xs">
              <div className="text-[10px] uppercase tracking-wider text-navy-muted font-code font-semibold flex items-center justify-between">
                <span>Organization</span>
                <span className="px-1.5 py-0.2 rounded bg-azure-subtle text-azure text-[9px] font-code">
                  Enterprise
                </span>
              </div>
              <div className="font-medium text-navy text-xs mt-1 truncate">
                Astropic Intelligence Lab
              </div>
              <div className="mt-2 pt-2 border-t border-[rgba(15,23,42,0.06)] flex items-center justify-between text-[11px] text-navy-secondary">
                <span className="truncate">Proj: Frontier Foundation</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex-grow py-4 px-3 space-y-6">
            {NAV_GROUPS.map((group) => (
              <div key={group.title} className="space-y-1">
                <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-navy-muted font-code">
                  {group.title}
                </div>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center px-3 py-2 text-xs rounded-md transition-all font-medium ${
                        isActive
                          ? "bg-navy text-white shadow-sm font-semibold"
                          : "text-navy-secondary hover:bg-black/5 hover:text-navy"
                      }`}
                    >
                      <Icon className={`w-4 h-4 mr-2.5 flex-shrink-0 ${isActive ? "text-azure-light" : "text-navy-muted"}`} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Bottom Honest Engine Status */}
          <div className="p-4 hairline-t bg-[#f4f4f0]/50 text-[11px] font-code">
            <div className="flex items-center justify-between text-navy mb-1">
              <span>Local Engine</span>
              <span className="text-emerald-700 font-semibold">Active</span>
            </div>
            <div className="text-[10px] text-navy-muted">
              AWS/GCP: Setup Required
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        {/* Top Console Navigation Bar */}
        <header className="h-16 header-glass hairline-b sticky top-0 z-30 flex items-center justify-between px-4 sm:px-8">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-md text-navy hover:bg-black/5"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center space-x-2 text-xs font-code">
              <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
                Environment: Production
              </span>
              <span className="text-navy-light">•</span>
              <span className="text-navy-secondary">Region: us-east-1 / local</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              href="/docs"
              target="_blank"
              className="hidden md:inline-flex items-center text-xs font-code text-navy-secondary hover:text-navy"
            >
              API Reference
              <ExternalLink className="w-3 h-3 ml-1" />
            </Link>

            {/* User Profile Tag */}
            <div className="flex items-center space-x-2.5 pl-3 border-l border-[rgba(15,23,42,0.08)]">
              <div className="w-7 h-7 rounded-full bg-navy text-white flex items-center justify-center font-bold text-xs">
                EV
              </div>
              <div className="hidden md:block text-left">
                <div className="text-xs font-semibold text-navy leading-none">
                  Dr. Elena Vance
                </div>
                <div className="text-[10px] text-crimson font-code font-medium mt-0.5">
                  Platform Owner
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page View Body */}
        <div className="p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
