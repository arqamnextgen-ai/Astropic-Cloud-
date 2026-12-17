import { NextResponse } from "next/server";
import { getCurrentSession, canPerform } from "@/lib/auth";
import { readDatabase, writeDatabase } from "@/lib/db";
import { generateId } from "@/lib/crypto";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const db = readDatabase();
  const deployment = db.deployments.find(
    (d) => d.id === id && d.organizationId === session.organizationId
  );

  if (!deployment) {
    return NextResponse.json({ error: "Deployment not found" }, { status: 404 });
  }

  return NextResponse.json({ deployment });
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!canPerform(session.role, "Developer")) {
    return NextResponse.json({ error: "Forbidden: Developer role required" }, { status: 403 });
  }

  const { id } = await params;
  const body = await req.json();
  const db = readDatabase();
  const index = db.deployments.findIndex(
    (d) => d.id === id && d.organizationId === session.organizationId
  );

  if (index === -1) {
    return NextResponse.json({ error: "Deployment not found" }, { status: 404 });
  }

  const dep = db.deployments[index];
  if (body.action === "stop") {
    dep.status = "Stopped";
  } else if (body.action === "start") {
    dep.status = "Healthy";
  } else if (body.scalingPolicy) {
    dep.scalingPolicy = { ...dep.scalingPolicy, ...body.scalingPolicy };
  }

  dep.updatedAt = new Date().toISOString();
  db.deployments[index] = dep;

  db.auditEvents.push({
    id: generateId("aud"),
    organizationId: session.organizationId,
    actorUserId: session.userId,
    actorEmail: session.email,
    action: `deployment.${body.action || "updated"}`,
    resourceType: "Deployment",
    resourceId: id,
    details: `Deployment state updated: ${dep.status}`,
    ipAddress: "127.0.0.1",
    timestamp: new Date().toISOString(),
  });

  writeDatabase(db);
  return NextResponse.json({ deployment: dep });
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!canPerform(session.role, "Administrator")) {
    return NextResponse.json({ error: "Forbidden: Administrator role required for deprovisioning" }, { status: 403 });
  }

  const { id } = await params;
  const db = readDatabase();
  const index = db.deployments.findIndex(
    (d) => d.id === id && d.organizationId === session.organizationId
  );

  if (index === -1) {
    return NextResponse.json({ error: "Deployment not found" }, { status: 404 });
  }

  const [removed] = db.deployments.splice(index, 1);
  db.auditEvents.push({
    id: generateId("aud"),
    organizationId: session.organizationId,
    actorUserId: session.userId,
    actorEmail: session.email,
    action: "deployment.deleted",
    resourceType: "Deployment",
    resourceId: id,
    details: `Deprovisioned deployment ${removed.name}`,
    ipAddress: "127.0.0.1",
    timestamp: new Date().toISOString(),
  });

  writeDatabase(db);
  return NextResponse.json({ success: true, message: `Deployment ${removed.name} deprovisioned` });
}
