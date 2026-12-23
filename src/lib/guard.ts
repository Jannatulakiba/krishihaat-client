import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";

export async function requireRole(role: "user" | "operator" | "admin") {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  if (session.user.role !== role) redirect(`/dashboard/${session.user.role}`);
  return session.user;
}