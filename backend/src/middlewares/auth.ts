import type { MiddlewareHandler } from "hono";
import { getCookie } from "hono/cookie";
import { verifyAuthToken, type JwtPayload } from "../auth/jwt.js";
import { env } from "../configs/env.js";

export type AuthVariables = {
  authUser: JwtPayload;
};

export const requireAuth: MiddlewareHandler<{ Variables: AuthVariables }> = async (c, next) => {
  const token = getCookie(c, env.cookieName);
  if (!token) {
    return c.json({ success: false, error: "Authentication required" }, 401);
  }

  const user = await verifyAuthToken(token);
  if (!user) {
    return c.json({ success: false, error: "Invalid or expired session" }, 401);
  }

  c.set("authUser", user);
  await next();
};

export const requireRole = (...allowedRoles: string[]): MiddlewareHandler<{ Variables: AuthVariables }> => {
  return async (c, next) => {
    const authUser = c.get("authUser");
    if (!authUser || !allowedRoles.includes(authUser.role)) {
      return c.json({ success: false, error: "Forbidden" }, 403);
    }
    await next();
  };
};