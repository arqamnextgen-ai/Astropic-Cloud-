"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Layers, Plus, ShieldCheck, CheckCircle2, FileText, ArrowRight, X, AlertTriangle } from "lucide-react";
import { Model, TaskCategory } from "@/lib/types";

export default function ModelRegistryPage() {
  const [models, setModels] = useState<Model[]>([]);
  const [loading, setLoading] = useState(true);
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState<Model | null>(null);

  const [form, setForm] = useState({
    name: "",
    family: "Astropic-Foundation",
    taskType: "Text generation" as TaskCategory,
    license: "Apache-2.0",
    description: "",
    isSelfTrained: false,
    initialVersion: "v1.0.0",
    framework: "vLLM",
    artifactReference: "",
  });

  const loadModels = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/models");
      const data = await res.json();
      if (data.models) {
        setModels(data.models);
        if (!selectedModel && data.models.length > 0) {
          setSelectedModel(data.models[0]);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadModels();
  }, []);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/v1/models", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          family: form.family,
          taskType: form.taskType,
          license: form.license,
          description: form.description,
          isSelfTrained: form.isSelfTrained,
          initialVersion: {
            version: form.initialVersion,
            framework: form.framework,
            artifactReference: form.artifactReference || `s3://astropic-weights/${form.name.toLowerCase()}/v1.0.0/`,
            artifactSizeBytes: 4200000000,
          },
        }),
      });

      if (res.ok) {
        setRegisterModalOpen(false);
        setForm({
          name: "",
          family: "Astropic-Foundation",
          taskType: "Text generation",
          license: "Apache-2.0",
          description: "",
          isSelfTrained: false,
          initialVersion: "v1.0.0",
          framework: "vLLM",
          artifactReference: "",
        });
        loadModels();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-code text-azure font-semibold uppercase tracking-wider">
            Model Governance
          </div>
          <h1 className="font-editorial-headline text-2xl sm:text-3xl font-bold text-navy mt-1">
            ModelOps Registry & Cards
          </h1>
          <p className="font-editorial-body text-xs text-navy-secondary mt-1">
            Cryptographically verified model weights, approved runtime tags, and transparent artifact lineage.
          </p>
        </div>

        <button
          onClick={() => setRegisterModalOpen(true)}
          className="h-9 px-4 inline-flex items-center text-xs font-semibold text-white bg-[#8b0000] hover:bg-[#700000] rounded-md transition-all shadow-sm font-code"
        >
          <Plus className="w-4 h-4 mr-1.5" />
          Register New Model
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Model List (Left) */}
        <div className="space-y-3">
          {loading ? (
            <div className="p-8 text-center text-xs text-navy-muted font-code">Loading models...</div>
          ) : (
            models.map((m) => (
              <div
                key={m.id}
                onClick={() => setSelectedModel(m)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedModel?.id === m.id
                    ? "bg-white border-azure shadow-card ring-1 ring-azure/20"
                    : "bg-white/80 border-[rgba(15,23,42,0.08)] hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-navy text-sm font-editorial-headline">{m.name}</h3>
                  <span className="text-[10px] uppercase font-code px-2 py-0.5 rounded bg-azure-subtle text-azure border border-azure-border">
                    {m.taskType}
                  </span>
                </div>
                <p className="text-xs text-navy-secondary line-clamp-2 mt-2 font-editorial-body">
                  {m.description}
                </p>
                <div className="mt-3 pt-3 border-t border-[rgba(15,23,42,0.06)] flex items-center justify-between text-[11px] font-code text-navy-muted">
                  <span>{m.versions.length} approved version(s)</span>
                  <span className={m.isSelfTrained ? "text-emerald-700" : "text-navy-muted"}>
                    {m.isSelfTrained ? "Self-Trained" : "External Foundation"}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Selected Model Detail & Model Card (Right 2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card p-6 space-y-6">
          {selectedModel ? (
            <div className="space-y-6">
              <div className="flex items-start justify-between border-b border-[rgba(15,23,42,0.08)] pb-4">
                <div>
                  <div className="text-xs font-code text-azure uppercase">{selectedModel.family}</div>
                  <h2 className="font-editorial-headline text-2xl font-bold text-navy mt-1">
                    {selectedModel.name}
                  </h2>
                  <div className="flex items-center space-x-3 text-xs font-code text-navy-muted mt-1.5">
                    <span>License: {selectedModel.license}</span>
                    <span>•</span>
                    <span>Task: {selectedModel.taskType}</span>
                  </div>
                </div>

                <Link
                  href="/console/deployments"
                  className="h-8 px-3.5 inline-flex items-center text-xs font-semibold text-white bg-navy hover:bg-[#8b0000] rounded-md font-code shadow-sm"
                >
                  Deploy Model
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </Link>
              </div>

              {/* Version History Table */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy font-code">
                  Approved Versions & Artifact Integrity
                </h4>
                <div className="border border-[rgba(15,23,42,0.08)] rounded-lg overflow-hidden text-xs font-code">
                  <table className="w-full text-left">
                    <thead className="bg-[#f8f8f5] hairline-b text-navy">
                      <tr>
                        <th className="p-3">Version</th>
                        <th className="p-3">Framework</th>
                        <th className="p-3">Artifact Storage Ref</th>
                        <th className="p-3">SHA-256 Checksum</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[rgba(15,23,42,0.06)] text-navy-secondary">
                      {selectedModel.versions.map((v) => (
                        <tr key={v.id}>
                          <td className="p-3 font-semibold text-navy">{v.version}</td>
                          <td className="p-3 text-azure">{v.framework}</td>
                          <td className="p-3 text-[11px] truncate max-w-[140px]">{v.artifactReference}</td>
                          <td className="p-3 text-[10px] text-navy-muted font-mono truncate max-w-[120px]">
                            {v.checksumSha256.slice(0, 16)}...
                          </td>
                          <td className="p-3">
                            <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200">
                              Verified
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Model Card Section */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy font-code flex items-center space-x-1.5">
                  <FileText className="w-3.5 h-3.5 text-navy" />
                  <span>Model Card Specification</span>
                </h4>
                <div className="p-4 rounded-lg bg-[#f8f8f5] border border-[rgba(15,23,42,0.08)] text-xs text-navy-secondary font-code whitespace-pre-wrap leading-relaxed">
                  {selectedModel.versions[0]?.modelCard || "No model card provided."}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center p-8 text-navy-muted text-xs font-code">Select a model to view card</div>
          )}
        </div>
      </div>

      {/* Register Model Modal */}
      {registerModalOpen && (
        <div className="fixed inset-0 z-50 bg-navy/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-[rgba(15,23,42,0.12)] shadow-floating max-w-lg w-full overflow-hidden">
            <div className="px-6 py-4 hairline-b bg-[#f8f8f5] flex items-center justify-between">
              <h3 className="font-editorial-headline text-lg font-bold text-navy">
                Register New Model in Registry
              </h3>
              <button onClick={() => setRegisterModalOpen(false)}>
                <X className="w-5 h-5 text-navy-muted" />
              </button>
            </div>

            <form onSubmit={handleRegister} className="p-6 space-y-4 text-xs font-code">
              <div>
                <label className="block text-navy font-semibold mb-1">Model Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Astropic-Code-14B"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-navy font-semibold mb-1">Task Category</label>
                  <select
                    value={form.taskType}
                    onChange={(e) => setForm({ ...form, taskType: e.target.value as TaskCategory })}
                    className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                  >
                    <option value="Text generation">Text generation</option>
                    <option value="Embeddings">Embeddings</option>
                    <option value="Classification">Classification</option>
                    <option value="Vision">Vision</option>
                  </select>
                </div>
                <div>
                  <label className="block text-navy font-semibold mb-1">License</label>
                  <input
                    type="text"
                    value={form.license}
                    onChange={(e) => setForm({ ...form, license: e.target.value })}
                    className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-navy font-semibold mb-1">Description</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                  placeholder="Architecture summary, parameter count, target workload..."
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3 hairline-t">
                <button
                  type="button"
                  onClick={() => setRegisterModalOpen(false)}
                  className="px-4 py-2 rounded border border-[rgba(15,23,42,0.12)] text-navy"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-[#8b0000] text-white font-semibold hover:bg-[#700000]"
                >
                  Register Model
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
