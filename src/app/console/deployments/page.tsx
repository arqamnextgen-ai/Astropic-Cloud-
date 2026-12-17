"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Rocket,
  Plus,
  Play,
  Square,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Clock,
  Terminal,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  X,
  RefreshCw
} from "lucide-react";
import { Deployment, Model, ProviderType } from "@/lib/types";

export default function DeploymentsPage() {
  const [deployments, setDeployments] = useState<Deployment[]>([]);
  const [models, setModels] = useState<Model[]>([]);
  const [loading, setLoading] = useState(true);
  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // 10-Step Wizard State
  const [depForm, setDepForm] = useState({
    name: "astropic-production-endpoint-01",
    projectId: "proj_core_foundation",
    modelId: "",
    modelVersionId: "",
    runtime: "Astropic-Local-Runtime",
    provider: "local" as ProviderType,
    region: "local-node",
    cpuCores: 4,
    memoryGb: 16,
    gpuType: "NVIDIA RTX 4090 (Emulated/Local)",
    gpuCount: 1,
    minReplicas: 1,
    maxReplicas: 3,
    targetConcurrency: 16,
    apiKeyProtected: true,
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const [depRes, modRes] = await Promise.all([
        fetch("/api/v1/deployments"),
        fetch("/api/v1/models"),
      ]);
      const depData = await depRes.json();
      const modData = await modRes.json();
      if (depData.deployments) setDeployments(depData.deployments);
      if (modData.models) {
        setModels(modData.models);
        if (modData.models.length > 0 && !depForm.modelId) {
          setDepForm((prev) => ({
            ...prev,
            modelId: modData.models[0].id,
            modelVersionId: modData.models[0].versions[0]?.id || "",
          }));
        }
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

  const handleAction = async (id: string, action: "start" | "stop") => {
    try {
      const res = await fetch(`/api/v1/deployments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      if (res.ok) {
        loadData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to deprovision ${name}? This action is irreversible.`)) return;
    try {
      const res = await fetch(`/api/v1/deployments/${id}`, { method: "DELETE" });
      if (res.ok) {
        loadData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeploySubmit = async () => {
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/v1/deployments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: depForm.name,
          projectId: depForm.projectId,
          modelId: depForm.modelId,
          modelVersionId: depForm.modelVersionId,
          runtime: depForm.runtime,
          provider: depForm.provider,
          region: depForm.region,
          computeSpec: {
            cpuCores: depForm.cpuCores,
            memoryGb: depForm.memoryGb,
            gpuType: depForm.gpuType,
            gpuCount: depForm.gpuCount,
          },
          scalingPolicy: {
            minReplicas: depForm.minReplicas,
            maxReplicas: depForm.maxReplicas,
            targetConcurrency: depForm.targetConcurrency,
          },
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.details || data.error || "Deployment failed");
        return;
      }

      setWizardOpen(false);
      setWizardStep(1);
      loadData();
    } catch (err) {
      setErrorMsg("Failed to dispatch deployment request");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-code text-azure font-semibold uppercase tracking-wider">
            ModelOps & Serving
          </div>
          <h1 className="font-editorial-headline text-2xl sm:text-3xl font-bold text-navy mt-1">
            Inference Endpoints & Deployments
          </h1>
          <p className="font-editorial-body text-xs text-navy-secondary mt-1">
            Provision, monitor, and scale live AI model endpoints with deterministic lifecycle management.
          </p>
        </div>

        <button
          onClick={() => {
            setWizardOpen(true);
            setWizardStep(1);
            setErrorMsg(null);
          }}
          className="h-9 px-4 inline-flex items-center text-xs font-semibold text-white bg-[#8b0000] hover:bg-[#700000] rounded-md transition-all shadow-sm font-code"
        >
          <Plus className="w-4 h-4 mr-1.5" />
          Deploy New Model (10-Step Wizard)
        </button>
      </div>

      {/* Deployments Table */}
      <div className="bg-white rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-xs text-navy-muted font-code">Loading deployments...</div>
        ) : deployments.length === 0 ? (
          <div className="p-12 text-center text-xs text-navy-secondary space-y-3">
            <Rocket className="w-8 h-8 text-navy-light mx-auto" />
            <div className="font-semibold text-navy">No deployments yet</div>
            <p>Provision your first model endpoint using the guided 10-step wizard.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left font-code text-xs">
              <thead className="bg-[#f8f8f5] hairline-b text-navy font-semibold">
                <tr>
                  <th className="p-3.5">Deployment Name</th>
                  <th className="p-3.5">Model / Version</th>
                  <th className="p-3.5">Provider / Region</th>
                  <th className="p-3.5">Compute Spec</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">Telemetry</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(15,23,42,0.06)] text-navy-secondary">
                {deployments.map((d) => (
                  <tr key={d.id} className="hover:bg-black/[0.02]">
                    <td className="p-3.5">
                      <div className="font-semibold text-navy">{d.name}</div>
                      <div className="text-[10px] text-azure mt-0.5">{d.endpointUrl}</div>
                    </td>
                    <td className="p-3.5">
                      <div className="text-navy">{d.modelId}</div>
                      <div className="text-[10px] text-navy-muted">{d.modelVersionId}</div>
                    </td>
                    <td className="p-3.5">
                      <span className="uppercase text-[11px] font-semibold text-navy">{d.provider}</span>
                      <div className="text-[10px] text-navy-muted">{d.region}</div>
                    </td>
                    <td className="p-3.5 text-[11px]">
                      <div>{d.computeSpec?.cpuCores} vCPU • {d.computeSpec?.memoryGb}GB RAM</div>
                      <div className="text-navy-muted text-[10px]">{d.computeSpec?.gpuType}</div>
                    </td>
                    <td className="p-3.5">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold ${
                        d.status === "Healthy"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : d.status === "Stopped"
                          ? "bg-slate-100 text-slate-700 border border-slate-300"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                          d.status === "Healthy" ? "bg-emerald-500" : d.status === "Stopped" ? "bg-slate-400" : "bg-amber-500 animate-pulse"
                        }`}></span>
                        {d.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-[11px]">
                      <div>{d.metrics?.requestsTotal || 0} reqs</div>
                      <div className="text-navy-muted text-[10px]">{d.metrics?.avgLatencyMs || 0}ms avg</div>
                    </td>
                    <td className="p-3.5 text-right space-x-2">
                      {d.status === "Healthy" ? (
                        <button
                          onClick={() => handleAction(d.id, "stop")}
                          className="p-1.5 rounded hover:bg-black/5 text-navy-muted hover:text-amber-700"
                          title="Stop Deployment"
                        >
                          <Square className="w-3.5 h-3.5 fill-current" />
                        </button>
                      ) : (
                        <button
                          onClick={() => handleAction(d.id, "start")}
                          className="p-1.5 rounded hover:bg-black/5 text-navy-muted hover:text-emerald-700"
                          title="Start Deployment"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                        </button>
                      )}
                      <Link
                        href="/console/playground"
                        className="p-1.5 rounded hover:bg-black/5 text-navy-muted hover:text-azure inline-flex"
                        title="Query Endpoint"
                      >
                        <Terminal className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        onClick={() => handleDelete(d.id, d.name)}
                        className="p-1.5 rounded hover:bg-black/5 text-navy-muted hover:text-red-700"
                        title="Deprovision"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 10-Step Guided Deployment Wizard Modal */}
      {wizardOpen && (
        <div className="fixed inset-0 z-50 bg-navy/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-[rgba(15,23,42,0.12)] shadow-floating max-w-2xl w-full overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="px-6 py-4 hairline-b bg-[#f8f8f5] flex items-center justify-between">
              <div>
                <span className="text-[10px] font-code font-bold uppercase tracking-wider text-crimson">
                  Step {wizardStep} of 10 • Deployment Orchestrator
                </span>
                <h3 className="font-editorial-headline text-lg font-bold text-navy">
                  {wizardStep === 1 && "Step 1: Select Model"}
                  {wizardStep === 2 && "Step 2: Select Model Version"}
                  {wizardStep === 3 && "Step 3: Select Compatible Runtime"}
                  {wizardStep === 4 && "Step 4: Select Compute Provider"}
                  {wizardStep === 5 && "Step 5: Configure Hardware & GPU Spec"}
                  {wizardStep === 6 && "Step 6: Configure Region & Scaling Policy"}
                  {wizardStep === 7 && "Step 7: Network & Authentication"}
                  {wizardStep === 8 && "Step 8: Review Resource Estimates"}
                  {wizardStep === 9 && "Step 9: Confirm & Submit Deployment"}
                  {wizardStep === 10 && "Step 10: Lifecycle Tracking"}
                </h3>
              </div>
              <button
                onClick={() => setWizardOpen(false)}
                className="p-1 rounded text-navy-muted hover:text-navy"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-4 flex-grow text-xs font-code">
              {errorMsg && (
                <div className="p-3 rounded-lg bg-red-50 text-red-900 border border-red-200 flex items-start space-x-2">
                  <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">Provider Provisioning Blocked</div>
                    <div className="text-[11px] mt-0.5">{errorMsg}</div>
                  </div>
                </div>
              )}

              {/* Step 1: Model */}
              {wizardStep === 1 && (
                <div className="space-y-3">
                  <label className="block text-navy font-semibold">Select Model from Registry</label>
                  <div className="space-y-2">
                    {models.map((m) => (
                      <div
                        key={m.id}
                        onClick={() => {
                          setDepForm({
                            ...depForm,
                            modelId: m.id,
                            modelVersionId: m.versions[0]?.id || "",
                          });
                        }}
                        className={`p-3.5 rounded-lg border cursor-pointer transition-all ${
                          depForm.modelId === m.id
                            ? "border-azure bg-azure-subtle/30 text-navy font-semibold"
                            : "border-[rgba(15,23,42,0.1)] hover:bg-[#fbfbf9]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{m.name}</span>
                          <span className="text-[10px] text-azure uppercase">{m.taskType}</span>
                        </div>
                        <div className="text-[11px] text-navy-secondary font-normal font-sans mt-1">
                          {m.description}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Version */}
              {wizardStep === 2 && (
                <div className="space-y-3">
                  <label className="block text-navy font-semibold">Select Approved Model Version</label>
                  {models.find((m) => m.id === depForm.modelId)?.versions.map((v) => (
                    <div
                      key={v.id}
                      onClick={() => setDepForm({ ...depForm, modelVersionId: v.id })}
                      className={`p-3.5 rounded-lg border cursor-pointer transition-all ${
                        depForm.modelVersionId === v.id
                          ? "border-azure bg-azure-subtle/30 text-navy font-semibold"
                          : "border-[rgba(15,23,42,0.1)]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>Version: {v.version}</span>
                        <span className="text-emerald-700 text-[10px] font-bold">Approved</span>
                      </div>
                      <div className="text-[10px] text-navy-muted mt-1 truncate">
                        Artifact: {v.artifactReference}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Step 3: Runtime */}
              {wizardStep === 3 && (
                <div className="space-y-3">
                  <label className="block text-navy font-semibold">Select Compatible Serving Runtime</label>
                  {["Astropic-Local-Runtime", "vLLM-Engine", "Triton-Inference", "TorchServe"].map((rt) => (
                    <div
                      key={rt}
                      onClick={() => setDepForm({ ...depForm, runtime: rt })}
                      className={`p-3.5 rounded-lg border cursor-pointer transition-all ${
                        depForm.runtime === rt
                          ? "border-azure bg-azure-subtle/30 text-navy font-semibold"
                          : "border-[rgba(15,23,42,0.1)]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{rt}</span>
                        {rt === "Astropic-Local-Runtime" && (
                          <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                            Available Now (Sandbox)
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Step 4: Provider */}
              {wizardStep === 4 && (
                <div className="space-y-3">
                  <label className="block text-navy font-semibold">Select Infrastructure Provider</label>
                  {[
                    { id: "local", name: "Astropic Local Engine Runtime", note: "Active node sandbox" },
                    { id: "aws", name: "Amazon Web Services (AWS)", note: "Requires AWS_ACCESS_KEY_ID" },
                    { id: "gcp", name: "Google Cloud Platform (GCP)", note: "Requires GCP_SERVICE_ACCOUNT_KEY" },
                    { id: "azure", name: "Microsoft Azure", note: "Requires AZURE_CLIENT_ID" },
                  ].map((p) => (
                    <div
                      key={p.id}
                      onClick={() => setDepForm({ ...depForm, provider: p.id as ProviderType })}
                      className={`p-3.5 rounded-lg border cursor-pointer transition-all ${
                        depForm.provider === p.id
                          ? "border-azure bg-azure-subtle/30 text-navy font-semibold"
                          : "border-[rgba(15,23,42,0.1)]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{p.name}</span>
                        {p.id === "local" ? (
                          <span className="text-emerald-700 text-[10px] font-bold">Online</span>
                        ) : (
                          <span className="text-amber-800 text-[10px]">Credential Required</span>
                        )}
                      </div>
                      <div className="text-[11px] text-navy-muted font-sans mt-0.5">{p.note}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Step 5: Hardware */}
              {wizardStep === 5 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-navy font-semibold mb-1">Deployment Name</label>
                    <input
                      type="text"
                      value={depForm.name}
                      onChange={(e) => setDepForm({ ...depForm, name: e.target.value })}
                      className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-navy font-semibold mb-1">CPU Cores</label>
                      <input
                        type="number"
                        value={depForm.cpuCores}
                        onChange={(e) => setDepForm({ ...depForm, cpuCores: parseInt(e.target.value) || 2 })}
                        className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                      />
                    </div>
                    <div>
                      <label className="block text-navy font-semibold mb-1">RAM (GB)</label>
                      <input
                        type="number"
                        value={depForm.memoryGb}
                        onChange={(e) => setDepForm({ ...depForm, memoryGb: parseInt(e.target.value) || 8 })}
                        className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 6: Scaling */}
              {wizardStep === 6 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-navy font-semibold mb-1">Min Replicas</label>
                      <input
                        type="number"
                        value={depForm.minReplicas}
                        onChange={(e) => setDepForm({ ...depForm, minReplicas: parseInt(e.target.value) || 1 })}
                        className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                      />
                    </div>
                    <div>
                      <label className="block text-navy font-semibold mb-1">Max Replicas</label>
                      <input
                        type="number"
                        value={depForm.maxReplicas}
                        onChange={(e) => setDepForm({ ...depForm, maxReplicas: parseInt(e.target.value) || 1 })}
                        className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                      />
                    </div>
                    <div>
                      <label className="block text-navy font-semibold mb-1">Concurrency</label>
                      <input
                        type="number"
                        value={depForm.targetConcurrency}
                        onChange={(e) => setDepForm({ ...depForm, targetConcurrency: parseInt(e.target.value) || 8 })}
                        className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 7: Auth */}
              {wizardStep === 7 && (
                <div className="space-y-3">
                  <label className="block text-navy font-semibold">Authentication & Access Control</label>
                  <div className="p-3.5 rounded-lg border border-[rgba(15,23,42,0.1)] bg-[#fbfbf9] space-y-2">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={depForm.apiKeyProtected}
                        onChange={(e) => setDepForm({ ...depForm, apiKeyProtected: e.target.checked })}
                        className="rounded"
                      />
                      <span className="font-semibold text-navy">Require Scoped Bearer API Key</span>
                    </div>
                    <p className="text-[11px] text-navy-secondary font-sans leading-relaxed">
                      All requests to this endpoint will require a verified `ast_live_...` key belonging to this organization.
                    </p>
                  </div>
                </div>
              )}

              {/* Step 8: Estimates */}
              {wizardStep === 8 && (
                <div className="space-y-3">
                  <label className="block text-navy font-semibold">Review Estimated Compute Costs</label>
                  <div className="p-4 rounded-lg bg-[#f8f8f5] border border-[rgba(15,23,42,0.08)] space-y-2">
                    <div className="flex justify-between">
                      <span className="text-navy-muted">Provider:</span>
                      <span className="font-semibold text-navy uppercase">{depForm.provider}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-navy-muted">Hardware:</span>
                      <span className="font-semibold text-navy">{depForm.cpuCores} vCPU / {depForm.memoryGb}GB RAM</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-[rgba(15,23,42,0.06)]">
                      <span className="text-navy-muted">Estimated Hourly Rate:</span>
                      <span className="font-bold text-navy">$0.18 / hr (Local Sandbox: $0.00)</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 9: Review & Submit */}
              {wizardStep === 9 && (
                <div className="space-y-3">
                  <label className="block text-navy font-semibold">Final Review & Confirmation</label>
                  <div className="p-4 rounded-lg border border-[rgba(15,23,42,0.1)] space-y-2">
                    <div><strong>Endpoint Name:</strong> {depForm.name}</div>
                    <div><strong>Model ID:</strong> {depForm.modelId}</div>
                    <div><strong>Runtime:</strong> {depForm.runtime}</div>
                    <div><strong>Provider:</strong> {depForm.provider}</div>
                  </div>
                  <p className="text-[11px] text-navy-secondary font-sans">
                    Clicking "Submit Deployment" will register this endpoint and initiate the provisioning sequence.
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer Controls */}
            <div className="px-6 py-3.5 hairline-t bg-[#f8f8f5] flex items-center justify-between">
              <button
                onClick={() => setWizardStep((prev) => Math.max(1, prev - 1))}
                disabled={wizardStep === 1 || submitting}
                className="h-8 px-3 rounded border border-[rgba(15,23,42,0.12)] bg-white text-navy disabled:opacity-40 font-code text-xs"
              >
                Back
              </button>

              {wizardStep < 9 ? (
                <button
                  onClick={() => setWizardStep((prev) => prev + 1)}
                  className="h-8 px-4 rounded bg-navy text-white font-code text-xs font-semibold hover:bg-[#8b0000]"
                >
                  Next Step &rarr;
                </button>
              ) : (
                <button
                  onClick={handleDeploySubmit}
                  disabled={submitting}
                  className="h-8 px-4 rounded bg-[#8b0000] text-white font-code text-xs font-semibold hover:bg-[#700000] shadow-sm"
                >
                  {submitting ? "Provisioning..." : "Submit Deployment"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
