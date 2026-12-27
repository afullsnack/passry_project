import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { customSession, emailOTP, phoneNumber, multiSession, twoFactor } from "better-auth/plugins";

import type { CoreDb } from "./db";

export function createAuth(db: CoreDb, secret: string, baseURL: string) {
  return betterAuth({
    secret,
    baseURL,
    database: drizzleAdapter(db as any, {
      provider: "sqlite",
    }),
    emailAndPassword: { enabled: true },
    socialProviders: {
      facebook: { enabled: false, clientId: "", clientSecret: "" },
      apple: { enabled: false, clientId: "", clientSecret: "" },
      google: { enabled: false, clientId: "", clientSecret: "" },
    },
    plugins: [
      customSession(async ({ user, session }) => {
        return { user, session };
      }),
      phoneNumber(),
      emailOTP({
        otpLength: 6,
        storeOTP: "hashed",
        sendVerificationOTP: async () => {
          // Placeholder: email sending implemented at app layer
        },
      }),
      multiSession({ maximumSessions: 5 }),
      twoFactor({
        issuer: "Passry",
        totpOptions: { digits: 6 },
      }),
    ],
    advanced: {
      cookies: {
        session_token: {
          attributes: {
            sameSite: "lax",
            secure: false,
          },
        },
      },
    },
  });
}

export type Auth = ReturnType<typeof createAuth>;
