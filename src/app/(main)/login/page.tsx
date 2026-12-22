import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import LoginForm from "./LoginForm";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next = "" } = await searchParams;
  // only allow paths inside this site
  const target = /^\/(?!\/)[\w\-/]*$/.test(next) ? next : "/dashboard";
  if (await auth.api.getSession({ headers: await headers() })) redirect(target);
  return (
    <section className="mx-auto max-w-md px-4 py-12">
      <h1 className="mb-6 text-3xl font-bold">Welcome back</h1>
      <LoginForm next={target} />
    </section>
  );
}
