import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { admin } from "better-auth/plugins";
import { PrismaClient } from "@prisma/client";

const authPrisma = new PrismaClient();

export type AppRole = "CUSTOMER" | "DISTRIBUTOR" | "STAFF" | "ADMIN";

export const APP_ROLES: readonly AppRole[] = [
  "CUSTOMER",
  "DISTRIBUTOR",
  "STAFF",
  "ADMIN",
] as const;

export const auth: any = betterAuth({
  database: prismaAdapter(authPrisma, {
    provider: "postgresql",
  }),
  basePath: "/api/auth",
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:4000/api/auth",
  secret:
    process.env.BETTER_AUTH_SECRET ||
    "zenith-energy-enzymes-super-secure-auth-secret-key-2026",
  trustedOrigins: [
    process.env.APP_URL || "http://localhost:3000",
    "https://zezymes.vercel.app",
    "http://localhost:3000",
    "http://localhost:4000",
  ],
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
  ],
});

export type AuthSession = any;
