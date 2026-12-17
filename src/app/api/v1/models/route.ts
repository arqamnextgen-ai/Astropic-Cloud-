import { NextResponse } from "next/server";
import { getCurrentSession, canPerform } from "@/lib/auth";
import { readDatabase, writeDatabase } from "@/lib/db";
import { generateId, generateChecksum } from "@/lib/crypto";
import { Model, ModelVersion } from "@/lib/types";

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDatabase();
  const models = db.models.filter((m) => m.organizationId === session.organizationId);

  return NextResponse.json({ models });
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
    const { name, description, family, taskType, license, isSelfTrained, initialVersion } = body;

    if (!name || !taskType) {
      return NextResponse.json({ error: "Model name and task type are required" }, { status: 400 });
    }

    const db = readDatabase();
    const modelId = generateId("mod");
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    const defaultVersion: ModelVersion = {
      id: generateId("ver"),
      version: initialVersion?.version || "v1.0.0",
      framework: initialVersion?.framework || "PyTorch",
      artifactReference: initialVersion?.artifactReference || `s3://astropic-weights/${slug}/v1.0.0/`,
      artifactSizeBytes: initialVersion?.artifactSizeBytes || 4200000000,
      checksumSha256: generateChecksum(slug + "-v1.0.0"),
      runtimeCompatibility: initialVersion?.runtimeCompatibility || ["Astropic-Local-Runtime", "vLLM-Engine"],
      approved: false, // Must be explicitly verified
      modelCard: initialVersion?.modelCard || `# ${name}\n\nTask: ${taskType}\nArchitecture: ${family || "Transformer"}`,
      createdAt: new Date().toISOString(),
    };

    const newModel: Model = {
      id: modelId,
      organizationId: session.organizationId,
      name,
      slug,
      description: description || "",
      family: family || "Astropic-Foundation",
      taskType,
      license: license || "Apache-2.0",
      isSelfTrained: Boolean(isSelfTrained),
      tags: body.tags || [taskType.toLowerCase()],
      versions: [defaultVersion],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.models.push(newModel);
    db.auditEvents.push({
      id: generateId("aud"),
      organizationId: session.organizationId,
      actorUserId: session.userId,
      actorEmail: session.email,
      action: "model.registered",
      resourceType: "Model",
      resourceId: newModel.id,
      details: `Registered model ${name} (${taskType})`,
      ipAddress: "127.0.0.1",
      timestamp: new Date().toISOString(),
    });

    writeDatabase(db);
    return NextResponse.json({ model: newModel }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
