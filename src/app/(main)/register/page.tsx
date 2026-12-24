import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import RegisterForm from "./RegisterForm";

export default async function RegisterPage() {
  if (await auth.api.getSession({ headers: await headers() })) redirect("/dashboard");
  return (
    <section className="mx-auto max-w-md px-4 py-12">
      <h1 className="page-title mb-6">Create your account</h1>
      <RegisterForm />
    </section>
  );
}
