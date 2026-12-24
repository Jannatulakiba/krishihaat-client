import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { MongoClient } from "mongodb";

const globalForMongo = globalThis as unknown as { __krishihaatMongo?: MongoClient };
const client = globalForMongo.__krishihaatMongo ?? new MongoClient(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/krishihaat");
if (process.env.NODE_ENV !== "production") globalForMongo.__krishihaatMongo = client;

const optional = { type: "string", required: false } as const;
const trustedOrigins = [
  process.env.BETTER_AUTH_URL,
  process.env.NEXT_PUBLIC_APP_URL,
  "http://localhost:3000",
  "https://krishihaat-client-rouge.vercel.app",
]
  .filter((origin): origin is string => Boolean(origin))
  .map((origin) => origin.replace(/\/+$/, ""));

export const auth = betterAuth({
  database: mongodbAdapter(client.db("Krishihat")),
  trustedOrigins,
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  socialProviders: {
    google: { clientId: process.env.GOOGLE_CLIENT_ID ?? "", clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "" },
  },
  user: {
    additionalFields: {
      role: { type: "string", defaultValue: "user" },
      phone: optional, district: optional, address: optional, farmName: optional,
      isVerified: { type: "boolean", defaultValue: false, input: false },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const u = user as typeof user & { role?: string; farmName?: string };
          const role = u.role === "operator" ? "operator" : "user";
          if (role === "operator" && !u.farmName?.trim())
            throw new APIError("BAD_REQUEST", { message: "Farm / Group Name is required" });
          return { data: { ...user, role } };
        },
      },
      update: {
        // role can never be changed from the client
        before: async (user) => {
          const { role: _role, ...data } = user as Record<string, unknown>;
          return { data };
        },
      },
    },
  },
  plugins: [jwt(), nextCookies()],
});
