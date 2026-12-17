"use client";

import React, { useState, useEffect } from "react";
import { Database, Plus, ShieldAlert, FileText, CheckCircle2, X } from "lucide-react";
import { Dataset, TaskCategory } from "@/lib/types";

export default function DatasetsPage() {
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDataset, setSelectedDataset] = useState<Dataset | null>(null);

  const [form, setForm] = useState({
    name: "",
    taskType: "Text generation" as TaskCategory,
    format: "JSONL" as const,
    recordsCount: "10000",
    license: "CC-BY-4.0",
    intendedUse: "Supervised fine-tuning and benchmark evaluation.",
  });

  const loadDatasets = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/datasets");
      const data = await res.json();
      if (data.datasets) {
        setDatasets(data.datasets);
        if (!selectedDataset && data.datasets.length > 0) {
          setSelectedDataset(data.datasets[0]);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDatasets();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/v1/datasets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          projectId: "proj_core_foundation",
          taskType: form.taskType,
          format: form.format,
          recordsCount: parseInt(form.recordsCount) || 5000,
          license: form.license,
          intendedUse: form.intendedUse,
        }),
      });
      if (res.ok) {
        setModalOpen(false);
        setForm({
          name: "",
          taskType: "Text generation",
          format: "JSONL",
          recordsCount: "10000",
          license: "CC-BY-4.0",
          intendedUse: "Supervised fine-tuning and benchmark evaluation.",
        });
        loadDatasets();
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
            Data Governance & Artifacts
          </div>
          <h1 className="font-editorial-headline text-2xl sm:text-3xl font-bold text-navy mt-1">
            Dataset Management & Lineage
          </h1>
          <p className="font-editorial-body text-xs text-navy-secondary mt-1">
            Validated training corpora with cryptographic checksums and sensitive data safeguards.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="h-9 px-4 inline-flex items-center text-xs font-semibold text-white bg-[#8b0000] hover:bg-[#700000] rounded-md transition-all shadow-sm font-code"
        >
          <Plus className="w-4 h-4 mr-1.5" />
          Register Dataset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Datasets List */}
        <div className="space-y-3">
          {loading ? (
            <div className="p-8 text-center text-xs text-navy-muted font-code">Loading datasets...</div>
          ) : (
            datasets.map((ds) => (
              <div
                key={ds.id}
                onClick={() => setSelectedDataset(ds)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedDataset?.id === ds.id
                    ? "bg-white border-azure shadow-card ring-1 ring-azure/20"
                    : "bg-white/80 border-[rgba(15,23,42,0.08)] hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-navy text-sm font-editorial-headline">{ds.name}</h3>
                  <span className="text-[10px] font-code px-2 py-0.5 rounded bg-azure-subtle text-azure border border-azure-border">
                    {ds.format}
                  </span>
                </div>
                <div className="text-xs text-navy-secondary font-code mt-1.5">
                  {ds.recordsCount.toLocaleString()} records • {(ds.sizeBytes / 1000000).toFixed(1)} MB
                </div>
                <div className="mt-3 pt-3 border-t border-[rgba(15,23,42,0.06)] flex items-center justify-between text-[11px] font-code text-navy-muted">
                  <span>Version: {ds.version}</span>
                  <span className="text-emerald-700">SHA-256 Validated</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Dataset Card & Metadata */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card p-6 space-y-6">
          {selectedDataset ? (
            <div className="space-y-6">
              <div className="border-b border-[rgba(15,23,42,0.08)] pb-4">
                <span className="text-xs font-code text-azure uppercase">{selectedDataset.taskType}</span>
                <h2 className="font-editorial-headline text-2xl font-bold text-navy mt-1">
                  {selectedDataset.name}
                </h2>
                <div className="text-xs font-code text-navy-muted mt-1 truncate">
                  Storage Reference: {selectedDataset.storageRef}
                </div>
              </div>

              {/* Dataset Card */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy font-code flex items-center space-x-1.5">
                  <FileText className="w-3.5 h-3.5 text-navy" />
                  <span>Dataset Card Specification</span>
                </h4>
                <div className="p-4 rounded-lg bg-[#f8f8f5] border border-[rgba(15,23,42,0.08)] space-y-2 text-xs font-code text-navy">
                  <div><strong>Intended Use:</strong> {selectedDataset.intendedUse}</div>
                  <div><strong>License:</strong> {selectedDataset.license}</div>
                  <div><strong>Format:</strong> {selectedDataset.format}</div>
                  <div className="truncate"><strong>SHA-256 Checksum:</strong> {selectedDataset.checksumSha256}</div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-code space-y-1">
                <div className="font-bold flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>PII & Non-Custodial Data Policy</span>
                </div>
                <div className="text-[11px] leading-relaxed">
                  This dataset is stored in an isolated object partition. Astropic Cloud never uses customer dataset artifacts to train internal foundation models without authorization.
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center p-8 text-navy-muted text-xs font-code">Select a dataset to view metadata</div>
          )}
        </div>
      </div>

      {/* Register Dataset Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-navy/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-[rgba(15,23,42,0.12)] shadow-floating max-w-lg w-full overflow-hidden">
            <div className="px-6 py-4 hairline-b bg-[#f8f8f5] flex items-center justify-between">
              <h3 className="font-editorial-headline text-lg font-bold text-navy">
                Register Dataset Metadata
              </h3>
              <button onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5 text-navy-muted" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs font-code">
              <div>
                <label className="block text-navy font-semibold mb-1">Dataset Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Synthetic-Instruction-Eval-20k"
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
                    onChange={(e) => setForm({ ...form, taskType: e.target.value as any })}
                    className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                  >
                    <option value="Text generation">Text generation</option>
                    <option value="Embeddings">Embeddings</option>
                    <option value="Classification">Classification</option>
                  </select>
                </div>
                <div>
                  <label className="block text-navy font-semibold mb-1">Format</label>
                  <select
                    value={form.format}
                    onChange={(e) => setForm({ ...form, format: e.target.value as any })}
                    className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                  >
                    <option value="JSONL">JSONL</option>
                    <option value="Parquet">Parquet</option>
                    <option value="Arrow">Arrow</option>
                    <option value="CSV">CSV</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-navy font-semibold mb-1">Estimated Record Count</label>
                <input
                  type="number"
                  value={form.recordsCount}
                  onChange={(e) => setForm({ ...form, recordsCount: e.target.value })}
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
                  Register Dataset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
