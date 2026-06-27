import bcrypt from "bcryptjs";
import { jwtVerify, SignJWT } from "jose";
import { NextRequest } from "next/server";

const TOKEN_COOKIE = "ozair_khan_news_admin_token";

function jwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET is required");
  }
  return secret;
}

export function getAuthCookieName(): string {
  return TOKEN_COOKIE;
}

function jwtSecretKey(): Uint8Array {
  return new TextEncoder().encode(jwtSecret());
}

export async function signAdminToken(payload: { id: number; username: string; role: string }): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(jwtSecretKey());
}

export async function verifyAdminToken(token: string): Promise<{ id: number; username: string; role: string } | null> {
  try {
    const { payload } = await jwtVerify(token, jwtSecretKey(), { algorithms: ["HS256"] });
    if (
      typeof payload.id !== "number" ||
      typeof payload.username !== "string" ||
      typeof payload.role !== "string"
    ) {
      return null;
    }

    return { id: payload.id, username: payload.username, role: payload.role };
  } catch {
    return null;
  }
}

export async function isAdminRequest(request: NextRequest): Promise<boolean> {
  const token = request.cookies.get(TOKEN_COOKIE)?.value;
  if (!token) {
    return false;
  }

  return Boolean(await verifyAdminToken(token));
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  if (hash.startsWith("$2")) {
    return bcrypt.compare(plain, hash);
  }

  return plain === hash;
}
