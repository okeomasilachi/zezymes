import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "@zenith/database";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        defaultValue: "CUSTOMER",
      },
    },
  },
  secret:
    process.env.BETTER_AUTH_SECRET ||
    "zenith-energy-enzymes-secure-auth-secret-key-987654",
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
});
