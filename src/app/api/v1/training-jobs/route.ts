import { NextResponse } from "next/server";
import { getCurrentSession, canPerform } from "@/lib/auth";
import { readDatabase, writeDatabase } from "@/lib/db";
import { generateId } from "@/lib/crypto";
import { TrainingJob } from "@/lib/types";

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDatabase();
  const jobs = db.trainingJobs.filter((j) => j.organizationId === session.organizationId);

  return NextResponse.json({ jobs });
}

export async function POST(req: Request) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!canPerform(session.role, "Researcher")) {
    return NextResponse.json({ error: "Forbidden: Researcher role required" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { name, projectId, modelSource, datasetId, framework, hardware, hyperparameters, budgetLimitMinorUnits } = body;

    if (!name || !projectId || !modelSource || !datasetId) {
      return NextResponse.json({ error: "Name, project, model source, and dataset are required" }, { status: 400 });
    }

    const db = readDatabase();
    const jobId = generateId("job");

    const newJob: TrainingJob = {
      id: jobId,
      organizationId: session.organizationId,
      projectId,
      name,
      modelSource,
      datasetId,
      framework: framework || "PyTorch DDP",
      runtimeImage: "nvcr.io/nvidia/pytorch:24.01-py3",
      hardware: hardware || {
        gpuType: "NVIDIA A100-SXM4-80GB",
        gpuCount: 2,
        cpuCores: 16,
        ramGb: 64,
      },
      hyperparameters: hyperparameters || { lr: 0.00005, batch_size: 32, epochs: 3 },
      status: "QUEUED",
      budgetLimitMinorUnits: budgetLimitMinorUnits || 5000,
      estimatedCostMinorUnits: 2400,
      maxRuntimeMinutes: 240,
      startedAt: new Date().toISOString(),
      logs: [
        `[${new Date().toISOString()}] Training job ${jobId} submitted to cluster queue.`,
        `[${new Date().toISOString()}] Validating dataset access and GPU allocation quota...`,
        `[${new Date().toISOString()}] Provisioning container environment. Status: QUEUED.`,
      ],
      createdAt: new Date().toISOString(),
    };

    db.trainingJobs.push(newJob);
    db.auditEvents.push({
      id: generateId("aud"),
      organizationId: session.organizationId,
      actorUserId: session.userId,
      actorEmail: session.email,
      action: "training.submitted",
      resourceType: "TrainingJob",
      resourceId: jobId,
      details: `Submitted training job ${name} (${newJob.framework})`,
      ipAddress: "127.0.0.1",
      timestamp: new Date().toISOString(),
    });

    writeDatabase(db);
    return NextResponse.json({ job: newJob }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
