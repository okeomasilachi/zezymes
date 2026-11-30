import { PrismaClient } from "@prisma/client";

export type AppRole = "CUSTOMER" | "DISTRIBUTOR" | "STAFF" | "ADMIN";

export const APP_ROLES: readonly AppRole[] = [
  "CUSTOMER",
  "DISTRIBUTOR",
  "STAFF",
  "ADMIN",
] as const;

const authPrisma = new PrismaClient();
const dynamicImport = new Function("specifier", "return import(specifier)") as (
  specifier: string,
) => Promise<any>;

let authInstancePromise: Promise<any> | null = null;

export function getAuth(): Promise<any> {
  if (!authInstancePromise) {
    authInstancePromise = (async () => {
      const [{ betterAuth }, { prismaAdapter }, { admin }] = await Promise.all([
        dynamicImport("better-auth"),
        dynamicImport("better-auth/adapters/prisma"),
        dynamicImport("better-auth/plugins"),
      ]);

      return betterAuth({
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
    })();
  }
  return authInstancePromise;
}

export async function getBetterAuthNode() {
  return dynamicImport("better-auth/node");
}

export type AuthSession = any;
