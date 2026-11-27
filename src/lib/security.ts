import { NextRequest } from "next/server";

export const securityHeaders: Record<string, string> = {
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
  "Content-Security-Policy":
    "default-src 'self'; img-src 'self' data: https:; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; connect-src 'self' https:; frame-ancestors 'none';",
};

export function sanitizeString(input: string): string {
  return input.replace(/[<>\"'`]/g, "").trim();
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function verifyOrigin(req: NextRequest | Request): boolean {
  const base = process.env.NEXT_PUBLIC_BASE_URL;
  if (!base) return true; // sin configuracion, no bloquear
  const origin = req.headers.get("origin");
  const referer = req.headers.get("referer");
  const target = new URL(base).origin;
  if (origin) return origin === target;
  if (referer) {
    try {
      return new URL(referer).origin === target;
    } catch {
      return false;
    }
  }
  return false;
}
