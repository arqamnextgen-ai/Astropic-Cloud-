"use client";

import React, { useState, useEffect } from "react";
import { FolderGit2, Plus, CheckCircle2, X } from "lucide-react";
import { Project, Environment } from "@/lib/types";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    description: "",
    environment: "Development" as Environment,
    region: "us-east-1",
  });

  const loadProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/projects");
      const data = await res.json();
      if (data.projects) setProjects(data.projects);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/v1/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setModalOpen(false);
        setForm({
          name: "",
          description: "",
          environment: "Development",
          region: "us-east-1",
        });
        loadProjects();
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
            Workspace Governance
          </div>
          <h1 className="font-editorial-headline text-2xl sm:text-3xl font-bold text-navy mt-1">
            Projects & Environments
          </h1>
          <p className="font-editorial-body text-xs text-navy-secondary mt-1">
            Isolate deployments, models, datasets, and secrets by environment (Development, Staging, Production).
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="h-9 px-4 inline-flex items-center text-xs font-semibold text-white bg-[#8b0000] hover:bg-[#700000] rounded-md transition-all shadow-sm font-code"
        >
          <Plus className="w-4 h-4 mr-1.5" />
          Create New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="p-8 text-center text-xs text-navy-muted font-code col-span-3">Loading projects...</div>
        ) : (
          projects.map((p) => (
            <div key={p.id} className="bg-white p-6 rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold font-code ${
                    p.environment === "Production"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : p.environment === "Staging"
                      ? "bg-amber-50 text-amber-700 border border-amber-200"
                      : "bg-azure-subtle text-azure border border-azure-border"
                  }`}>
                    {p.environment}
                  </span>
                  <span className="text-[11px] font-code text-navy-muted">{p.region}</span>
                </div>
                <h3 className="font-editorial-headline text-xl font-bold text-navy">{p.name}</h3>
                <p className="font-editorial-body text-xs text-navy-secondary mt-2 leading-relaxed">
                  {p.description || "No project description provided."}
                </p>
              </div>

              <div className="pt-3 border-t border-[rgba(15,23,42,0.06)] flex items-center justify-between text-[11px] font-code text-navy-muted">
                <span>ID: {p.id}</span>
                <span className="text-azure hover:underline cursor-pointer">Manage &rarr;</span>
              </div>
            </div>
          ))
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-navy/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-[rgba(15,23,42,0.12)] shadow-floating max-w-lg w-full overflow-hidden">
            <div className="px-6 py-4 hairline-b bg-[#f8f8f5] flex items-center justify-between">
              <h3 className="font-editorial-headline text-lg font-bold text-navy">
                Create Cloud Project
              </h3>
              <button onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5 text-navy-muted" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs font-code">
              <div>
                <label className="block text-navy font-semibold mb-1">Project Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Multimodal Foundation Sandbox"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-navy font-semibold mb-1">Environment</label>
                  <select
                    value={form.environment}
                    onChange={(e) => setForm({ ...form, environment: e.target.value as Environment })}
                    className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                  >
                    <option value="Development">Development</option>
                    <option value="Staging">Staging</option>
                    <option value="Production">Production</option>
                  </select>
                </div>
                <div>
                  <label className="block text-navy font-semibold mb-1">Region</label>
                  <input
                    type="text"
                    value={form.region}
                    onChange={(e) => setForm({ ...form, region: e.target.value })}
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
                  placeholder="Target workload, security policies..."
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
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
