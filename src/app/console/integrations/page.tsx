"use client";

import React, { useState, useEffect } from "react";
import { Network, ShieldCheck, CheckCircle2, ArrowUpRight, Cpu } from "lucide-react";

export default function IntegrationsPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/v1/integrations")
      .then((res) => res.json())
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs font-code text-azure font-semibold uppercase tracking-wider">
          Sovereign Cloud Fabric
        </div>
        <h1 className="font-editorial-headline text-2xl sm:text-3xl font-bold text-navy mt-1">
          Astropic Ecosystem Integrations
        </h1>
        <p className="font-editorial-body text-xs text-navy-secondary mt-1">
          Server-to-server authenticated connectors for AURIX agents, AI Studio, API Platform, and Frontier Research.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* AURIX */}
        <div className="bg-white p-6 rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-navy text-sm font-editorial-headline">
              AURIX Autonomous Agents
            </h3>
            <span className="px-2 py-0.5 rounded text-[10px] font-semibold font-code bg-emerald-50 text-emerald-700 border border-emerald-200">
              Active Adapter
            </span>
          </div>
          <p className="text-xs text-navy-secondary font-editorial-body leading-relaxed">
            Enables AURIX agents to trigger serverless inference workflows, evaluate code execution, and request dynamic compute pools via dedicated service identities.
          </p>
          <div className="text-[11px] font-code text-navy-muted pt-2 border-t border-[rgba(15,23,42,0.06)] truncate">
            Endpoint: {data?.integrations?.aurix?.serviceEndpoint || "https://aurix.astropic.cloud/api/v1/orchestrator"}
          </div>
        </div>

        {/* AI Studio */}
        <div className="bg-white p-6 rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-navy text-sm font-editorial-headline">
              Astropic AI Studio
            </h3>
            <span className="px-2 py-0.5 rounded text-[10px] font-semibold font-code bg-emerald-50 text-emerald-700 border border-emerald-200">
              Active Adapter
            </span>
          </div>
          <p className="text-xs text-navy-secondary font-editorial-body leading-relaxed">
            Directly deploys fine-tuned model cards created inside AI Studio into Astropic Cloud production endpoints without manual artifact downloads.
          </p>
          <div className="text-[11px] font-code text-navy-muted pt-2 border-t border-[rgba(15,23,42,0.06)] truncate">
            Endpoint: {data?.integrations?.aiStudio?.serviceEndpoint || "https://studio.astropic.cloud/api/v1/workspaces"}
          </div>
        </div>

        {/* API Platform */}
        <div className="bg-white p-6 rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-navy text-sm font-editorial-headline">
              Astropic API Platform Gateway
            </h3>
            <span className="px-2 py-0.5 rounded text-[10px] font-semibold font-code bg-emerald-50 text-emerald-700 border border-emerald-200">
              Active Adapter
            </span>
          </div>
          <p className="text-xs text-navy-secondary font-editorial-body leading-relaxed">
            Acts as the sovereign backend for the external API Gateway. Routes developer token streams with low latency and zero cross-tenant contamination.
          </p>
          <div className="text-[11px] font-code text-navy-muted pt-2 border-t border-[rgba(15,23,42,0.06)] truncate">
            Endpoint: {data?.integrations?.apiPlatform?.serviceEndpoint || "https://api.astropic.cloud/v1"}
          </div>
        </div>

        {/* Frontier Research Platform */}
        <div className="bg-white p-6 rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-navy text-sm font-editorial-headline">
              Frontier Research Platform
            </h3>
            <span className="px-2 py-0.5 rounded text-[10px] font-semibold font-code bg-emerald-50 text-emerald-700 border border-emerald-200">
              Active Adapter
            </span>
          </div>
          <p className="text-xs text-navy-secondary font-editorial-body leading-relaxed">
            Orchestrates multi-GPU distributed evaluation benchmarks, algorithmic checkpoints, and synthetic reasoning corpora generation.
          </p>
          <div className="text-[11px] font-code text-navy-muted pt-2 border-t border-[rgba(15,23,42,0.06)] truncate">
            Endpoint: {data?.integrations?.researchPlatform?.serviceEndpoint || "https://research.astropic.cloud/api/v1/evaluations"}
          </div>
        </div>
      </div>
    </div>
  );
}
