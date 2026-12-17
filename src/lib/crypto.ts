import crypto from "crypto";

export function hashPassword(password: string, salt: string = "astropic_salt"): string {
  return crypto.createHmac("sha256", salt).update(password).digest("hex");
}

export function generateApiKey(): { key: string; prefix: string; hash: string } {
  const rawHex = crypto.randomBytes(24).toString("hex");
  const key = `ast_live_${rawHex}`;
  const prefix = key.slice(0, 14) + "...";
  const hash = crypto.createHash("sha256").update(key).digest("hex");
  return { key, prefix, hash };
}

export function hashApiKey(key: string): string {
  return crypto.createHash("sha256").update(key).digest("hex");
}

export function generateId(prefix: string = "id"): string {
  return `${prefix}_${crypto.randomBytes(8).toString("hex")}`;
}

export function generateChecksum(data: string): string {
  return crypto.createHash("sha256").update(data).digest("hex");
}
