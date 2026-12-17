import { NextResponse } from "next/server";
import { getCurrentSession, canPerform } from "@/lib/auth";
import { readDatabase, writeDatabase } from "@/lib/db";
import { generateId } from "@/lib/crypto";
import { Deployment } from "@/lib/types";
import { ExternalProviderAdapter } from "@/lib/providers";

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDatabase();
  const deployments = db.deployments.filter((d) => d.organizationId === session.organizationId);

  return NextResponse.json({ deployments });
}

export async function POST(req: Request) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!canPerform(session.role, "Developer")) {
    return NextResponse.json({ error: "Forbidden: Developer role required" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const {
      name,
      projectId,
      modelId,
      modelVersionId,
      runtime,
      provider,
      region,
      computeSpec,
      scalingPolicy,
    } = body;

    if (!name || !projectId || !modelId || !modelVersionId || !provider) {
      return NextResponse.json({ error: "Missing required deployment fields" }, { status: 400 });
    }

    // Verify external provider credentials if external cloud provider is selected
    if (provider === "aws") {
      const check = ExternalProviderAdapter.checkAws();
      if (!check.available) {
        return NextResponse.json({
          error: "Cloud Provider Unavailable",
          details: check.message,
        }, { status: 422 });
      }
    } else if (provider === "gcp") {
      const check = ExternalProviderAdapter.checkGcp();
      if (!check.available) {
        return NextResponse.json({
          error: "Cloud Provider Unavailable",
          details: check.message,
        }, { status: 422 });
      }
    } else if (provider === "azure") {
      const check = ExternalProviderAdapter.checkAzure();
      if (!check.available) {
        return NextResponse.json({
          error: "Cloud Provider Unavailable",
          details: check.message,
        }, { status: 422 });
      }
    }

    const db = readDatabase();
    const depId = generateId("dep");

    const newDeployment: Deployment = {
      id: depId,
      organizationId: session.organizationId,
      projectId,
      name,
      modelId,
      modelVersionId,
      runtime: runtime || "Astropic-Local-Runtime",
      provider,
      region: region || "local-node",
      computeSpec: {
        cpuCores: computeSpec?.cpuCores || 4,
        memoryGb: computeSpec?.memoryGb || 16,
        gpuType: computeSpec?.gpuType || (provider === "local" ? "CPU / Local GPU" : "NVIDIA A100"),
        gpuCount: computeSpec?.gpuCount || 1,
      },
      scalingPolicy: {
        minReplicas: scalingPolicy?.minReplicas ?? 1,
        maxReplicas: scalingPolicy?.maxReplicas ?? 3,
        targetConcurrency: scalingPolicy?.targetConcurrency ?? 8,
      },
      status: "Healthy",
      endpointUrl: `/api/v1/inference/${depId}`,
      apiKeyProtected: true,
      metrics: {
        requestsTotal: 0,
        avgLatencyMs: 0,
        p95LatencyMs: 0,
        errorRatePercent: 0,
        activeReplicas: 1,
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.deployments.push(newDeployment);
    db.auditEvents.push({
      id: generateId("aud"),
      organizationId: session.organizationId,
      actorUserId: session.userId,
      actorEmail: session.email,
      action: "deployment.provisioned",
      resourceType: "Deployment",
      resourceId: depId,
      details: `Provisioned deployment ${name} on ${provider} (${region})`,
      ipAddress: "127.0.0.1",
      timestamp: new Date().toISOString(),
    });

    writeDatabase(db);
    return NextResponse.json({ deployment: newDeployment }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
