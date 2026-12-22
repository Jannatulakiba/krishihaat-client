import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/krishihaat");
const optional = { type: "string", required: false } as const;

export const auth = betterAuth({
  database: mongodbAdapter(client.db()),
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
        before: async (user) => ({
          data: { ...user, role: (user as { role?: string }).role === "operator" ? "operator" : "user" },
        }),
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
