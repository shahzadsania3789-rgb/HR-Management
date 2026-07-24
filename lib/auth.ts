import { NextRequest } from "next/server";
import { verifyAccessToken, JwtPayload } from "./jwt";

// =========================
// Authenticated User
// =========================

export type AuthUser = JwtPayload;

// =========================
// Get Token From Header
// =========================

export function getTokenFromRequest(request: NextRequest): string | null {
  const authorization = request.headers.get("authorization");

  if (!authorization) {
    return null;
  }

  if (!authorization.startsWith("Bearer ")) {
    return null;
  }

  return authorization.split(" ")[1];
}

// =========================
// Authenticate User
// =========================

export function authenticate(request: NextRequest): AuthUser {
  const token = getTokenFromRequest(request);

  if (!token) {
    throw new Error("Authentication required.");
  }

  try {
    return verifyAccessToken(token) as AuthUser;
  } catch {
    throw new Error("Invalid or expired access token.");
  }
}