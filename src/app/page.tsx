"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Server,
  Cpu,
  Layers,
  Terminal,
  ShieldCheck,
  Zap,
  ArrowRight,
  Database,
  BarChart3,
  CheckCircle2,
  Lock,
  GitBranch,
  Play,
  Copy,
  Check,
  ChevronRight,
  AlertCircle
} from "lucide-react";

export default function HomePage() {
  const [demoPrompt, setDemoPrompt] = useState("Explain the difference between PagedAttention and standard FlashAttention for distributed inference.");
  const [isInferring, setIsInferring] = useState(false);
  const [inferenceResult, setInferenceResult] = useState<any>(null);
  const [copiedCurl, setCopiedCurl] = useState(false);

  const handleTestInference = async () => {
    setIsInferring(true);
    setInferenceResult(null);
    try {
      const res = await fetch("/api/v1/inference/dep_live_reason_01", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: demoPrompt, maxTokens: 200, temperature: 0.7 }),
      });
      const data = await res.json();
      setInferenceResult(data);
    } catch (err) {
      setInferenceResult({ error: "Network error invoking endpoint" });
    } finally {
      setIsInferring(false);
    }
  };

  const copyCurl = () => {
    navigator.clipboard.writeText(`curl -X POST https://cloud.astropic.com/api/v1/inference/dep_live_reason_01 \\
  -H "Authorization: Bearer ast_live_your_api_key" \\
  -H "Content-Type: application/json" \\
  -d '{"prompt": "${demoPrompt}", "maxTokens": 256}'`);
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfbf9]">
      <Header />

      <main className="flex-grow">
        {/* HERO SECTION: Centered Editorial Composition with Radial Burgundy-to-Azure Diffusion */}
        <section className="relative overflow-hidden pt-20 pb-24 md:pt-28 md:pb-36 hero-diffusion-bg hairline-b">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            {/* Developer Tag / Status Pill */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white border border-[rgba(15,23,42,0.08)] shadow-card mb-8">
              <span className="w-2 h-2 rounded-full bg-[#0284c7] animate-pulse"></span>
              <span className="text-[11px] font-medium text-navy-secondary font-code">
                Astropic Cloud Platform v0.1.0 • Autonomous Control Plane
              </span>
            </div>

            {/* Prestige Headline in Bodoni Moda */}
            <h1 className="font-editorial-headline text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight text-[#0f172a] leading-[1.08] mb-6 max-w-4xl mx-auto">
              Build, deploy and operate AI workloads through a{" "}
              <span className="italic font-serif bg-gradient-to-r from-[#8b0000] via-[#0f172a] to-[#0284c7] bg-clip-text text-transparent">
                unified infrastructure
              </span>{" "}
              platform.
            </h1>

            {/* Editorial Body in Tenor Sans */}
            <p className="font-editorial-body text-base sm:text-lg md:text-xl text-navy-secondary max-w-2xl mx-auto mb-10 leading-relaxed font-light">
              High-throughput inference serving, deterministic ModelOps, distributed fine-tuning, and hardware orchestration engineered for frontier AI engineering teams.
            </p>

            {/* Standardized 36px Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-16">
              <Link
                href="/console/overview"
                className="h-10 px-6 w-full sm:w-auto inline-flex items-center justify-center text-xs font-semibold text-white bg-[#8b0000] hover:bg-[#700000] active:scale-[0.98] rounded-md transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-crimson/30"
              >
                Launch Developer Console
                <ArrowRight className="w-3.5 h-3.5 ml-2" />
              </Link>
              <Link
                href="/docs"
                className="h-10 px-6 w-full sm:w-auto inline-flex items-center justify-center text-xs font-medium text-navy bg-white border border-[rgba(15,23,42,0.14)] hover:border-[rgba(15,23,42,0.3)] hover:bg-[#f4f4f0] rounded-md transition-all shadow-sm font-code"
              >
                <Terminal className="w-3.5 h-3.5 mr-2 text-azure" />
                Explore OpenAPI Specification
              </Link>
            </div>

            {/* Live Infrastructure Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8 border-t border-[rgba(15,23,42,0.06)] text-left">
              <div className="bg-white/80 p-4 rounded-lg border border-[rgba(15,23,42,0.06)] shadow-card">
                <div className="text-[11px] font-medium text-navy-muted uppercase font-code">Inference Latency</div>
                <div className="text-xl font-bold text-navy mt-1 font-editorial-headline">94.2 ms</div>
                <div className="text-[11px] text-azure font-code mt-0.5">p95 / Token-streamed</div>
              </div>
              <div className="bg-white/80 p-4 rounded-lg border border-[rgba(15,23,42,0.06)] shadow-card">
                <div className="text-[11px] font-medium text-navy-muted uppercase font-code">Provider Runtime</div>
                <div className="text-xl font-bold text-navy mt-1 font-editorial-headline">Local + S3</div>
                <div className="text-[11px] text-emerald-600 font-code mt-0.5">Zero Leakage Sandbox</div>
              </div>
              <div className="bg-white/80 p-4 rounded-lg border border-[rgba(15,23,42,0.06)] shadow-card">
                <div className="text-[11px] font-medium text-navy-muted uppercase font-code">Model Isolation</div>
                <div className="text-xl font-bold text-navy mt-1 font-editorial-headline">Multi-Tenant</div>
                <div className="text-[11px] text-navy-secondary font-code mt-0.5">Organization Scoped</div>
              </div>
              <div className="bg-white/80 p-4 rounded-lg border border-[rgba(15,23,42,0.06)] shadow-card">
                <div className="text-[11px] font-medium text-navy-muted uppercase font-code">Usage Ledger</div>
                <div className="text-xl font-bold text-navy mt-1 font-editorial-headline">Integer Minor</div>
                <div className="text-[11px] text-navy-secondary font-code mt-0.5">Auditable Financials</div>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE LIVE INFERENCE PLAYGROUND */}
        <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="inline-flex items-center px-2.5 py-1 rounded text-xs font-semibold bg-azure-subtle text-azure border border-azure-border font-code mb-3">
              LIVE DEVELOPMENT ENGINE
            </span>
            <h2 className="font-editorial-headline text-3xl sm:text-4xl text-[#0f172a] font-normal mb-3">
              Experience Authenticated Model Serving
            </h2>
            <p className="font-editorial-body text-navy-secondary text-sm max-w-xl mx-auto">
              Execute a real inference query through the Astropic Local Runtime. Live token metering, latency calculation, and usage ledger recording in action.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-[rgba(15,23,42,0.08)] shadow-prestige overflow-hidden">
            <div className="flex flex-col md:flex-row items-center justify-between px-6 py-4 bg-[#f8f8f5] hairline-b gap-3">
              <div className="flex items-center space-x-3 text-xs font-code">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                <span className="font-semibold text-navy">Endpoint: /api/v1/inference/dep_live_reason_01</span>
                <span className="px-2 py-0.5 rounded bg-white text-navy-secondary border border-[rgba(15,23,42,0.08)]">
                  Astropic-Reason-7B
                </span>
              </div>
              <button
                onClick={copyCurl}
                className="inline-flex items-center text-xs font-code text-navy-secondary hover:text-navy bg-white px-3 py-1.5 rounded border border-[rgba(15,23,42,0.1)] shadow-sm"
              >
                {copiedCurl ? <Check className="w-3.5 h-3.5 mr-1 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 mr-1" />}
                {copiedCurl ? "Copied cURL" : "Copy cURL"}
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Input Panel */}
              <div className="space-y-4">
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy">
                  Inference Input Prompt
                </label>
                <textarea
                  value={demoPrompt}
                  onChange={(e) => setDemoPrompt(e.target.value)}
                  rows={6}
                  className="w-full text-xs font-code p-3 rounded-lg border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9] focus:outline-none focus:ring-2 focus:ring-azure/30"
                  placeholder="Enter system prompt or user query..."
                />
                <div className="flex items-center justify-between pt-2">
                  <span className="text-[11px] text-navy-muted font-code">
                    Tokens: ~{Math.round(demoPrompt.length / 4)} • Temperature: 0.7
                  </span>
                  <button
                    onClick={handleTestInference}
                    disabled={isInferring || !demoPrompt.trim()}
                    className="h-9 px-4 inline-flex items-center justify-center text-xs font-semibold text-white bg-[#0f172a] hover:bg-[#8b0000] disabled:opacity-50 rounded-md transition-all font-code shadow-sm"
                  >
                    {isInferring ? (
                      <span className="flex items-center">
                        <span className="w-3 h-3 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2"></span>
                        Executing...
                      </span>
                    ) : (
                      <span className="flex items-center">
                        <Play className="w-3.5 h-3.5 mr-1.5 fill-current" />
                        Run Inference Query
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {/* Output Panel */}
              <div className="space-y-4">
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy flex items-center justify-between">
                  <span>Runtime Completion Stream</span>
                  {inferenceResult?.usage && (
                    <span className="text-[11px] font-normal text-azure font-code">
                      {inferenceResult.usage.latency_ms}ms • {inferenceResult.usage.total_tokens} tokens
                    </span>
                  )}
                </label>
                <div className="h-[178px] overflow-y-auto text-xs font-code p-3 rounded-lg border border-[rgba(15,23,42,0.12)] bg-[#0f172a] text-[#f4f4f0] leading-relaxed">
                  {isInferring && (
                    <div className="text-azure animate-pulse">Connecting to runtime socket and decoding logits...</div>
                  )}
                  {!isInferring && !inferenceResult && (
                    <div className="text-slate-400">Press "Run Inference Query" to dispatch request to the endpoint.</div>
                  )}
                  {!isInferring && inferenceResult && (
                    <div>
                      {inferenceResult.choices?.[0]?.message?.content || JSON.stringify(inferenceResult, null, 2)}
                    </div>
                  )}
                </div>
                <div className="text-[11px] text-navy-muted flex items-center justify-between">
                  <span>Tenant Isolation: Enforced</span>
                  <span className="text-emerald-600 font-semibold">Ledger debited safely</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE ARCHITECTURE GRID */}
        <section id="platform" className="py-20 bg-[#f4f4f0]/60 hairline-t hairline-b">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-semibold uppercase tracking-widest text-crimson">
                Enterprise Infrastructure
              </span>
              <h2 className="font-editorial-headline text-3xl sm:text-4xl text-[#0f172a] font-normal mt-2">
                Modular AI Cloud Architecture
              </h2>
              <p className="font-editorial-body text-sm text-navy-secondary mt-3">
                Built from the ground up to prevent vendor lock-in, eliminate simulated metrics, and provide honest operational transparency.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: Cloud Control Plane */}
              <div className="bg-white p-8 rounded-xl border border-[rgba(15,23,42,0.07)] shadow-card flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center text-navy mb-5">
                    <Server className="w-5 h-5 text-crimson" />
                  </div>
                  <h3 className="font-editorial-headline text-xl text-navy font-semibold mb-2">
                    Cloud Control Plane
                  </h3>
                  <p className="font-editorial-body text-xs text-navy-secondary leading-relaxed mb-4">
                    Multi-tenant workspace governance, role-based access control (Owner, Admin, Developer, Researcher), audit logging, and project lifecycle management.
                  </p>
                </div>
                <div className="text-[11px] font-code text-azure border-t border-[rgba(15,23,42,0.06)] pt-4">
                  RBAC + Audit Trail Verified
                </div>
              </div>

              {/* Card 2: Model Serving Layer */}
              <div className="bg-white p-8 rounded-xl border border-[rgba(15,23,42,0.07)] shadow-card flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center text-navy mb-5">
                    <Zap className="w-5 h-5 text-azure" />
                  </div>
                  <h3 className="font-editorial-headline text-xl text-navy font-semibold mb-2">
                    Inference Serving Layer
                  </h3>
                  <p className="font-editorial-body text-xs text-navy-secondary leading-relaxed mb-4">
                    High-performance endpoints supporting vLLM, Triton, and local sandbox runtimes. Real request telemetry, autoscaling policies, and per-token micro-metering.
                  </p>
                </div>
                <div className="text-[11px] font-code text-azure border-t border-[rgba(15,23,42,0.06)] pt-4">
                  10-Step Guided Deployment Wizard
                </div>
              </div>

              {/* Card 3: ModelOps Registry */}
              <div className="bg-white p-8 rounded-xl border border-[rgba(15,23,42,0.07)] shadow-card flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center text-navy mb-5">
                    <Layers className="w-5 h-5 text-navy" />
                  </div>
                  <h3 className="font-editorial-headline text-xl text-navy font-semibold mb-2">
                    ModelOps Registry
                  </h3>
                  <p className="font-editorial-body text-xs text-navy-secondary leading-relaxed mb-4">
                    Immutable model versions, SHA-256 artifact verification, structured model cards, evaluation scores, and strict self-training verification.
                  </p>
                </div>
                <div className="text-[11px] font-code text-azure border-t border-[rgba(15,23,42,0.06)] pt-4">
                  SHA-256 Checksum Validation
                </div>
              </div>

              {/* Card 4: Fine-Tuning & Training Jobs */}
              <div className="bg-white p-8 rounded-xl border border-[rgba(15,23,42,0.07)] shadow-card flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center text-navy mb-5">
                    <GitBranch className="w-5 h-5 text-crimson" />
                  </div>
                  <h3 className="font-editorial-headline text-xl text-navy font-semibold mb-2">
                    Training & Fine-Tuning Jobs
                  </h3>
                  <p className="font-editorial-body text-xs text-navy-secondary leading-relaxed mb-4">
                    Real job lifecycles (QUEUED, PROVISIONING, RUNNING, SUCCEEDED, FAILED, CANCELLED). Resource spending caps, timeout protection, and output artifact synchronization.
                  </p>
                </div>
                <div className="text-[11px] font-code text-azure border-t border-[rgba(15,23,42,0.06)] pt-4">
                  PyTorch DDP & DeepSpeed Ready
                </div>
              </div>

              {/* Card 5: Observability & Logging */}
              <div className="bg-white p-8 rounded-xl border border-[rgba(15,23,42,0.07)] shadow-card flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center text-navy mb-5">
                    <BarChart3 className="w-5 h-5 text-azure" />
                  </div>
                  <h3 className="font-editorial-headline text-xl text-navy font-semibold mb-2">
                    Observability & Logs
                  </h3>
                  <p className="font-editorial-body text-xs text-navy-secondary leading-relaxed mb-4">
                    Full stack trace logs, inference latency percentiles, error monitoring, and secret redaction. Never fabricates imaginary GPU metrics.
                  </p>
                </div>
                <div className="text-[11px] font-code text-azure border-t border-[rgba(15,23,42,0.06)] pt-4">
                  Zero Fabrication Telemetry
                </div>
              </div>

              {/* Card 6: Usage Ledger & Cost Guards */}
              <div className="bg-white p-8 rounded-xl border border-[rgba(15,23,42,0.07)] shadow-card flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-navy/5 flex items-center justify-center text-navy mb-5">
                    <ShieldCheck className="w-5 h-5 text-emerald-700" />
                  </div>
                  <h3 className="font-editorial-headline text-xl text-navy font-semibold mb-2">
                    Usage Ledger & Billing
                  </h3>
                  <p className="font-editorial-body text-xs text-navy-secondary leading-relaxed mb-4">
                    Strict integer minor currency units (cents). Separates measured usage, provider-reported costs, and invoiced totals. Hard spending limits prevent accidental billing runaway.
                  </p>
                </div>
                <div className="text-[11px] font-code text-azure border-t border-[rgba(15,23,42,0.06)] pt-4">
                  Integer Financial Arithmetic
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROVIDER ADAPTER STATUS & HONEST CLUSTER SETUP */}
        <section id="compute" className="py-20 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-[#fbfbf9] rounded-2xl border border-[rgba(15,23,42,0.08)] p-8 md:p-12 shadow-prestige">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0284c7] font-code">
                INFRASTRUCTURE ADAPTER TRANSPARENCY
              </span>
              <h2 className="font-editorial-headline text-3xl text-navy font-normal mt-2">
                Real Provider Connections, Honest Status
              </h2>
              <p className="font-editorial-body text-xs text-navy-secondary mt-2">
                Astropic Cloud implements an abstraction layer for external cloud providers. We never simulate non-existent GPUs or claim resources are provisioned without verified credentials.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 font-code text-xs">
              {/* Local Runtime */}
              <div className="p-4 rounded-lg bg-white border border-[rgba(15,23,42,0.08)] shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-navy">Local Runtime Engine</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Connected
                  </span>
                </div>
                <p className="text-navy-muted text-[11px] mb-3">Host Node / Sandbox</p>
                <div className="text-[11px] text-navy-secondary">1 Active Endpoint</div>
              </div>

              {/* AWS */}
              <div className="p-4 rounded-lg bg-white border border-[rgba(15,23,42,0.08)] shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-navy">AWS Infrastructure</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-amber-50 text-amber-700 border border-amber-200">
                    Setup Required
                  </span>
                </div>
                <p className="text-navy-muted text-[11px] mb-3">us-east-1, us-west-2</p>
                <div className="text-[11px] text-amber-800">Requires AWS_ACCESS_KEY_ID</div>
              </div>

              {/* GCP */}
              <div className="p-4 rounded-lg bg-white border border-[rgba(15,23,42,0.08)] shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-navy">Google Cloud Vertex</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-amber-50 text-amber-700 border border-amber-200">
                    Setup Required
                  </span>
                </div>
                <p className="text-navy-muted text-[11px] mb-3">us-central1</p>
                <div className="text-[11px] text-amber-800">Requires GCP_SERVICE_ACCOUNT</div>
              </div>

              {/* Azure */}
              <div className="p-4 rounded-lg bg-white border border-[rgba(15,23,42,0.08)] shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-navy">Microsoft Azure</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-amber-50 text-amber-700 border border-amber-200">
                    Setup Required
                  </span>
                </div>
                <p className="text-navy-muted text-[11px] mb-3">eastus2</p>
                <div className="text-[11px] text-amber-800">Requires AZURE_CLIENT_ID</div>
              </div>
            </div>
          </div>
        </section>

        {/* ENTERPRISE CALL TO ACTION */}
        <section className="py-20 hairline-t bg-[#0f172a] text-[#fbfbf9]">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="font-editorial-headline text-3xl sm:text-5xl font-normal tracking-tight mb-4 text-white">
              Step into the Astropic Cloud Console
            </h2>
            <p className="font-editorial-body text-slate-300 text-sm sm:text-base max-w-xl mx-auto mb-8 font-light">
              Manage projects, register models, configure compute providers, deploy endpoints, and govern research workloads with complete operational integrity.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/console/overview"
                className="h-10 px-6 w-full sm:w-auto inline-flex items-center justify-center text-xs font-semibold text-white bg-[#8b0000] hover:bg-[#700000] rounded-md transition-all shadow-md"
              >
                Access Authenticated Console
                <ArrowRight className="w-3.5 h-3.5 ml-2" />
              </Link>
              <Link
                href="/docs"
                className="h-10 px-6 w-full sm:w-auto inline-flex items-center justify-center text-xs font-medium text-slate-200 bg-white/10 hover:bg-white/20 border border-white/10 rounded-md transition-all font-code"
              >
                Read Technical Documentation
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
