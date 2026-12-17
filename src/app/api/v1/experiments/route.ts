import { NextResponse } from "next/server";
import { getCurrentSession, canPerform } from "@/lib/auth";
import { readDatabase, writeDatabase } from "@/lib/db";
import { generateId } from "@/lib/crypto";
import { Experiment } from "@/lib/types";

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDatabase();
  const experiments = db.experiments.filter((e) => e.organizationId === session.organizationId);

  return NextResponse.json({ experiments });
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
    const { name, projectId, modelId, datasetId, hyperparameters, hardwareInfo } = body;

    const db = readDatabase();
    const expId = generateId("exp");

    const newExp: Experiment = {
      id: expId,
      organizationId: session.organizationId,
      projectId,
      name,
      modelId,
      datasetId,
      hyperparameters: hyperparameters || { lr: 0.0001, scheduler: "linear" },
      metrics: {
        loss: 1.12,
        evalLoss: 1.18,
        accuracy: 0.792,
        step: 100,
        epoch: 1,
      },
      status: "Running",
      hardwareInfo: hardwareInfo || "2x NVIDIA A100-SXM4",
      durationSeconds: 300,
      createdAt: new Date().toISOString(),
    };

    db.experiments.push(newExp);
    writeDatabase(db);
    return NextResponse.json({ experiment: newExp }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
