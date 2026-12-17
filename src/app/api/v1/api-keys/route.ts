import { NextResponse } from "next/server";
import { getCurrentSession, canPerform } from "@/lib/auth";
import { readDatabase, writeDatabase } from "@/lib/db";
import { generateApiKey, generateId } from "@/lib/crypto";
import { ApiKeyRecord } from "@/lib/types";

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = readDatabase();
  const keys = db.apiKeys
    .filter((k) => k.organizationId === session.organizationId)
    .map((k) => ({
      id: k.id,
      name: k.name,
      keyPrefix: k.keyPrefix,
      scopes: k.scopes,
      expiresAt: k.expiresAt,
      lastUsedAt: k.lastUsedAt,
      revoked: k.revoked,
      createdAt: k.createdAt,
    }));

  return NextResponse.json({ keys });
}

export async function POST(req: Request) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!canPerform(session.role, "Developer")) {
    return NextResponse.json({ error: "Forbidden: Developer role required to generate API keys" }, { status: 403 });
  }

  try {
    const { name, projectId, scopes } = await req.json();
    if (!name || !projectId) {
      return NextResponse.json({ error: "Key name and project ID are required" }, { status: 400 });
    }

    const { key, prefix, hash } = generateApiKey();
    const db = readDatabase();
    const keyId = generateId("key");

    const record: ApiKeyRecord = {
      id: keyId,
      organizationId: session.organizationId,
      projectId,
      name,
      keyPrefix: prefix,
      keyHash: hash,
      scopes: scopes || ["inference:read", "inference:write", "models:read"],
      expiresAt: new Date(Date.now() + 86400000 * 180).toISOString(),
      revoked: false,
      createdAt: new Date().toISOString(),
    };

    db.apiKeys.push(record);
    db.auditEvents.push({
      id: generateId("aud"),
      organizationId: session.organizationId,
      actorUserId: session.userId,
      actorEmail: session.email,
      action: "apikey.created",
      resourceType: "ApiKey",
      resourceId: keyId,
      details: `Generated API key '${name}' with prefix ${prefix}`,
      ipAddress: "127.0.0.1",
      timestamp: new Date().toISOString(),
    });

    writeDatabase(db);

    // Return the secret key ONCE. It is never stored in plaintext and cannot be retrieved again.
    return NextResponse.json({
      success: true,
      secretKey: key, // Shown only once
      keyRecord: {
        id: record.id,
        name: record.name,
        keyPrefix: record.keyPrefix,
        scopes: record.scopes,
        createdAt: record.createdAt,
      },
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!canPerform(session.role, "Administrator")) {
    return NextResponse.json({ error: "Forbidden: Administrator role required" }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Key ID required" }, { status: 400 });
  }

  const db = readDatabase();
  const key = db.apiKeys.find((k) => k.id === id && k.organizationId === session.organizationId);

  if (!key) {
    return NextResponse.json({ error: "Key not found" }, { status: 404 });
  }

  key.revoked = true;
  db.auditEvents.push({
    id: generateId("aud"),
    organizationId: session.organizationId,
    actorUserId: session.userId,
    actorEmail: session.email,
    action: "apikey.revoked",
    resourceType: "ApiKey",
    resourceId: id,
    details: `Revoked API key '${key.name}'`,
    ipAddress: "127.0.0.1",
    timestamp: new Date().toISOString(),
  });

  writeDatabase(db);
  return NextResponse.json({ success: true, message: `Key ${key.name} revoked` });
}
