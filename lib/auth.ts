import { NextRequest } from "next/server";
import { verifyToken } from "./jwt";

export interface AuthUser {
  userId: number;
  email: string;
  role: string;
}

export function authenticate(request: NextRequest): AuthUser {
  const authorization = request.headers.get("authorization");

  if (!authorization || !authorization.startsWith("Bearer ")) {
    throw new Error("Authentication required");
  }

  const token = authorization.split(" ")[1];

  return verifyToken(token) as AuthUser;
}