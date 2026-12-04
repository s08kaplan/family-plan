import { SignJWT, jwtVerify } from "jose";
import { env } from "../configs/env.js";

export interface JwtPayload {
  sub: string;
  email: string;
  role: string;
}

const ALG = "HS256";

export async function signAuthToken(payload: JwtPayload, expiresIn = "7d"): Promise<string> {
  return new SignJWT({ email: payload.email, role: payload.role })
    .setProtectedHeader({ alg: ALG })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(env.jwtSecret);
}

export async function verifyAuthToken(token: string): Promise<JwtPayload | null> {
  try {
    const { payload } = await jwtVerify(token, env.jwtSecret, { algorithms: [ALG] });
    if (!payload.sub || typeof payload.email !== "string" || typeof payload.role !== "string") {
      return null;
    }
    return {
      sub: payload.sub,
      email: payload.email,
      role: payload.role,
    };
  } catch {
    return null;
  }
}