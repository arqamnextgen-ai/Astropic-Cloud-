"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Rocket,
  Layers,
  Cpu,
  GitBranch,
  Terminal,
  Activity,
  Plus,
  ArrowUpRight,
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  Server,
  DollarSign,
  TrendingUp,
  RefreshCw
} from "lucide-react";

export default function ConsoleOverviewPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    activeProjects: 2,
    activeDeployments: 1,
    registeredModels: 2,
    trainingJobs: 1,
    currentMonthSpend: "$142.50",
    spendingLimit: "$2,500.00",
  });
  const [deployments, setDeployments] = useState<any[]>([]);
  const [auditEvents, setAuditEvents] = useState<any[]>([]);
  const [providers, setProviders] = useState<any[]>([]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [depRes, audRes, healthRes, usageRes] = await Promise.all([
        fetch("/api/v1/deployments"),
        fetch("/api/v1/audit-logs"),
        fetch("/api/v1/health"),
        fetch("/api/v1/usage"),
      ]);

      const depData = await depRes.json();
      const audData = await audRes.json();
      const healthData = await healthRes.json();
      const usageData = await usageRes.json();

      if (depData.deployments) setDeployments(depData.deployments);
      if (audData.events) setAuditEvents(audData.events.slice(0, 5));
      if (healthData.providers) setProviders(healthData.providers);

      if (usageData.currentMonthSpendMinorUnits !== undefined) {
        setStats((prev) => ({
          ...prev,
          currentMonthSpend: `$${(usageData.currentMonthSpendMinorUnits / 100).toFixed(2)}`,
          spendingLimit: `$${(usageData.spendingLimitMinorUnits / 100).toFixed(2)}`,
          activeDeployments: depData.deployments?.length || 0,
        }));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="space-y-8">
      {/* Top Welcome & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-code text-azure font-semibold mb-1">
            <span>ASTROPIC CONTROL PLANE</span>
            <span>•</span>
            <span className="text-emerald-700">ONLINE</span>
          </div>
          <h1 className="font-editorial-headline text-2xl sm:text-3xl font-bold text-navy">
            Cluster & Infrastructure Overview
          </h1>
          <p className="font-editorial-body text-xs text-navy-secondary mt-1">
            Monitoring active inference serving, ModelOps versioning, and compute quotas for Astropic Intelligence Lab.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/console/deployments"
            className="h-9 px-3.5 inline-flex items-center text-xs font-semibold text-white bg-[#8b0000] hover:bg-[#700000] rounded-md transition-all shadow-sm font-code"
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            Deploy Model
          </Link>
          <Link
            href="/console/playground"
            className="h-9 px-3.5 inline-flex items-center text-xs font-medium text-navy bg-white border border-[rgba(15,23,42,0.12)] hover:bg-[#f4f4f0] rounded-md transition-all shadow-sm font-code"
          >
            <Terminal className="w-3.5 h-3.5 mr-1.5 text-azure" />
            Inference Console
          </Link>
          <button
            onClick={loadData}
            className="h-9 w-9 inline-flex items-center justify-center text-navy bg-white border border-[rgba(15,23,42,0.12)] hover:bg-[#f4f4f0] rounded-md transition-all shadow-sm"
            title="Refresh metrics"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-white border border-[rgba(15,23,42,0.08)] shadow-card">
          <div className="flex items-center justify-between text-navy-muted mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider font-code">Active Deployments</span>
            <Rocket className="w-4 h-4 text-crimson" />
          </div>
          <div className="text-2xl font-bold font-editorial-headline text-navy">
            {stats.activeDeployments}
          </div>
          <div className="text-[11px] text-emerald-700 font-code mt-1 flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span>
            100% Healthy • Local Runtime
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white border border-[rgba(15,23,42,0.08)] shadow-card">
          <div className="flex items-center justify-between text-navy-muted mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider font-code">Registered Models</span>
            <Layers className="w-4 h-4 text-azure" />
          </div>
          <div className="text-2xl font-bold font-editorial-headline text-navy">
            {stats.registeredModels}
          </div>
          <div className="text-[11px] text-navy-secondary font-code mt-1">
            2 Versions Approved • SHA-256
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white border border-[rgba(15,23,42,0.08)] shadow-card">
          <div className="flex items-center justify-between text-navy-muted mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider font-code">Training Jobs</span>
            <GitBranch className="w-4 h-4 text-navy" />
          </div>
          <div className="text-2xl font-bold font-editorial-headline text-navy">
            {stats.trainingJobs}
          </div>
          <div className="text-[11px] text-navy-secondary font-code mt-1">
            1 Succeeded • PyTorch DDP
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white border border-[rgba(15,23,42,0.08)] shadow-card">
          <div className="flex items-center justify-between text-navy-muted mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider font-code">Month-to-Date Spend</span>
            <DollarSign className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="text-2xl font-bold font-editorial-headline text-navy">
            {stats.currentMonthSpend}
          </div>
          <div className="text-[11px] text-navy-muted font-code mt-1">
            Budget limit: {stats.spendingLimit}
          </div>
        </div>
      </div>

      {/* Main Grid: Active Deployments & Provider Connections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Deployments Table (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial-headline text-lg font-bold text-navy">
              Active Model Deployments
            </h2>
            <Link
              href="/console/deployments"
              className="text-xs font-code text-azure hover:underline inline-flex items-center"
            >
              View all deployments &rarr;
            </Link>
          </div>

          <div className="bg-white rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card overflow-hidden">
            {deployments.length === 0 ? (
              <div className="p-8 text-center text-xs text-navy-secondary">
                No active deployments yet. Click "Deploy Model" to provision an endpoint.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left font-code text-xs">
                  <thead className="bg-[#f8f8f5] hairline-b text-navy font-semibold">
                    <tr>
                      <th className="p-3">Deployment Name</th>
                      <th className="p-3">Model</th>
                      <th className="p-3">Runtime</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Avg Latency</th>
                      <th className="p-3">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[rgba(15,23,42,0.06)] text-navy-secondary">
                    {deployments.map((d) => (
                      <tr key={d.id} className="hover:bg-black/[0.02]">
                        <td className="p-3 font-semibold text-navy">
                          <Link href={`/console/deployments`} className="hover:text-azure">
                            {d.name}
                          </Link>
                        </td>
                        <td className="p-3">{d.modelId}</td>
                        <td className="p-3 text-[11px] text-azure">{d.runtime}</td>
                        <td className="p-3">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold ${
                            d.status === "Healthy"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-amber-50 text-amber-700 border border-amber-200"
                          }`}>
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1"></span>
                            {d.status}
                          </span>
                        </td>
                        <td className="p-3">{d.metrics?.avgLatencyMs || 0} ms</td>
                        <td className="p-3">
                          <Link
                            href="/console/playground"
                            className="inline-flex items-center text-xs text-azure hover:text-navy"
                          >
                            Query
                            <ArrowUpRight className="w-3 h-3 ml-0.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Recent Audit Event Timeline */}
          <div className="space-y-4 pt-4">
            <h2 className="font-editorial-headline text-lg font-bold text-navy">
              Immutable Audit Events
            </h2>
            <div className="bg-white rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card p-4 space-y-3">
              {auditEvents.map((evt) => (
                <div key={evt.id} className="flex items-start justify-between text-xs font-code border-b border-[rgba(15,23,42,0.04)] pb-2.5 last:border-0 last:pb-0">
                  <div className="space-y-0.5">
                    <div className="font-semibold text-navy">{evt.action}</div>
                    <div className="text-[11px] text-navy-secondary">{evt.details}</div>
                  </div>
                  <div className="text-[10px] text-navy-muted">
                    {new Date(evt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Honest Provider Adapters & Health */}
        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="font-editorial-headline text-lg font-bold text-navy">
              Infrastructure Providers
            </h2>
            <div className="space-y-3">
              {providers.map((p) => (
                <div key={p.provider} className="p-4 rounded-xl bg-white border border-[rgba(15,23,42,0.08)] shadow-card text-xs font-code space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-navy uppercase">{p.provider} Provider</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                      p.status === "connected"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-amber-50 text-amber-700 border border-amber-200"
                    }`}>
                      {p.status === "connected" ? "Connected" : "Setup Required"}
                    </span>
                  </div>
                  <p className="text-[11px] text-navy-secondary leading-relaxed font-sans">
                    {p.message}
                  </p>
                  <div className="text-[10px] text-navy-muted pt-1">
                    Regions: {p.regionsSupported.join(", ")}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Ecosystem Links */}
          <div className="p-5 rounded-xl bg-[#0f172a] text-[#fbfbf9] space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-crimson font-code">
              Astropic Ecosystem
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-light">
              Connected with AURIX autonomous agents, Astropic AI Studio, and the API Platform gateway.
            </p>
            <div className="pt-2">
              <Link
                href="/console/integrations"
                className="text-xs font-code text-azure-light hover:underline inline-flex items-center"
              >
                Inspect Ecosystem Adapters &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
