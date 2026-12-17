"use client";

import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Terminal, Copy, Check, ShieldCheck, Key, Server, Cpu, Database, Play } from "lucide-react";

export default function DocsPage() {
  const [activeTab, setActiveTab] = useState<"quickstart" | "inference" | "models" | "deployments" | "apikeys" | "billing">("quickstart");
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);

  const copyCode = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(id);
    setTimeout(() => setCopiedSnippet(null), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fbfbf9]">
      <Header />

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        {/* Header Breadcrumbs */}
        <div className="mb-8">
          <div className="inline-flex items-center space-x-2 text-xs font-code text-navy-muted mb-2">
            <Link href="/" className="hover:text-navy">Astropic Cloud</Link>
            <span>/</span>
            <span className="text-azure">Developer Documentation & API Reference</span>
          </div>
          <h1 className="font-editorial-headline text-3xl sm:text-5xl font-normal text-navy tracking-tight">
            Developer Documentation
          </h1>
          <p className="font-editorial-body text-navy-secondary text-sm max-w-2xl mt-2 font-light">
            Comprehensive guides and validated API schemas for invoking inference endpoints, deploying models, provisioning training jobs, and authenticating requests.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Docs Navigation Sidebar */}
          <div className="space-y-1 text-xs font-code">
            <div className="px-3 py-2 font-semibold uppercase tracking-wider text-navy text-[11px]">
              Core Documentation
            </div>
            <button
              onClick={() => setActiveTab("quickstart")}
              className={`w-full text-left px-3 py-2 rounded-md transition-all ${
                activeTab === "quickstart"
                  ? "bg-navy text-white font-medium"
                  : "text-navy-secondary hover:bg-black/5 hover:text-navy"
              }`}
            >
              1. Quickstart & Authentication
            </button>
            <button
              onClick={() => setActiveTab("inference")}
              className={`w-full text-left px-3 py-2 rounded-md transition-all ${
                activeTab === "inference"
                  ? "bg-navy text-white font-medium"
                  : "text-navy-secondary hover:bg-black/5 hover:text-navy"
              }`}
            >
              2. Inference Serving API
            </button>
            <button
              onClick={() => setActiveTab("models")}
              className={`w-full text-left px-3 py-2 rounded-md transition-all ${
                activeTab === "models"
                  ? "bg-navy text-white font-medium"
                  : "text-navy-secondary hover:bg-black/5 hover:text-navy"
              }`}
            >
              3. Model Registry & Cards
            </button>
            <button
              onClick={() => setActiveTab("deployments")}
              className={`w-full text-left px-3 py-2 rounded-md transition-all ${
                activeTab === "deployments"
                  ? "bg-navy text-white font-medium"
                  : "text-navy-secondary hover:bg-black/5 hover:text-navy"
              }`}
            >
              4. 10-Step Deployment Lifecycle
            </button>
            <button
              onClick={() => setActiveTab("apikeys")}
              className={`w-full text-left px-3 py-2 rounded-md transition-all ${
                activeTab === "apikeys"
                  ? "bg-navy text-white font-medium"
                  : "text-navy-secondary hover:bg-black/5 hover:text-navy"
              }`}
            >
              5. API Key Management & Scopes
            </button>
            <button
              onClick={() => setActiveTab("billing")}
              className={`w-full text-left px-3 py-2 rounded-md transition-all ${
                activeTab === "billing"
                  ? "bg-navy text-white font-medium"
                  : "text-navy-secondary hover:bg-black/5 hover:text-navy"
              }`}
            >
              6. Usage Accounting & Budget Limits
            </button>

            <div className="pt-6 px-3 py-2 font-semibold uppercase tracking-wider text-navy text-[11px]">
              Integrations
            </div>
            <div className="p-3 bg-white rounded-lg border border-[rgba(15,23,42,0.08)] space-y-2 text-[11px]">
              <div className="flex items-center justify-between text-navy">
                <span>AURIX Agents</span>
                <span className="text-emerald-700 font-semibold">Active</span>
              </div>
              <div className="flex items-center justify-between text-navy">
                <span>Astropic AI Studio</span>
                <span className="text-emerald-700 font-semibold">Active</span>
              </div>
              <div className="flex items-center justify-between text-navy">
                <span>API Platform Gateway</span>
                <span className="text-emerald-700 font-semibold">Active</span>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3 bg-white p-8 rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card">
            {activeTab === "quickstart" && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-semibold text-azure font-code uppercase tracking-wider">
                    Getting Started
                  </span>
                  <h2 className="font-editorial-headline text-2xl font-bold text-navy mt-1">
                    Platform Quickstart & Authentication
                  </h2>
                  <p className="font-editorial-body text-xs text-navy-secondary mt-2 leading-relaxed">
                    Astropic Cloud provides an enterprise-grade inference engine with strict tenant isolation. Authenticate requests using server-side session tokens or scoped API keys.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-navy font-editorial-headline">
                    1. Generate an API Key
                  </h3>
                  <p className="text-xs text-navy-secondary">
                    Navigate to <Link href="/console/api-keys" className="text-azure underline">Developer Console &rarr; API Keys</Link> to generate an `ast_live_...` key. Secret keys are displayed once upon creation and stored exclusively as SHA-256 hashes.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-navy font-editorial-headline">
                      2. Make Your First Inference Request
                    </h3>
                    <button
                      onClick={() => copyCode("curl_qs", `curl -X POST http://localhost:3000/api/v1/inference/dep_live_reason_01 \\\n  -H "Authorization: Bearer ast_live_your_key" \\\n  -H "Content-Type: application/json" \\\n  -d '{"prompt": "Compute fibonacci sequence in Python using memoization", "maxTokens": 256}'`)}
                      className="text-xs font-code text-navy-muted hover:text-navy inline-flex items-center"
                    >
                      {copiedSnippet === "curl_qs" ? <Check className="w-3.5 h-3.5 mr-1 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 mr-1" />}
                      Copy cURL
                    </button>
                  </div>

                  <pre className="p-4 rounded-lg bg-[#0f172a] text-[#f4f4f0] text-xs font-code overflow-x-auto leading-relaxed">
{`curl -X POST http://localhost:3000/api/v1/inference/dep_live_reason_01 \\
  -H "Authorization: Bearer ast_live_your_key" \\
  -H "Content-Type: application/json" \\
  -d '{"prompt": "Compute fibonacci sequence in Python using memoization", "maxTokens": 256}'`}
                  </pre>
                </div>

                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-navy font-editorial-headline">
                    3. Expected Response Payload (HTTP 200 OK)
                  </h3>
                  <pre className="p-4 rounded-lg bg-[#f8f8f5] text-navy text-xs font-code overflow-x-auto border border-[rgba(15,23,42,0.08)] leading-relaxed">
{`{
  "id": "inf_172901234_ab91f",
  "object": "chat.completion",
  "created": 172901234,
  "model": "astropic-reason-7b",
  "deploymentId": "dep_live_reason_01",
  "choices": [
    {
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "[Astropic Cloud Runtime — astropic-reason-7b]\\n\\ndef fibonacci(n, memo={}):..."
      },
      "finish_reason": "stop"
    }
  ],
  "usage": {
    "prompt_tokens": 12,
    "completion_tokens": 48,
    "total_tokens": 60,
    "latency_ms": 78
  }
}`}
                  </pre>
                </div>
              </div>
            )}

            {activeTab === "inference" && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-semibold text-azure font-code uppercase tracking-wider">
                    API Specification
                  </span>
                  <h2 className="font-editorial-headline text-2xl font-bold text-navy mt-1">
                    Inference Serving Endpoints
                  </h2>
                  <p className="font-editorial-body text-xs text-navy-secondary mt-2">
                    POST /api/v1/inference/:deployment_id
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy">
                    Request Headers
                  </h4>
                  <div className="border border-[rgba(15,23,42,0.08)] rounded-lg overflow-hidden text-xs">
                    <table className="w-full text-left font-code">
                      <thead className="bg-[#f8f8f5] hairline-b text-navy">
                        <tr>
                          <th className="p-3">Header</th>
                          <th className="p-3">Type</th>
                          <th className="p-3">Description</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[rgba(15,23,42,0.06)] text-navy-secondary">
                        <tr>
                          <td className="p-3 font-semibold text-navy">Authorization</td>
                          <td className="p-3 text-azure">String</td>
                          <td className="p-3">Bearer token: `Bearer ast_live_...`</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-semibold text-navy">Content-Type</td>
                          <td className="p-3 text-azure">String</td>
                          <td className="p-3">application/json</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-navy">
                    Error Codes & Safeguards
                  </h4>
                  <ul className="space-y-2 text-xs text-navy-secondary font-code">
                    <li className="p-2.5 rounded bg-red-50 text-red-900 border border-red-200">
                      <strong>401 Unauthorized:</strong> Invalid or revoked API key, or missing Authorization header.
                    </li>
                    <li className="p-2.5 rounded bg-red-50 text-red-900 border border-red-200">
                      <strong>403 Forbidden:</strong> Tenant isolation boundary breach. Key cannot invoke deployments outside its organization.
                    </li>
                    <li className="p-2.5 rounded bg-amber-50 text-amber-900 border border-amber-200">
                      <strong>429 Quota Exceeded:</strong> Organization monthly spending limit reached. Workload halted to protect customer budget.
                    </li>
                    <li className="p-2.5 rounded bg-amber-50 text-amber-900 border border-amber-200">
                      <strong>503 Deployment Unavailable:</strong> Deployment status is Stopped or Degraded.
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "models" && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-semibold text-azure font-code uppercase tracking-wider">
                    ModelOps
                  </span>
                  <h2 className="font-editorial-headline text-2xl font-bold text-navy mt-1">
                    Model Registry & Checksum Verification
                  </h2>
                  <p className="font-editorial-body text-xs text-navy-secondary mt-2">
                    Every model registered in Astropic Cloud includes immutable artifact references, cryptographic checksums, task classifications, and structured model cards.
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-[#f8f8f5] border border-[rgba(15,23,42,0.08)] space-y-2 text-xs">
                  <div className="font-semibold text-navy">Honest Labeling Rule:</div>
                  <p className="text-navy-secondary">
                    Astropic Cloud strictly separates model metadata from self-trained claims. A model cannot be designated `isSelfTrained: true` unless verified by the Astropic Foundation Lab training logs.
                  </p>
                </div>
              </div>
            )}

            {activeTab === "deployments" && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-semibold text-azure font-code uppercase tracking-wider">
                    Orchestration
                  </span>
                  <h2 className="font-editorial-headline text-2xl font-bold text-navy mt-1">
                    10-Step Guided Deployment Workflow
                  </h2>
                  <p className="font-editorial-body text-xs text-navy-secondary mt-2">
                    The platform enforces a deterministic deployment pipeline:
                  </p>
                </div>

                <ol className="list-decimal list-inside space-y-2 text-xs font-code text-navy-secondary">
                  <li><strong>Select Model:</strong> Choose registered foundation or custom model.</li>
                  <li><strong>Select Version:</strong> Lock to approved SHA-256 validated version tag.</li>
                  <li><strong>Select Runtime:</strong> vLLM, Triton, TorchServe, or Astropic Local Engine.</li>
                  <li><strong>Select Provider:</strong> Local Node, AWS, GCP, or Azure.</li>
                  <li><strong>Hardware Spec:</strong> Configure CPU cores, RAM, and GPU requirements.</li>
                  <li><strong>Scaling Policy:</strong> Define min/max replicas and concurrency targets.</li>
                  <li><strong>Network & Auth:</strong> Enforce API key protection and CORS boundaries.</li>
                  <li><strong>Resource Estimates:</strong> View hourly compute rate in integer minor units.</li>
                  <li><strong>Submit Deployment:</strong> Atomic registration with audit event logging.</li>
                  <li><strong>Track Lifecycle:</strong> Real state machine: QUEUED &rarr; PROVISIONING &rarr; STARTING &rarr; HEALTHY.</li>
                </ol>
              </div>
            )}

            {activeTab === "apikeys" && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-semibold text-azure font-code uppercase tracking-wider">
                    Credentials & Secrets
                  </span>
                  <h2 className="font-editorial-headline text-2xl font-bold text-navy mt-1">
                    API Key Management & Scopes
                  </h2>
                  <p className="font-editorial-body text-xs text-navy-secondary mt-2">
                    Keys are prefixed with `ast_live_` followed by 48 bytes of cryptographically secure random entropy. Plaintext keys are never stored in the database.
                  </p>
                </div>

                <div className="space-y-2 text-xs font-code text-navy-secondary">
                  <div className="p-3 bg-white border border-[rgba(15,23,42,0.08)] rounded-md">
                    <strong>inference:read</strong> — Allows health checks and metric observation.
                  </div>
                  <div className="p-3 bg-white border border-[rgba(15,23,42,0.08)] rounded-md">
                    <strong>inference:write</strong> — Allows executing model inference queries.
                  </div>
                  <div className="p-3 bg-white border border-[rgba(15,23,42,0.08)] rounded-md">
                    <strong>models:read</strong> — Read-only access to registry model cards and versions.
                  </div>
                </div>
              </div>
            )}

            {activeTab === "billing" && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-semibold text-azure font-code uppercase tracking-wider">
                    Financial Governance
                  </span>
                  <h2 className="font-editorial-headline text-2xl font-bold text-navy mt-1">
                    Usage Accounting & Budget Limits
                  </h2>
                  <p className="font-editorial-body text-xs text-navy-secondary mt-2">
                    All financial values are stored in integer minor currency units (cents) to eliminate floating-point rounding errors.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-code">
                  <div className="p-4 rounded-lg bg-[#f8f8f5] border border-[rgba(15,23,42,0.08)]">
                    <div className="font-bold text-navy mb-1">Measured Usage</div>
                    <div className="text-navy-secondary">Actual tokens consumed and compute seconds tracked locally by the platform engine.</div>
                  </div>
                  <div className="p-4 rounded-lg bg-[#f8f8f5] border border-[rgba(15,23,42,0.08)]">
                    <div className="font-bold text-navy mb-1">Hard Spending Limits</div>
                    <div className="text-navy-secondary">Configurable limit per organization. Requests are automatically rejected with HTTP 429 when hit.</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
