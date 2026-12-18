export const ADMIN_COOKIE_NAME = "planroot_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getSecret(): string {
  return process.env.ADMIN_AUTH_SECRET || "planroot-beyond-borders-session-secret-2026";
}

export function getAdminCredentials(): { username: string; password: string } {
  return {
    username: process.env.ADMIN_USERNAME || "admin",
    password: process.env.ADMIN_PASSWORD || "PlanRoot@2026",
  };
}

function constantTimeEquals(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function signValue(payload: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await globalThis.crypto.subtle.importKey(
    "raw",
    enc.encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sigBuffer = await globalThis.crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return toBase64Url(new Uint8Array(sigBuffer));
}

export async function createAdminToken(username: string): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `${username}|${exp}`;
  const sig = await signValue(payload);
  return `${payload}.${sig}`;
}

export async function verifyAdminToken(
  token: string | undefined | null
): Promise<{ valid: boolean; username?: string }> {
  if (!token) return { valid: false };
  const dotIndex = token.lastIndexOf(".");
  if (dotIndex <= 0) return { valid: false };

  const payload = token.slice(0, dotIndex);
  const providedSig = token.slice(dotIndex + 1);
  const sepIndex = payload.lastIndexOf("|");
  if (sepIndex <= 0) return { valid: false };

  const username = payload.slice(0, sepIndex);
  const expStr = payload.slice(sepIndex + 1);
  const exp = Number(expStr);
  if (!username || !Number.isFinite(exp)) return { valid: false };
  if (Math.floor(Date.now() / 1000) > exp) return { valid: false };

  const expectedSig = await signValue(payload);
  if (!constantTimeEquals(providedSig, expectedSig)) {
    return { valid: false };
  }

  return { valid: true, username };
}

export function validateAdminCredentials(username: string, password: string): boolean {
  const expected = getAdminCredentials();
  return (
    constantTimeEquals(username.trim(), expected.username) &&
    constantTimeEquals(password, expected.password)
  );
}

export function extractCookieFromHeader(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  const parts = cookieHeader.split(";");
  for (const part of parts) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    if (k === name) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return null;
}

export async function isAuthenticatedAdminRequest(request: Request): Promise<boolean> {
  const token = extractCookieFromHeader(request.headers.get("cookie"), ADMIN_COOKIE_NAME);
  const result = await verifyAdminToken(token);
  return result.valid;
}
