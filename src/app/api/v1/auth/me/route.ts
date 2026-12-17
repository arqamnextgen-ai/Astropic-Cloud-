import { NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth";
import { readDatabase } from "@/lib/db";

export async function GET() {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ authenticated: false, user: null }, { status: 401 });
  }

  const db = readDatabase();
  const user = db.users.find((u) => u.id === session.userId);
  const org = db.organizations.find((o) => o.id === session.organizationId);

  return NextResponse.json({
    authenticated: true,
    user: user ? { id: user.id, email: user.email, fullName: user.fullName } : null,
    organization: org || null,
    role: session.role,
  });
}
