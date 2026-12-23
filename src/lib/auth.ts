import "server-only";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { MongoClient } from "mongodb";
import { env } from "@/lib/env";

// Reuse one Mongo client across hot reloads / serverless invocations.
const globalForMongo = globalThis as unknown as { mongoClient?: MongoClient };
const client =
  globalForMongo.mongoClient ??
  new MongoClient(env.mongodbUri, { maxPoolSize: 10, serverSelectionTimeoutMS: 10000 });
if (process.env.NODE_ENV !== "production") globalForMongo.mongoClient = client;

const googleConfigured = Boolean(env.googleClientId && env.googleClientSecret);

export const auth = betterAuth({
  appName: "RentForge",
  baseURL: env.betterAuthUrl,
  secret: env.betterAuthSecret,
  database: mongodbAdapter(client.db()),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "customer",
        input: true,
      },
      phone: {
        type: "string",
        required: false,
        input: true,
      },
      address: {
        type: "string",
        required: false,
        input: true,
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          // Nobody can self-register as admin: only customer or owner.
          const role =
            (user as { role?: string }).role === "owner" ? "owner" : "customer";
          return { data: { ...user, role } };
        },
      },
    },
  },
  ...(googleConfigured
    ? {
        socialProviders: {
          google: {
            clientId: env.googleClientId,
            clientSecret: env.googleClientSecret,
          },
        },
      }
    : {}),
  plugins: [
    // Issues the JWTs the Express API verifies through /api/auth/jwks.
    jwt({
      jwt: {
        issuer: env.betterAuthUrl,
        audience: env.betterAuthUrl,
        expirationTime: "1h",
        definePayload: ({ user }) => ({
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image ?? null,
          role: (user as { role?: string }).role ?? "customer",
        }),
      },
    }),
    nextCookies(),
  ],
});

export type Session = typeof auth.$Infer.Session;
export type SessionUser = Session["user"] & {
  role?: string;
  phone?: string | null;
  address?: string | null;
};
