import { NextResponse } from "next/server";
import { getCurrentSession, canPerform } from "@/lib/auth";
import { readDatabase, writeDatabase } from "@/lib/db";
import { generateId } from "@/lib/crypto";
import { Project } from "@/lib/types";

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDatabase();
  // Tenant isolation: only return projects belonging to the user's organization
  const projects = db.projects.filter((p) => p.organizationId === session.organizationId);

  return NextResponse.json({ projects });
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
    const { name, description, environment, region } = await req.json();
    if (!name || !environment) {
      return NextResponse.json({ error: "Name and environment are required" }, { status: 400 });
    }

    const db = readDatabase();
    const newProject: Project = {
      id: generateId("proj"),
      organizationId: session.organizationId,
      name,
      description: description || "",
      environment: environment || "Development",
      region: region || "us-east-1",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.projects.push(newProject);
    db.auditEvents.push({
      id: generateId("aud"),
      organizationId: session.organizationId,
      actorUserId: session.userId,
      actorEmail: session.email,
      action: "project.created",
      resourceType: "Project",
      resourceId: newProject.id,
      details: `Created project ${name} in ${environment}`,
      ipAddress: "127.0.0.1",
      timestamp: new Date().toISOString(),
    });

    writeDatabase(db);
    return NextResponse.json({ project: newProject }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
