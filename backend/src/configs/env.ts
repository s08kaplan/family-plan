import process from "node:process";

process.loadEnvFile(".env");

function required(key: string): string {
  const val = process.env[key];
  if (!val) throw new Error(`Missing required env variable: ${key}`);
  return val;
}

export const env = {
  port: Number(process.env.PORT ?? 3001),
  nodeEnv: process.env.NODE_ENV ?? "development",
  databaseUrl: required("DATABASE_URL"),
  jwtSecret: new TextEncoder().encode(required("JWT_SECRET")),
  cookieName: process.env.AUTH_COOKIE_NAME ?? "family_plan_token",
  clientOrigin: process.env.CLIENT_ORIGIN ?? "http://localhost:3000",
};