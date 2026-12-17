import { NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth";
import { readDatabase } from "@/lib/db";

export async function GET(req: Request) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const resourceType = searchParams.get("resourceType");
  const action = searchParams.get("action");

  const db = readDatabase();
  let events = db.auditEvents.filter((a) => a.organizationId === session.organizationId);

  if (resourceType) {
    events = events.filter((e) => e.resourceType.toLowerCase() === resourceType.toLowerCase());
  }

  if (action) {
    events = events.filter((e) => e.action.toLowerCase().includes(action.toLowerCase()));
  }

  return NextResponse.json({ events: events.slice(-50).reverse() });
}
