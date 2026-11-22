import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const ACCESS_SECRET = new TextEncoder().encode(process.env.JWT_ACCESS_SECRET || "dev-access-secret-change-me");
const REFRESH_SECRET = new TextEncoder().encode(process.env.JWT_REFRESH_SECRET || "dev-refresh-secret-change-me");
const ACCESS_TTL = "15m";
const REFRESH_TTL = "7d";
const ACCESS_COOKIE = "vs_access";
const REFRESH_COOKIE = "vs_refresh";

export interface AuthUser {
  id: number;
  email: string;
  role: string;
}

// ---------- Password ----------
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function validatePasswordPolicy(password: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (password.length < 8) errors.push("Minimo 8 caracteres");
  if (!/[A-Z]/.test(password)) errors.push("Al menos una mayuscula");
  if (!/[a-z]/.test(password)) errors.push("Al menos una minuscula");
  if (!/[0-9]/.test(password)) errors.push("Al menos un numero");
  if (!/[^A-Za-z0-9]/.test(password)) errors.push("Al menos un simbodo especial");
  return { valid: errors.length === 0, errors };
}

// ---------- JWT ----------
export async function signAccessToken(user: AuthUser): Promise<string> {
  return new SignJWT({ sub: String(user.id), email: user.email, role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(ACCESS_TTL)
    .sign(ACCESS_SECRET);
}

export async function signRefreshToken(user: AuthUser): Promise<string> {
  return new SignJWT({ sub: String(user.id), email: user.email, role: user.role, type: "refresh" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(REFRESH_TTL)
    .sign(REFRESH_SECRET);
}

export async function verifyAccessToken(token: string): Promise<AuthUser | null> {
  try {
    const { payload } = await jwtVerify(token, ACCESS_SECRET);
    return {
      id: Number(payload.sub),
      email: payload.email as string,
      role: payload.role as string,
    };
  } catch {
    return null;
  }
}

export async function verifyRefreshToken(token: string): Promise<AuthUser | null> {
  try {
    const { payload } = await jwtVerify(token, REFRESH_SECRET);
    if (payload.type !== "refresh") return null;
    return {
      id: Number(payload.sub),
      email: payload.email as string,
      role: payload.role as string,
    };
  } catch {
    return null;
  }
}

// ---------- Cookies ----------
export function setAuthCookies(res: NextResponse, accessToken: string, refreshToken: string): void {
  const isProd = process.env.NODE_ENV === "production";
  res.cookies.set(ACCESS_COOKIE, accessToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: 15 * 60,
  });
  res.cookies.set(REFRESH_COOKIE, refreshToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
  });
}

export function clearAuthCookies(res: NextResponse): void {
  res.cookies.set(ACCESS_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  res.cookies.set(REFRESH_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
}

// ---------- Current user ----------
export async function getCurrentUser(req: NextRequest | Request): Promise<AuthUser | null> {
  let token: string | undefined;
  // NextRequest cookies
  if (req instanceof NextRequest) {
    token = req.cookies.get(ACCESS_COOKIE)?.value;
  } else {
    // fallback parse Cookie header
    const cookieHeader = req.headers.get("cookie") || "";
    const match = cookieHeader.match(new RegExp(`${ACCESS_COOKIE}=([^;]+)`));
    token = match ? decodeURIComponent(match[1]) : undefined;
  }
  if (!token) return null;
  return verifyAccessToken(token);
}

export async function requireAuth(req: NextRequest | Request): Promise<AuthUser | NextResponse> {
  const user = await getCurrentUser(req);
  if (!user) {
    return NextResponse.json({ error: "No autenticado" }, { status: 401 });
  }
  return user;
}

export async function requireAdmin(req: NextRequest | Request): Promise<AuthUser | NextResponse> {
  const res = await requireAuth(req);
  if (res instanceof NextResponse) return res;
  if (res.role !== "admin") {
    return NextResponse.json({ error: "Acceso denegado" }, { status: 403 });
  }
  return res;
}

// ---------- Rate limiter ----------
interface RateEntry {
  count: number;
  resetAt: number;
}
const rateMap = new Map<string, RateEntry>();

export function checkRateLimit(
  key: string,
  max: number,
  windowMs: number
): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  // cleanup expired
  if (rateMap.size > 1000) {
    for (const [k, v] of rateMap) {
      if (v.resetAt < now) rateMap.delete(k);
    }
  }
  const entry = rateMap.get(key);
  if (!entry || entry.resetAt < now) {
    const resetAt = now + windowMs;
    rateMap.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: max - 1, resetAt };
  }
  if (entry.count >= max) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  }
  entry.count += 1;
  return { allowed: true, remaining: max - entry.count, resetAt: entry.resetAt };
}

// re-export cookies helper for server components if needed
// Next 16 no longer exports ReadonlyRequestCookies from next/headers.
export { cookies as nextCookies };
