"use client";

import React, { useState, useEffect } from "react";
import { Settings, ShieldCheck, Users, Lock, CheckCircle2 } from "lucide-react";

export default function SettingsPage() {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    fetch("/api/v1/auth/me")
      .then((res) => res.json())
      .then(setProfile)
      .catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs font-code text-azure font-semibold uppercase tracking-wider">
          Organization & Governance
        </div>
        <h1 className="font-editorial-headline text-2xl sm:text-3xl font-bold text-navy mt-1">
          Cluster & Security Settings
        </h1>
        <p className="font-editorial-body text-xs text-navy-secondary mt-1">
          Role-based access controls, tenant isolation parameters, and organization settings.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Organization Information */}
        <div className="bg-white p-6 rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card space-y-4">
          <h3 className="font-editorial-headline text-lg font-bold text-navy">
            Organization Identity
          </h3>
          <div className="space-y-3 text-xs font-code">
            <div>
              <div className="text-navy-muted">Organization Name</div>
              <div className="font-semibold text-navy text-sm mt-0.5">
                {profile?.organization?.name || "Astropic Intelligence Lab"}
              </div>
            </div>
            <div>
              <div className="text-navy-muted">Current Plan</div>
              <div className="font-semibold text-azure mt-0.5">
                {profile?.organization?.plan || "Scale Enterprise"}
              </div>
            </div>
            <div>
              <div className="text-navy-muted">Tenant Identifier</div>
              <div className="font-mono text-navy mt-0.5">
                {profile?.organization?.id || "org_astropic_research"}
              </div>
            </div>
          </div>
        </div>

        {/* User Session & Role */}
        <div className="bg-white p-6 rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card space-y-4">
          <h3 className="font-editorial-headline text-lg font-bold text-navy">
            Active User Profile
          </h3>
          <div className="space-y-3 text-xs font-code">
            <div>
              <div className="text-navy-muted">Authenticated Member</div>
              <div className="font-semibold text-navy text-sm mt-0.5">
                {profile?.user?.fullName || "Dr. Elena Vance"}
              </div>
            </div>
            <div>
              <div className="text-navy-muted">Email Address</div>
              <div className="text-navy mt-0.5">
                {profile?.user?.email || "founder@astropic.cloud"}
              </div>
            </div>
            <div>
              <div className="text-navy-muted">Assigned Role</div>
              <div className="font-bold text-crimson mt-0.5">
                {profile?.role || "Owner"} (Full Access)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RBAC Role Matrix */}
      <div className="bg-white rounded-xl border border-[rgba(15,23,42,0.08)] shadow-card p-6 space-y-4">
        <h3 className="font-editorial-headline text-lg font-bold text-navy">
          Role-Based Access Control (RBAC) Hierarchy
        </h3>
        <p className="text-xs text-navy-secondary font-editorial-body leading-relaxed">
          Astropic Cloud enforces server-side authorization for every sensitive action. Never relies solely on frontend route guards.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-code text-xs">
            <thead className="bg-[#f8f8f5] hairline-b text-navy font-semibold">
              <tr>
                <th className="p-3">Role</th>
                <th className="p-3">Inference Execution</th>
                <th className="p-3">Deploy & Manage Models</th>
                <th className="p-3">Training & Datasets</th>
                <th className="p-3">Billing & Budgets</th>
                <th className="p-3">API Keys & IAM</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(15,23,42,0.06)] text-navy-secondary">
              <tr>
                <td className="p-3 font-bold text-crimson">Owner</td>
                <td className="p-3 text-emerald-700">✓ Full</td>
                <td className="p-3 text-emerald-700">✓ Full</td>
                <td className="p-3 text-emerald-700">✓ Full</td>
                <td className="p-3 text-emerald-700">✓ Full</td>
                <td className="p-3 text-emerald-700">✓ Full</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-navy">Administrator</td>
                <td className="p-3 text-emerald-700">✓ Full</td>
                <td className="p-3 text-emerald-700">✓ Full</td>
                <td className="p-3 text-emerald-700">✓ Full</td>
                <td className="p-3 text-emerald-700">✓ Full</td>
                <td className="p-3 text-emerald-700">✓ Full</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-navy">Developer</td>
                <td className="p-3 text-emerald-700">✓ Full</td>
                <td className="p-3 text-emerald-700">✓ Full</td>
                <td className="p-3 text-emerald-700">✓ Full</td>
                <td className="p-3 text-navy-muted">Read-only</td>
                <td className="p-3 text-emerald-700">✓ Scoped</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-navy">Researcher</td>
                <td className="p-3 text-emerald-700">✓ Full</td>
                <td className="p-3 text-emerald-700">✓ Register/View</td>
                <td className="p-3 text-emerald-700">✓ Full</td>
                <td className="p-3 text-navy-muted">Read-only</td>
                <td className="p-3 text-navy-muted">Read-only</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-navy">Billing Manager</td>
                <td className="p-3 text-navy-muted">Read-only</td>
                <td className="p-3 text-navy-muted">Read-only</td>
                <td className="p-3 text-navy-muted">Read-only</td>
                <td className="p-3 text-emerald-700">✓ Full</td>
                <td className="p-3 text-navy-muted">No Access</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-navy">Read-only Viewer</td>
                <td className="p-3 text-navy-muted">Read-only</td>
                <td className="p-3 text-navy-muted">Read-only</td>
                <td className="p-3 text-navy-muted">Read-only</td>
                <td className="p-3 text-navy-muted">Read-only</td>
                <td className="p-3 text-navy-muted">Read-only</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
