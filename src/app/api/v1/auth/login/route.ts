import { NextResponse } from "next/server";
import { readDatabase } from "@/lib/db";
import { hashPassword } from "@/lib/crypto";
import { createSessionToken } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    const db = readDatabase();
    const user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());

    if (!user || user.passwordHash !== hashPassword(password)) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const member = db.members.find((m) => m.userId === user.id);
    const orgId = member ? member.organizationId : db.organizations[0]?.id || "org_default";
    const role = member ? member.role : "Developer";

    const token = createSessionToken({
      userId: user.id,
      email: user.email,
      organizationId: orgId,
      role: role,
      expiresAt: Date.now() + 86400000 * 7,
    });

    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
      },
      organizationId: orgId,
      role: role,
    });

    response.cookies.set("astropic_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 86400 * 7,
    });

    return response;
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
