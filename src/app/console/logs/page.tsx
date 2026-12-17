"use client";

import React, { useState, useEffect } from "react";
import { Activity, ShieldCheck, Filter, Search, RefreshCw } from "lucide-react";
import { AuditEvent } from "@/lib/types";

export default function LogsObservabilityPage() {
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [resourceFilter, setResourceFilter] = useState("all");

  const loadLogs = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/audit-logs");
      const data = await res.json();
      if (data.events) setEvents(data.events);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLogs();
  }, []);

  const filtered = events.filter((e) => {
    if (resourceFilter !== "all" && e.resourceType.toLowerCase() !== resourceFilter.toLowerCase()) {
      return false;
    }
    if (search && !e.action.toLowerCase().includes(search.toLowerCase()) && !e.details.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-code text-azure font-semibold uppercase tracking-wider">
            Observability & Audit Trail
          </div>
          <h1 className="font-editorial-headline text-2xl sm:text-3xl font-bold text-navy mt-1">
            Cluster Logs & Security Audit
          </h1>
          <p className="font-editorial-body text-xs text-navy-secondary mt-1">
            Immutable system logs, resource lifecycle transitions, and API access events with automatic secret redaction.
          </p>
        </div>

        <button
          onClick={loadLogs}
          className="h-9 px-3 inline-flex items-center text-xs font-code text-navy bg-white border border-[rgba(15,23,42,0.12)] hover:bg-[#f4f4f0] rounded-md transition-all shadow-sm"
        >
          <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} />
          Refresh Stream
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card flex flex-col sm:flex-row sm:items-center gap-3 text-xs font-code">
        <div className="relative flex-grow">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-navy-muted" />
          <input
            type="text"
            placeholder="Search action or details..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
          />
        </div>

        <div className="flex items-center space-x-2">
          <Filter className="w-3.5 h-3.5 text-navy-muted" />
          <select
            value={resourceFilter}
            onChange={(e) => setResourceFilter(e.target.value)}
            className="p-2 rounded-lg border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9] text-navy font-semibold"
          >
            <option value="all">All Resources</option>
            <option value="Deployment">Deployments</option>
            <option value="Model">Models</option>
            <option value="TrainingJob">Training Jobs</option>
            <option value="Dataset">Datasets</option>
            <option value="ApiKey">API Keys</option>
            <option value="Organization">Organization</option>
          </select>
        </div>
      </div>

      {/* Log Feed */}
      <div className="bg-white rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-xs text-navy-muted font-code">Streaming log events...</div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center text-xs text-navy-muted font-code">No logs matching criteria.</div>
        ) : (
          <div className="divide-y divide-[rgba(15,23,42,0.06)] font-code text-xs">
            {filtered.map((log) => (
              <div key={log.id} className="p-4 hover:bg-black/[0.01] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-navy">{log.action}</span>
                    <span className="px-1.5 py-0.2 rounded text-[10px] bg-slate-100 text-slate-700 border border-slate-200">
                      {log.resourceType}
                    </span>
                    <span className="text-[11px] text-navy-muted">by {log.actorEmail}</span>
                  </div>
                  <div className="text-navy-secondary text-[11px]">{log.details}</div>
                </div>

                <div className="text-right text-[11px] text-navy-muted flex-shrink-0">
                  <div>{new Date(log.timestamp).toLocaleDateString()}</div>
                  <div>{new Date(log.timestamp).toLocaleTimeString()}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
