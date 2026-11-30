import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { admin } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { prisma } from "@zenith/database";

export type AppRole = "CUSTOMER" | "DISTRIBUTOR" | "STAFF" | "ADMIN";

export const APP_ROLES: readonly AppRole[] = [
  "CUSTOMER",
  "DISTRIBUTOR",
  "STAFF",
  "ADMIN",
] as const;

const vercelUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : undefined;

const baseURL =
  process.env.BETTER_AUTH_URL ||
  process.env.NEXT_PUBLIC_APP_URL ||
  vercelUrl ||
  "http://localhost:3000";

const trustedOrigins = Array.from(
  new Set(
    [
      "http://localhost:3000",
      "https://zezymes.vercel.app",
      process.env.NEXT_PUBLIC_APP_URL,
      process.env.APP_URL,
      vercelUrl,
    ].filter((v): v is string => Boolean(v)),
  ),
);

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  basePath: "/api/auth",
  baseURL,
  trustedOrigins,
  secret:
    process.env.BETTER_AUTH_SECRET ||
    "zenith-energy-enzymes-super-secure-auth-secret-key-2026",
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: false,
    minPasswordLength: 8,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        defaultValue: "CUSTOMER",
        input: false,
      },
    },
  },
  plugins: [
    admin({
      defaultRole: "CUSTOMER",
      adminRoles: ["ADMIN"],
    }),
    nextCookies(),
  ],
});

export type AuthSession = typeof auth.$Infer.Session;
