import { NextResponse } from "next/server";
import { getCurrentSession, canPerform } from "@/lib/auth";
import { readDatabase, writeDatabase } from "@/lib/db";
import { generateId } from "@/lib/crypto";

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDatabase();
  const org = db.organizations.find((o) => o.id === session.organizationId);
  const records = db.usageRecords.filter((u) => u.organizationId === session.organizationId);

  // Group by cost category in integer minor units (cents)
  let measuredCents = 0;
  let providerReportedCents = 0;
  let estimatedCents = 0;
  let invoicedCents = 0;

  for (const r of records) {
    if (r.costCategory === "measured") measuredCents += r.amountMinorUnits;
    else if (r.costCategory === "provider_reported") providerReportedCents += r.amountMinorUnits;
    else if (r.costCategory === "estimated") estimatedCents += r.amountMinorUnits;
    else if (r.costCategory === "invoiced") invoicedCents += r.amountMinorUnits;
  }

  // Breakdown by resource type
  const breakdown: Record<string, { quantity: number; amountMinorUnits: number; unit: string }> = {};
  for (const r of records) {
    if (!breakdown[r.resourceType]) {
      breakdown[r.resourceType] = { quantity: 0, amountMinorUnits: 0, unit: r.unit };
    }
    breakdown[r.resourceType].quantity += r.quantity;
    breakdown[r.resourceType].amountMinorUnits += r.amountMinorUnits;
  }

  return NextResponse.json({
    organizationId: session.organizationId,
    spendingLimitMinorUnits: org?.spendingLimitMinorUnits ?? 50000,
    currentMonthSpendMinorUnits: org?.currentMonthSpendMinorUnits ?? measuredCents,
    currency: "USD",
    categories: {
      measured: measuredCents,
      providerReported: providerReportedCents,
      estimated: estimatedCents,
      invoiced: invoicedCents,
    },
    resourceBreakdown: breakdown,
    recentLedgerEntries: records.slice(-20).reverse(),
    billingStatus: {
      paymentIntegrationConfigured: !!process.env.STRIPE_SECRET_KEY,
      message: process.env.STRIPE_SECRET_KEY
        ? "Payment gateway connected."
        : "Payment provider not connected. Invoices and credit cards disabled until verified API credentials configured.",
    },
  });
}

export async function POST(req: Request) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!canPerform(session.role, "Billing Manager")) {
    return NextResponse.json({ error: "Forbidden: Billing Manager role required" }, { status: 403 });
  }

  try {
    const { newSpendingLimitMinorUnits } = await req.json();
    if (typeof newSpendingLimitMinorUnits !== "number" || newSpendingLimitMinorUnits < 0) {
      return NextResponse.json({ error: "Invalid spending limit value" }, { status: 400 });
    }

    const db = readDatabase();
    const org = db.organizations.find((o) => o.id === session.organizationId);
    if (!org) {
      return NextResponse.json({ error: "Organization not found" }, { status: 404 });
    }

    const previousLimit = org.spendingLimitMinorUnits;
    org.spendingLimitMinorUnits = newSpendingLimitMinorUnits;

    db.auditEvents.push({
      id: generateId("aud"),
      organizationId: session.organizationId,
      actorUserId: session.userId,
      actorEmail: session.email,
      action: "billing.spending_limit_updated",
      resourceType: "Organization",
      resourceId: org.id,
      details: `Updated spending limit from $${(previousLimit / 100).toFixed(2)} to $${(newSpendingLimitMinorUnits / 100).toFixed(2)}`,
      ipAddress: "127.0.0.1",
      timestamp: new Date().toISOString(),
    });

    writeDatabase(db);
    return NextResponse.json({ success: true, spendingLimitMinorUnits: newSpendingLimitMinorUnits });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
