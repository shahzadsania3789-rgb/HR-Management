import jwt, { Secret, SignOptions } from "jsonwebtoken";

// =========================
// Secrets
// =========================

const ACCESS_TOKEN_SECRET: Secret =
  process.env.JWT_ACCESS_SECRET as Secret;

const REFRESH_TOKEN_SECRET: Secret =
  process.env.JWT_REFRESH_SECRET as Secret;

// =========================
// Expiry
// =========================

const ACCESS_TOKEN_EXPIRES_IN: SignOptions["expiresIn"] =
  (process.env.JWT_ACCESS_EXPIRES_IN as SignOptions["expiresIn"]) || "15m";

const REFRESH_TOKEN_EXPIRES_IN: SignOptions["expiresIn"] =
  (process.env.JWT_REFRESH_EXPIRES_IN as SignOptions["expiresIn"]) || "7d";

// =========================
// Payload Interface
// =========================

export interface JwtPayload {
  userId: number;
  email: string;
  role: string;
}

// =========================
// Generate Access Token
// =========================

export function generateAccessToken(payload: JwtPayload) {
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, {
    expiresIn: ACCESS_TOKEN_EXPIRES_IN,
  });
}

// =========================
// Generate Refresh Token
// =========================

export function generateRefreshToken(payload: JwtPayload) {
  return jwt.sign(payload, REFRESH_TOKEN_SECRET, {
    expiresIn: REFRESH_TOKEN_EXPIRES_IN,
  });
}

// =========================
// Verify Access Token
// =========================

export function verifyAccessToken(token: string) {
  return jwt.verify(token, ACCESS_TOKEN_SECRET);
}

// =========================
// Verify Refresh Token
// =========================

export function verifyRefreshToken(token: string) {
  return jwt.verify(token, REFRESH_TOKEN_SECRET);
}