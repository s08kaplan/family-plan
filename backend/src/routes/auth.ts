import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { setCookie, deleteCookie } from "hono/cookie";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "../configs/dbConnection.js";
import { users } from "../schema/user.js";
import { signAuthToken } from "../auth/jwt.js";
import { requireAuth, type AuthVariables } from "../middlewares/auth.js";
import { env } from "../configs/env.js";

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

const registerSchema = z.object({
  firstName: z.string().trim().min(1),
  lastName: z.string().trim().min(1),
  email: z.string().email(),
  password: z.string().min(6).max(64),
  image: z.string().trim().optional().nullable(),
});

function cookieOptions() {
  const isProd = env.nodeEnv === "production";
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? ("none" as const) : ("lax" as const),
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  };
}

export const authRouter = new Hono<{ Variables: AuthVariables }>();

authRouter.post("/register", zValidator("json", registerSchema), async (c) => {
  const body = c.req.valid("json");
  const existing = await db.select({ id: users.id }).from(users).where(eq(users.email, body.email));
  if (existing.length > 0) {
    return c.json({ success: false, error: "Email is already registered" }, 409);
  }

  const passwordHash = await bcrypt.hash(body.password, 12);
  const [created] = await db
    .insert(users)
    .values({
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      password: passwordHash,
      image: body.image ?? null,
      role: "user",
    })
    .returning({
      id: users.id,
      firstName: users.firstName,
      lastName: users.lastName,
      email: users.email,
      image: users.image,
      role: users.role,
    });

  const token = await signAuthToken({ sub: created.id, email: created.email, role: created.role ?? "user" });
  setCookie(c, env.cookieName, token, cookieOptions());

  return c.json({ success: true, data: created, message: "Registered successfully" }, 201);
});

authRouter.post("/login", zValidator("json", loginSchema), async (c) => {
  const { email, password } = c.req.valid("json");
  const [found] = await db.select().from(users).where(eq(users.email, email));

  if (!found || !found.password) {
    return c.json({ success: false, error: "Invalid email or password" }, 401);
  }

  const valid = await bcrypt.compare(password, found.password);
  if (!valid) {
    return c.json({ success: false, error: "Invalid email or password" }, 401);
  }

  const role = found.role ?? "user";
  const token = await signAuthToken({ sub: found.id, email: found.email, role });
  setCookie(c, env.cookieName, token, cookieOptions());

  return c.json({
    success: true,
    data: {
      id: found.id,
      firstName: found.firstName,
      lastName: found.lastName,
      email: found.email,
      image: found.image,
      role,
    },
    message: "Logged in successfully",
  });
});

authRouter.post("/logout", (c) => {
  deleteCookie(c, env.cookieName, {
    path: "/",
    secure: env.nodeEnv === "production",
    sameSite: env.nodeEnv === "production" ? "none" : "lax",
  });
  return c.json({ success: true, message: "Logged out" });
});

authRouter.get("/me", requireAuth, async (c) => {
  const { sub } = c.get("authUser");
  const [user] = await db
    .select({
      id: users.id,
      firstName: users.firstName,
      lastName: users.lastName,
      email: users.email,
      image: users.image,
      role: users.role,
    })
    .from(users)
    .where(eq(users.id, sub));

  if (!user) {
    return c.json({ success: false, error: "User not found" }, 404);
  }

  return c.json({ success: true, data: user });
});