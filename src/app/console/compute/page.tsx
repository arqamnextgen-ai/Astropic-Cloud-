"use client";

import React, { useState, useEffect } from "react";
import { Cpu, Server, HardDrive, ShieldCheck, AlertTriangle, Plus, CheckCircle2 } from "lucide-react";

export default function ComputeResourcesPage() {
  const [providers, setProviders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/v1/health")
      .then((res) => res.json())
      .then((data) => {
        if (data.providers) setProviders(data.providers);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-code text-azure font-semibold uppercase tracking-wider">
            Infrastructure Orchestration
          </div>
          <h1 className="font-editorial-headline text-2xl sm:text-3xl font-bold text-navy mt-1">
            Compute Resource Management
          </h1>
          <p className="font-editorial-body text-xs text-navy-secondary mt-1">
            Connected cloud provider adapters, hardware instance pools, and spending protection limits.
          </p>
        </div>
      </div>

      {/* Provider Connectivity Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {providers.map((p) => (
          <div key={p.provider} className="bg-white p-6 rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center text-navy">
                  <Cpu className="w-5 h-5 text-crimson" />
                </div>
                <div>
                  <h3 className="font-bold text-navy text-sm font-editorial-headline uppercase">{p.provider} Cluster Adapter</h3>
                  <div className="text-[11px] text-navy-muted font-code">
                    {p.regionsSupported.join(", ")}
                  </div>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded text-xs font-semibold font-code ${
                p.status === "connected"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-amber-50 text-amber-700 border border-amber-200"
              }`}>
                {p.status === "connected" ? "Connected" : "Setup Required"}
              </span>
            </div>

            <p className="text-xs text-navy-secondary font-editorial-body leading-relaxed">
              {p.message}
            </p>

            <div className="pt-3 border-t border-[rgba(15,23,42,0.06)] flex items-center justify-between text-xs font-code">
              <span className="text-navy-muted">Hardware Safeguard:</span>
              <span className="font-semibold text-navy">
                {p.status === "connected" ? "Host Sandbox Enabled" : "Provisioning Guard Locked"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Active Hardware Instances Pool */}
      <div className="bg-white rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card p-6 space-y-4">
        <h3 className="font-editorial-headline text-lg font-bold text-navy">
          Active Hardware Instances
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-code text-xs">
            <thead className="bg-[#f8f8f5] hairline-b text-navy font-semibold">
              <tr>
                <th className="p-3">Instance ID</th>
                <th className="p-3">Type</th>
                <th className="p-3">Specs</th>
                <th className="p-3">Provider</th>
                <th className="p-3">Status</th>
                <th className="p-3">Hourly Rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(15,23,42,0.06)] text-navy-secondary">
              <tr>
                <td className="p-3 font-semibold text-navy">inst_local_sand_01</td>
                <td className="p-3">Host Process Runtime</td>
                <td className="p-3">8 vCPU / 32GB RAM</td>
                <td className="p-3 text-azure">Local Node</td>
                <td className="p-3">
                  <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                    Running
                  </span>
                </td>
                <td className="p-3">$0.00 / hr</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
