"use client";

import React, { useState, useEffect } from "react";
import { Terminal, Play, Copy, Check, ShieldCheck, Zap, Sliders, RefreshCw } from "lucide-react";
import { Deployment } from "@/lib/types";

export default function InferencePlaygroundPage() {
  const [deployments, setDeployments] = useState<Deployment[]>([]);
  const [selectedDepId, setSelectedDepId] = useState<string>("");
  const [prompt, setPrompt] = useState<string>("Describe the architecture of an asynchronous GPU compute queue for deep learning fine-tuning.");
  const [temperature, setTemperature] = useState<number>(0.7);
  const [maxTokens, setMaxTokens] = useState<number>(256);
  const [loading, setLoading] = useState<boolean>(false);
  const [responsePayload, setResponsePayload] = useState<any>(null);
  const [activeCodeTab, setActiveCodeTab] = useState<"curl" | "python" | "ts">("curl");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetch("/api/v1/deployments")
      .then((res) => res.json())
      .then((data) => {
        if (data.deployments && data.deployments.length > 0) {
          setDeployments(data.deployments);
          setSelectedDepId(data.deployments[0].id);
        }
      })
      .catch(console.error);
  }, []);

  const handleExecute = async () => {
    if (!selectedDepId) return;
    setLoading(true);
    setResponsePayload(null);
    try {
      const res = await fetch(`/api/v1/inference/${selectedDepId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, maxTokens, temperature }),
      });
      const data = await res.json();
      setResponsePayload(data);
    } catch (err) {
      setResponsePayload({ error: "Failed to dispatch request to endpoint" });
    } finally {
      setLoading(false);
    }
  };

  const getCodeSnippet = () => {
    if (activeCodeTab === "curl") {
      return `curl -X POST http://localhost:3000/api/v1/inference/${selectedDepId || "dep_live_reason_01"} \\
  -H "Authorization: Bearer ast_live_your_api_key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "prompt": "${prompt.replace(/"/g, '\\"')}",
    "maxTokens": ${maxTokens},
    "temperature": ${temperature}
  }'`;
    } else if (activeCodeTab === "python") {
      return `import requests

url = "http://localhost:3000/api/v1/inference/${selectedDepId || "dep_live_reason_01"}"
headers = {
    "Authorization": "Bearer ast_live_your_api_key",
    "Content-Type": "application/json"
}
payload = {
    "prompt": """${prompt}""",
    "maxTokens": ${maxTokens},
    "temperature": ${temperature}
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())`;
    } else {
      return `const response = await fetch("http://localhost:3000/api/v1/inference/${selectedDepId || "dep_live_reason_01"}", {
  method: "POST",
  headers: {
    "Authorization": "Bearer ast_live_your_api_key",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    prompt: "${prompt.replace(/"/g, '\\"')}",
    maxTokens: ${maxTokens},
    temperature: ${temperature}
  })
});
const data = await response.json();
console.log(data);`;
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(getCodeSnippet());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs font-code text-azure font-semibold uppercase tracking-wider">
          Runtime Verification
        </div>
        <h1 className="font-editorial-headline text-2xl sm:text-3xl font-bold text-navy mt-1">
          Inference Console & Playground
        </h1>
        <p className="font-editorial-body text-xs text-navy-secondary mt-1">
          Interactive developer testing interface with live parameter modulation and token-metered telemetry.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls & Input Column (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white p-5 rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card space-y-4 text-xs font-code">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 hairline-b pb-4">
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-navy">Target Endpoint:</span>
                <select
                  value={selectedDepId}
                  onChange={(e) => setSelectedDepId(e.target.value)}
                  className="p-1.5 rounded border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9] text-navy font-semibold"
                >
                  {deployments.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.status})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1.5 text-navy-secondary">
                  <span>Temp: {temperature}</span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={temperature}
                    onChange={(e) => setTemperature(parseFloat(e.target.value))}
                    className="w-16 accent-navy"
                  />
                </div>
                <div className="flex items-center space-x-1.5 text-navy-secondary">
                  <span>Max: {maxTokens}</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-navy font-semibold mb-2">Prompt Input</label>
              <textarea
                rows={7}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full p-3 rounded-lg border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9] text-navy focus:outline-none focus:ring-2 focus:ring-azure/30"
                placeholder="Enter prompt..."
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-navy-muted">
                Estimated Tokens: ~{Math.round(prompt.length / 4)} • Endpoint Protection: Bearer Verified
              </span>
              <button
                onClick={handleExecute}
                disabled={loading || !prompt.trim()}
                className="h-9 px-5 inline-flex items-center justify-center text-xs font-semibold text-white bg-[#0f172a] hover:bg-[#8b0000] disabled:opacity-50 rounded-md transition-all shadow-sm"
              >
                {loading ? (
                  <span className="flex items-center">
                    <RefreshCw className="w-3.5 h-3.5 mr-2 animate-spin" />
                    Executing...
                  </span>
                ) : (
                  <span className="flex items-center">
                    <Play className="w-3.5 h-3.5 mr-1.5 fill-current" />
                    Dispatch Request
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Response Inspector */}
          <div className="bg-[#0f172a] rounded-xl p-5 text-white font-code text-xs space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                <span className="font-semibold text-slate-200">Runtime Output Stream</span>
              </div>
              {responsePayload?.usage && (
                <div className="text-[11px] text-azure-light">
                  {responsePayload.usage.latency_ms}ms • {responsePayload.usage.total_tokens} tokens
                </div>
              )}
            </div>

            <div className="min-h-[140px] text-slate-300 whitespace-pre-wrap leading-relaxed">
              {loading && <div className="text-azure-light animate-pulse">Streaming response from local runtime sandbox...</div>}
              {!loading && !responsePayload && (
                <div className="text-slate-500">Press "Dispatch Request" to invoke the endpoint.</div>
              )}
              {!loading && responsePayload && (
                <div>
                  {responsePayload.choices?.[0]?.message?.content || JSON.stringify(responsePayload, null, 2)}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Code Generator Snippets (Right 1 col) */}
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card space-y-3 text-xs font-code">
            <div className="flex items-center justify-between hairline-b pb-3">
              <span className="font-bold text-navy uppercase text-[11px]">Developer Code Snippet</span>
              <button
                onClick={handleCopyCode}
                className="inline-flex items-center text-navy-secondary hover:text-navy text-[11px]"
              >
                {copied ? <Check className="w-3.5 h-3.5 mr-1 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 mr-1" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="flex items-center space-x-2">
              {(["curl", "python", "ts"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveCodeTab(tab)}
                  className={`px-2.5 py-1 rounded text-[11px] font-semibold uppercase ${
                    activeCodeTab === tab
                      ? "bg-navy text-white"
                      : "bg-[#f4f4f0] text-navy-secondary hover:text-navy"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <pre className="p-3 rounded-lg bg-[#f8f8f5] border border-[rgba(15,23,42,0.08)] text-[11px] overflow-x-auto text-navy leading-relaxed">
              {getCodeSnippet()}
            </pre>

            <div className="pt-2 text-[11px] text-navy-muted leading-relaxed font-sans">
              All requests are checked against tenant isolation boundaries and debit the organization's micro-ledger.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
