"use client";

import React, { useState, useEffect } from "react";
import { Key, Plus, Trash2, Copy, Check, ShieldCheck, AlertTriangle, X } from "lucide-react";
import { ApiKeyRecord } from "@/lib/types";

export default function ApiKeysPage() {
  const [keys, setKeys] = useState<ApiKeyRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [newKeySecret, setNewKeySecret] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [keyName, setKeyName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadKeys = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/api-keys");
      const data = await res.json();
      if (data.keys) setKeys(data.keys);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadKeys();
  }, []);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/v1/api-keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: keyName || "Production Service Key",
          projectId: "proj_core_foundation",
          scopes: ["inference:read", "inference:write", "models:read"],
        }),
      });
      const data = await res.json();
      if (res.ok && data.secretKey) {
        setNewKeySecret(data.secretKey);
        loadKeys();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleRevoke = async (id: string, name: string) => {
    if (!confirm(`Revoke key '${name}'? Any service utilizing this key will immediately receive 401 Unauthorized.`)) return;
    try {
      const res = await fetch(`/api/v1/api-keys?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        loadKeys();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const copySecret = () => {
    if (newKeySecret) {
      navigator.clipboard.writeText(newKeySecret);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-code text-azure font-semibold uppercase tracking-wider">
            Access Credentials & Security
          </div>
          <h1 className="font-editorial-headline text-2xl sm:text-3xl font-bold text-navy mt-1">
            API Keys & Secrets Management
          </h1>
          <p className="font-editorial-body text-xs text-navy-secondary mt-1">
            Cryptographically secure hashed API keys with scoped permission boundaries.
          </p>
        </div>

        <button
          onClick={() => {
            setModalOpen(true);
            setNewKeySecret(null);
            setKeyName("");
          }}
          className="h-9 px-4 inline-flex items-center text-xs font-semibold text-white bg-[#8b0000] hover:bg-[#700000] rounded-md transition-all shadow-sm font-code"
        >
          <Plus className="w-4 h-4 mr-1.5" />
          Generate New API Key
        </button>
      </div>

      {/* Keys Table */}
      <div className="bg-white rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-xs text-navy-muted font-code">Loading keys...</div>
        ) : keys.length === 0 ? (
          <div className="p-8 text-center text-xs text-navy-muted font-code">No API keys generated yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left font-code text-xs">
              <thead className="bg-[#f8f8f5] hairline-b text-navy font-semibold">
                <tr>
                  <th className="p-3.5">Key Name</th>
                  <th className="p-3.5">Key Prefix</th>
                  <th className="p-3.5">Scopes</th>
                  <th className="p-3.5">Created</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgba(15,23,42,0.06)] text-navy-secondary">
                {keys.map((k) => (
                  <tr key={k.id} className="hover:bg-black/[0.02]">
                    <td className="p-3.5 font-semibold text-navy">{k.name}</td>
                    <td className="p-3.5 text-azure font-mono">{k.keyPrefix}</td>
                    <td className="p-3.5 text-[11px]">{k.scopes.join(", ")}</td>
                    <td className="p-3.5 text-[11px] text-navy-muted">
                      {new Date(k.createdAt).toLocaleDateString()}
                    </td>
                    <td className="p-3.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        k.revoked
                          ? "bg-red-50 text-red-700 border border-red-200"
                          : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      }`}>
                        {k.revoked ? "Revoked" : "Active"}
                      </span>
                    </td>
                    <td className="p-3.5 text-right">
                      {!k.revoked && (
                        <button
                          onClick={() => handleRevoke(k.id, k.name)}
                          className="text-navy-muted hover:text-red-700 p-1"
                          title="Revoke Key"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Generate Key Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-navy/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-[rgba(15,23,42,0.12)] shadow-floating max-w-lg w-full overflow-hidden">
            <div className="px-6 py-4 hairline-b bg-[#f8f8f5] flex items-center justify-between">
              <h3 className="font-editorial-headline text-lg font-bold text-navy">
                {newKeySecret ? "Save Your Secret API Key" : "Generate Scoped API Key"}
              </h3>
              <button onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5 text-navy-muted" />
              </button>
            </div>

            {newKeySecret ? (
              <div className="p-6 space-y-4 text-xs font-code">
                <div className="p-3.5 rounded-lg bg-amber-50 text-amber-900 border border-amber-200 flex items-start space-x-2">
                  <AlertTriangle className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
                  <div className="text-[11px] leading-relaxed">
                    <strong>Important:</strong> Copy this secret key now. For your security, Astropic Cloud stores only a SHA-256 hash and cannot reveal this secret again.
                  </div>
                </div>

                <div>
                  <label className="block text-navy font-semibold mb-1">Secret Key</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      readOnly
                      value={newKeySecret}
                      className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#f8f8f5] font-mono text-navy font-semibold"
                    />
                    <button
                      onClick={copySecret}
                      className="h-9 px-3.5 rounded bg-navy text-white hover:bg-[#8b0000] flex items-center"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="pt-3 border-t border-[rgba(15,23,42,0.06)] flex justify-end">
                  <button
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded bg-navy text-white font-semibold hover:bg-[#8b0000]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleGenerate} className="p-6 space-y-4 text-xs font-code">
                <div>
                  <label className="block text-navy font-semibold mb-1">Key Name / Description</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. CI/CD Model Evaluation Runner"
                    value={keyName}
                    onChange={(e) => setKeyName(e.target.value)}
                    className="w-full p-2.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-navy font-semibold">Assigned Scopes</label>
                  <div className="p-3 bg-[#f8f8f5] rounded-lg space-y-1.5 text-navy-secondary text-[11px]">
                    <div>✓ inference:read (Metrics & telemetry)</div>
                    <div>✓ inference:write (Execute queries)</div>
                    <div>✓ models:read (Registry metadata)</div>
                  </div>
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
                    disabled={submitting}
                    className="px-4 py-2 rounded bg-[#8b0000] text-white font-semibold hover:bg-[#700000]"
                  >
                    {submitting ? "Generating..." : "Generate Key"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
