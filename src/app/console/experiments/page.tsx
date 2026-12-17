"use client";

import React, { useState, useEffect } from "react";
import { BarChart2, TrendingDown, Clock, GitCompare, CheckCircle2 } from "lucide-react";
import { Experiment } from "@/lib/types";

export default function ExperimentsPage() {
  const [experiments, setExperiments] = useState<Experiment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/v1/experiments")
      .then((res) => res.json())
      .then((data) => {
        if (data.experiments) setExperiments(data.experiments);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs font-code text-azure font-semibold uppercase tracking-wider">
          Research & Evaluation
        </div>
        <h1 className="font-editorial-headline text-2xl sm:text-3xl font-bold text-navy mt-1">
          Experiment Tracking & Metrics
        </h1>
        <p className="font-editorial-body text-xs text-navy-secondary mt-1">
          Compare training loss curves, evaluation accuracy, and hyperparameter schedules across runs.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-xs text-navy-muted font-code">Loading experiments...</div>
        ) : experiments.length === 0 ? (
          <div className="p-8 text-center text-xs text-navy-muted font-code">No experiments recorded yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left font-code text-xs">
              <thead className="bg-[#f8f8f5] hairline-b text-navy font-semibold">
                <tr>
                  <th className="p-3.5">Experiment Name</th>
                  <th className="p-3.5">Training Loss</th>
                  <th className="p-3.5">Eval Loss</th>
                  <th className="p-3.5">Perplexity</th>
                  <th className="p-3.5">Accuracy</th>
                  <th className="p-3.5">Hardware</th>
                  <th className="p-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(15,23,42,0.06)] text-navy-secondary">
                {experiments.map((e) => (
                  <tr key={e.id} className="hover:bg-black/[0.02]">
                    <td className="p-3.5 font-semibold text-navy">{e.name}</td>
                    <td className="p-3.5 text-azure font-bold">{e.metrics?.loss ?? "—"}</td>
                    <td className="p-3.5">{e.metrics?.evalLoss ?? "—"}</td>
                    <td className="p-3.5">{e.metrics?.perplexity ?? "—"}</td>
                    <td className="p-3.5 font-semibold text-emerald-700">
                      {e.metrics?.accuracy ? `${(e.metrics.accuracy * 100).toFixed(1)}%` : "—"}
                    </td>
                    <td className="p-3.5 text-[11px] text-navy-muted">{e.hardwareInfo}</td>
                    <td className="p-3.5">
                      <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                        {e.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
