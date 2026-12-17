"use client";

import React, { useState, useEffect } from "react";
import { CreditCard, DollarSign, ShieldCheck, AlertTriangle, ArrowUpRight, Check } from "lucide-react";

export default function UsageBillingPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [newLimitInput, setNewLimitInput] = useState("");
  const [savingLimit, setSavingLimit] = useState(false);
  const [limitSaved, setLimitSaved] = useState(false);

  const loadBilling = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/v1/usage");
      const json = await res.json();
      setData(json);
      if (json.spendingLimitMinorUnits !== undefined) {
        setNewLimitInput((json.spendingLimitMinorUnits / 100).toFixed(2));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBilling();
  }, []);

  const handleUpdateLimit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingLimit(true);
    try {
      const val = parseFloat(newLimitInput);
      const res = await fetch("/api/v1/usage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newSpendingLimitMinorUnits: Math.round(val * 100) }),
      });
      if (res.ok) {
        setLimitSaved(true);
        setTimeout(() => setLimitSaved(false), 2000);
        loadBilling();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSavingLimit(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs font-code text-azure font-semibold uppercase tracking-wider">
          Financial Governance & Accounting
        </div>
        <h1 className="font-editorial-headline text-2xl sm:text-3xl font-bold text-navy mt-1">
          Usage Ledger & Cost Management
        </h1>
        <p className="font-editorial-body text-xs text-navy-secondary mt-1">
          Integer minor currency ledger tracking measured inference tokens, compute hours, and strict budget caps.
        </p>
      </div>

      {/* 4 Cost Dimensions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-white border border-[rgba(15,23,42,0.08)] shadow-card">
          <div className="text-xs font-bold uppercase tracking-wider text-navy-muted font-code mb-1">
            1. Measured Usage
          </div>
          <div className="text-2xl font-bold font-editorial-headline text-navy">
            ${((data?.categories?.measured || 0) / 100).toFixed(2)}
          </div>
          <div className="text-[11px] text-emerald-700 font-code mt-1">
            Directly metered on local node
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white border border-[rgba(15,23,42,0.08)] shadow-card">
          <div className="text-xs font-bold uppercase tracking-wider text-navy-muted font-code mb-1">
            2. Provider Reported
          </div>
          <div className="text-2xl font-bold font-editorial-headline text-navy">
            ${((data?.categories?.providerReported || 0) / 100).toFixed(2)}
          </div>
          <div className="text-[11px] text-navy-muted font-code mt-1">
            Authoritative cloud API invoices
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white border border-[rgba(15,23,42,0.08)] shadow-card">
          <div className="text-xs font-bold uppercase tracking-wider text-navy-muted font-code mb-1">
            3. Estimated Pipeline
          </div>
          <div className="text-2xl font-bold font-editorial-headline text-navy">
            ${((data?.categories?.estimated || 0) / 100).toFixed(2)}
          </div>
          <div className="text-[11px] text-azure font-code mt-1">
            Projected training run costs
          </div>
        </div>

        <div className="p-5 rounded-xl bg-white border border-[rgba(15,23,42,0.08)] shadow-card">
          <div className="text-xs font-bold uppercase tracking-wider text-navy-muted font-code mb-1">
            4. Invoiced Settled
          </div>
          <div className="text-2xl font-bold font-editorial-headline text-navy">
            ${((data?.categories?.invoiced || 0) / 100).toFixed(2)}
          </div>
          <div className="text-[11px] text-navy-muted font-code mt-1">
            Settled via bank wire / card
          </div>
        </div>
      </div>

      {/* Spending Limit Form & Honest Gateway Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Spending Cap Configuration */}
        <div className="bg-white p-6 rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card space-y-4">
          <h3 className="font-editorial-headline text-lg font-bold text-navy">
            Monthly Spending Limit & Hard Cap
          </h3>
          <p className="text-xs text-navy-secondary font-editorial-body leading-relaxed">
            When this spending limit is reached, all billable inference requests and new training jobs will be rejected with HTTP 429 to protect your organization from unexpected overrun.
          </p>

          <form onSubmit={handleUpdateLimit} className="flex items-center space-x-3 text-xs font-code pt-2">
            <div className="relative flex-grow">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-navy-muted">$</span>
              <input
                type="text"
                value={newLimitInput}
                onChange={(e) => setNewLimitInput(e.target.value)}
                className="w-full pl-7 pr-3 py-2 rounded-lg border border-[rgba(15,23,42,0.12)] bg-[#fbfbf9] text-navy font-semibold"
              />
            </div>
            <button
              type="submit"
              disabled={savingLimit}
              className="h-9 px-4 rounded bg-navy text-white font-semibold hover:bg-[#8b0000] disabled:opacity-50"
            >
              {limitSaved ? "Saved!" : savingLimit ? "Saving..." : "Update Cap"}
            </button>
          </form>
        </div>

        {/* Payment Integration Status */}
        <div className="bg-white p-6 rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-editorial-headline text-lg font-bold text-navy">
              Payment Gateway Integration
            </h3>
            <span className={`px-2 py-0.5 rounded text-[10px] font-semibold font-code ${
              data?.billingStatus?.paymentIntegrationConfigured
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-amber-50 text-amber-700 border border-amber-200"
            }`}>
              {data?.billingStatus?.paymentIntegrationConfigured ? "Connected" : "Offline / Honest Setup"}
            </span>
          </div>

          <p className="text-xs text-navy-secondary font-editorial-body leading-relaxed">
            {data?.billingStatus?.message || "Payment gateway disabled until verified credentials configured."}
          </p>

          <div className="p-3 rounded-lg bg-[#f8f8f5] text-[11px] font-code text-navy-muted">
            Non-Custodial Billing Policy: Customers are never billed without an auditable ledger record and verified payment webhooks.
          </div>
        </div>
      </div>

      {/* Recent Ledger Entries */}
      <div className="bg-white rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card p-6 space-y-4">
        <h3 className="font-editorial-headline text-lg font-bold text-navy">
          Recent Micro-Ledger Transactions
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left font-code text-xs">
            <thead className="bg-[#f8f8f5] hairline-b text-navy font-semibold">
              <tr>
                <th className="p-3">Record ID</th>
                <th className="p-3">Resource Type</th>
                <th className="p-3">Quantity</th>
                <th className="p-3">Category</th>
                <th className="p-3">Amount (USD)</th>
                <th className="p-3">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(15,23,42,0.06)] text-navy-secondary">
              {data?.recentLedgerEntries?.map((entry: any) => (
                <tr key={entry.id}>
                  <td className="p-3 font-semibold text-navy">{entry.id}</td>
                  <td className="p-3 text-azure">{entry.resourceType}</td>
                  <td className="p-3">{entry.quantity.toLocaleString()} {entry.unit}</td>
                  <td className="p-3 uppercase text-[10px] font-semibold">{entry.costCategory}</td>
                  <td className="p-3 font-semibold text-navy">${(entry.amountMinorUnits / 100).toFixed(4)}</td>
                  <td className="p-3 text-navy-muted text-[11px]">
                    {new Date(entry.timestamp).toLocaleTimeString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
