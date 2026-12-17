import { NextResponse } from "next/server";
import { getCurrentSession, canPerform } from "@/lib/auth";
import { readDatabase, writeDatabase } from "@/lib/db";
import { generateId, generateChecksum } from "@/lib/crypto";
import { Dataset } from "@/lib/types";

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDatabase();
  const datasets = db.datasets.filter((d) => d.organizationId === session.organizationId);

  return NextResponse.json({ datasets });
}

export async function POST(req: Request) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!canPerform(session.role, "Researcher")) {
    return NextResponse.json({ error: "Forbidden: Researcher or Developer role required" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const { name, projectId, taskType, format, sizeBytes, recordsCount, intendedUse, license } = body;

    if (!name || !projectId || !taskType) {
      return NextResponse.json({ error: "Name, project, and task type are required" }, { status: 400 });
    }

    const db = readDatabase();
    const dsId = generateId("ds");

    const newDataset: Dataset = {
      id: dsId,
      organizationId: session.organizationId,
      projectId,
      name,
      version: "v1.0",
      taskType,
      format: format || "JSONL",
      sizeBytes: sizeBytes || 12000000,
      checksumSha256: generateChecksum(name + dsId),
      recordsCount: recordsCount || 5000,
      storageRef: `local://datasets/${dsId}.${(format || "jsonl").toLowerCase()}`,
      sensitiveDataWarning: false,
      license: license || "Internal Research / Restricted",
      intendedUse: intendedUse || "Model training and benchmark evaluation.",
      createdAt: new Date().toISOString(),
    };

    db.datasets.push(newDataset);
    db.auditEvents.push({
      id: generateId("aud"),
      organizationId: session.organizationId,
      actorUserId: session.userId,
      actorEmail: session.email,
      action: "dataset.registered",
      resourceType: "Dataset",
      resourceId: dsId,
      details: `Registered dataset ${name} (${newDataset.recordsCount} records)`,
      ipAddress: "127.0.0.1",
      timestamp: new Date().toISOString(),
    });

    writeDatabase(db);
    return NextResponse.json({ dataset: newDataset }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
