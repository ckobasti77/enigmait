import crypto from "node:crypto";
import { cookies } from "next/headers";

export const DVISION_COOKIE_NAME = "dvision_portal_session";
const SESSION_PAYLOAD = "dvision-authorized-v1";

function getAccessPassword(): string | null {
  const pw = process.env.DVISION_ACCESS_PASSWORD?.trim();
  return pw && pw.length > 0 ? pw : null;
}

function getSigningSecret(): string | null {
  const explicit = process.env.DVISION_SESSION_SECRET?.trim();
  if (explicit && explicit.length >= 16) return explicit;
  const pw = getAccessPassword();
  if (!pw) return null;
  return crypto.createHash("sha256").update(`dvision-key::${pw}`).digest("hex");
}

function sha256Buffer(value: string): Buffer {
  return crypto.createHash("sha256").update(value, "utf8").digest();
}

export function verifyDvisionPassword(candidate: string): boolean {
  const expected = getAccessPassword();
  if (!expected) return false;
  const a = sha256Buffer(candidate.trim());
  const b = sha256Buffer(expected);
  return crypto.timingSafeEqual(a, b);
}

export function createSessionToken(): string | null {
  const secret = getSigningSecret();
  if (!secret) return null;
  const sig = crypto
    .createHmac("sha256", secret)
    .update(SESSION_PAYLOAD)
    .digest("hex");
  return `${SESSION_PAYLOAD}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const expected = createSessionToken();
  if (!expected) return false;
  const a = sha256Buffer(token);
  const b = sha256Buffer(expected);
  return crypto.timingSafeEqual(a, b);
}

export async function hasValidDvisionSession(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(DVISION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
