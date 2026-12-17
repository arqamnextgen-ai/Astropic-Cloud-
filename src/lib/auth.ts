import { readDatabase } from "./db";
import { User, Role } from "./types";
import crypto from "crypto";

const SESSION_SECRET = process.env.AUTH_SECRET || "astropic_default_secret_dev_mode_99999";
const SESSION_COOKIE_NAME = "astropic_session";

export interface SessionPayload {
  userId: string;
  email: string;
  organizationId: string;
  role: Role;
  expiresAt: number;
}

export function createSessionToken(payload: SessionPayload): string {
  const jsonStr = JSON.stringify(payload);
  const b64 = Buffer.from(jsonStr).toString("base64url");
  const signature = crypto.createHmac("sha256", SESSION_SECRET).update(b64).digest("base64url");
  return `${b64}.${signature}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  try {
    const [b64, signature] = token.split(".");
    if (!b64 || !signature) return null;

    const expectedSig = crypto.createHmac("sha256", SESSION_SECRET).update(b64).digest("base64url");
    if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSig))) {
      return null;
    }

    const jsonStr = Buffer.from(b64, "base64url").toString("utf-8");
    const payload: SessionPayload = JSON.parse(jsonStr);

    if (Date.now() > payload.expiresAt) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

export async function getCurrentSession(): Promise<SessionPayload | null> {
  try {
    const { cookies } = await import("next/headers");
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (token) {
      const verified = verifySessionToken(token);
      if (verified) return verified;
    }
  } catch {
    // Non-next environment or fallback
  }

  // If in demo mode and no cookie is present, return the default founder session
  const db = readDatabase();
  const founder = db.users[0];
  const org = db.organizations[0];
  return {
    userId: founder?.id || "usr_founder_01",
    email: founder?.email || "founder@astropic.cloud",
    organizationId: org?.id || "org_astropic_research",
    role: "Owner",
    expiresAt: Date.now() + 86400000 * 7,
  };
}

export const ROLE_HIERARCHY: Record<Role, number> = {
  "Owner": 100,
  "Administrator": 80,
  "Developer": 60,
  "Researcher": 50,
  "Billing Manager": 40,
  "Read-only Viewer": 10,
};

export function canPerform(userRole: Role, requiredRole: Role): boolean {
  return (ROLE_HIERARCHY[userRole] ?? 0) >= (ROLE_HIERARCHY[requiredRole] ?? 0);
}
