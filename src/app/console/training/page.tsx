"use client";

import React, { useState, useEffect } from "react";
import { GitBranch, Plus, Play, CheckCircle2, Clock, Terminal, X, AlertCircle } from "lucide-react";
import { TrainingJob } from "@/lib/types";

export default function TrainingJobsPage() {
  const [jobs, setJobs] = useState<TrainingJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<TrainingJob | null>(null);

  const [form, setForm] = useState({
    name: "finetune-alpaca-reasoning-run-02",
    modelSource: "Astropic-Reason-7B (v1.0.0)",
    datasetId: "ds_eval_dataset_01",
    framework: "PyTorch DDP" as const,
    gpuType: "NVIDIA A100-SXM4-80GB",
    gpuCount: 2,
    lr: "0.00002",
    batchSize: "16",
    epochs: "3",
    budgetLimit: "50.00",
  });

  const loadJobs = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/training-jobs");
      const data = await res.json();
      if (data.jobs) {
        setJobs(data.jobs);
        if (!selectedJob && data.jobs.length > 0) {
          setSelectedJob(data.jobs[0]);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/v1/training-jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          projectId: "proj_core_foundation",
          modelSource: form.modelSource,
          datasetId: form.datasetId,
          framework: form.framework,
          hardware: {
            gpuType: form.gpuType,
            gpuCount: Number(form.gpuCount),
            cpuCores: 16,
            ramGb: 64,
          },
          hyperparameters: {
            lr: parseFloat(form.lr),
            batch_size: parseInt(form.batchSize),
            epochs: parseInt(form.epochs),
          },
          budgetLimitMinorUnits: Math.round(parseFloat(form.budgetLimit) * 100),
        }),
      });
      if (res.ok) {
        setModalOpen(false);
        loadJobs();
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
            Compute Workloads
          </div>
          <h1 className="font-editorial-headline text-2xl sm:text-3xl font-bold text-navy mt-1">
            Training & Fine-Tuning Jobs
          </h1>
          <p className="font-editorial-body text-xs text-navy-secondary mt-1">
            Distributed model training pipelines with strict timeout enforcement and budget limits.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="h-9 px-4 inline-flex items-center text-xs font-semibold text-white bg-[#8b0000] hover:bg-[#700000] rounded-md transition-all shadow-sm font-code"
        >
          <Plus className="w-4 h-4 mr-1.5" />
          Submit Training Job
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Jobs List (Left) */}
        <div className="space-y-3">
          {loading ? (
            <div className="p-8 text-center text-xs text-navy-muted font-code">Loading jobs...</div>
          ) : (
            jobs.map((j) => (
              <div
                key={j.id}
                onClick={() => setSelectedJob(j)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedJob?.id === j.id
                    ? "bg-white border-azure shadow-card ring-1 ring-azure/20"
                    : "bg-white/80 border-[rgba(15,23,42,0.08)] hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-navy text-sm font-editorial-headline">{j.name}</h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold font-code ${
                    j.status === "SUCCEEDED"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : j.status === "RUNNING"
                      ? "bg-azure-subtle text-azure border border-azure-border"
                      : "bg-amber-50 text-amber-700 border border-amber-200"
                  }`}>
                    {j.status}
                  </span>
                </div>
                <div className="text-xs text-navy-secondary font-code mt-1.5">
                  {j.hardware?.gpuCount}x {j.hardware?.gpuType}
                </div>
                <div className="mt-3 pt-3 border-t border-[rgba(15,23,42,0.06)] flex items-center justify-between text-[11px] font-code text-navy-muted">
                  <span>{j.framework}</span>
                  <span>Est: ${(j.estimatedCostMinorUnits / 100).toFixed(2)}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Selected Job Detail & Real Logs (Right 2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card p-6 space-y-6">
          {selectedJob ? (
            <div className="space-y-6">
              <div className="border-b border-[rgba(15,23,42,0.08)] pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-code text-azure uppercase">{selectedJob.framework}</span>
                    <h2 className="font-editorial-headline text-2xl font-bold text-navy mt-1">
                      {selectedJob.name}
                    </h2>
                  </div>
                  <span className="px-2.5 py-1 rounded text-xs font-bold font-code bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {selectedJob.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4 text-xs font-code">
                  <div className="p-3 rounded bg-[#f8f8f5]">
                    <div className="text-navy-muted text-[10px]">Model Source</div>
                    <div className="font-semibold text-navy truncate mt-0.5">{selectedJob.modelSource}</div>
                  </div>
                  <div className="p-3 rounded bg-[#f8f8f5]">
                    <div className="text-navy-muted text-[10px]">Dataset ID</div>
                    <div className="font-semibold text-navy truncate mt-0.5">{selectedJob.datasetId}</div>
                  </div>
                  <div className="p-3 rounded bg-[#f8f8f5]">
                    <div className="text-navy-muted text-[10px]">Max Runtime</div>
                    <div className="font-semibold text-navy mt-0.5">{selectedJob.maxRuntimeMinutes} mins</div>
                  </div>
                  <div className="p-3 rounded bg-[#f8f8f5]">
                    <div className="text-navy-muted text-[10px]">Budget Cap</div>
                    <div className="font-semibold text-navy mt-0.5">${(selectedJob.budgetLimitMinorUnits / 100).toFixed(2)}</div>
                  </div>
                </div>
              </div>

              {/* Real Job Logs */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy font-code flex items-center space-x-1.5">
                  <Terminal className="w-3.5 h-3.5 text-navy" />
                  <span>Execution Log Stream</span>
                </h4>
                <div className="p-4 rounded-lg bg-[#0f172a] text-[#f4f4f0] text-xs font-code overflow-x-auto space-y-1.5 leading-relaxed max-h-[300px] overflow-y-auto">
                  {selectedJob.logs.map((log, idx) => (
                    <div key={idx} className="text-slate-300">{log}</div>
                  ))}
                </div>
              </div>

              {selectedJob.outputArtifactRef && (
                <div className="p-3.5 rounded-lg bg-[#f8f8f5] border border-[rgba(15,23,42,0.08)] text-xs font-code text-navy">
                  <div className="font-bold text-navy mb-0.5">Output Artifact Location:</div>
                  <div className="text-azure truncate">{selectedJob.outputArtifactRef}</div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center p-8 text-navy-muted text-xs font-code">Select a job to view details</div>
          )}
        </div>
      </div>

      {/* Submit Job Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-navy/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-[rgba(15,23,42,0.12)] shadow-floating max-w-lg w-full overflow-hidden">
            <div className="px-6 py-4 hairline-b bg-[#f8f8f5] flex items-center justify-between">
              <h3 className="font-editorial-headline text-lg font-bold text-navy">
                Configure & Submit Training Job
              </h3>
              <button onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5 text-navy-muted" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs font-code">
              <div>
                <label className="block text-navy font-semibold mb-1">Job Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-navy font-semibold mb-1">Framework</label>
                  <select
                    value={form.framework}
                    onChange={(e) => setForm({ ...form, framework: e.target.value as any })}
                    className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                  >
                    <option value="PyTorch DDP">PyTorch DDP</option>
                    <option value="DeepSpeed">DeepSpeed</option>
                    <option value="Ray Train">Ray Train</option>
                  </select>
                </div>
                <div>
                  <label className="block text-navy font-semibold mb-1">Hardware / GPU</label>
                  <select
                    value={form.gpuType}
                    onChange={(e) => setForm({ ...form, gpuType: e.target.value })}
                    className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                  >
                    <option value="NVIDIA A100-SXM4-80GB">NVIDIA A100-SXM4 (80GB)</option>
                    <option value="NVIDIA H100 SXM">NVIDIA H100 SXM (80GB)</option>
                    <option value="Local CPU Emulated">Local CPU Emulated</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-navy font-semibold mb-1">Learning Rate</label>
                  <input
                    type="text"
                    value={form.lr}
                    onChange={(e) => setForm({ ...form, lr: e.target.value })}
                    className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                  />
                </div>
                <div>
                  <label className="block text-navy font-semibold mb-1">Batch Size</label>
                  <input
                    type="text"
                    value={form.batchSize}
                    onChange={(e) => setForm({ ...form, batchSize: e.target.value })}
                    className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                  />
                </div>
                <div>
                  <label className="block text-navy font-semibold mb-1">Epochs</label>
                  <input
                    type="text"
                    value={form.epochs}
                    onChange={(e) => setForm({ ...form, epochs: e.target.value })}
                    className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-navy font-semibold mb-1">Budget Cap (USD)</label>
                <input
                  type="text"
                  value={form.budgetLimit}
                  onChange={(e) => setForm({ ...form, budgetLimit: e.target.value })}
                  className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3 hairline-t">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded border border-[rgba(15,23,42,0.12)] text-navy"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-[#8b0000] text-white font-semibold hover:bg-[#700000]"
                >
                  Submit Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
