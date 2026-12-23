"use client";
import { useEffect, useState } from "react";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import Field from "@/components/Field";

export default function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    const { error } = await authClient.signIn.email({ email: String(f.get("email")), password: String(f.get("password")) });
    setBusy(false);
    if (error) return void toast.error(error.message ?? "Login failed. Check your email and password.");
    toast.success("Logged in");
    router.push(next);
    router.refresh();
  }


    useEffect(() => {
    const error = new URLSearchParams(window.location.search).get("error");
    if (!error) return;
    const timer = setTimeout(() => toast.error(error === "account_not_linked"
      ? "This email is registered with a password. Log in with your password."
      : "Google login failed. Try again."));
    return () => clearTimeout(timer);
  }, []);

  async function google() {
    const { error } = await authClient.signIn.social({
      provider: "google", callbackURL: next, errorCallbackURL: "/login",
    });
    if (error) toast.error("Google login failed. Try again.");
  }
  return (
    <div className="grid gap-4">
      <form onSubmit={onSubmit} className="grid gap-4">
        <Field label="Email" name="email" type="email" required />
        <Field label="Password" name="password" type="password" required />
        <button className="btn btn-primary" disabled={busy}>{busy ? "Logging in" : "Login"}</button>
      </form>
      <button onClick={google} className="btn btn-outline">Continue with Google</button>
      <p className="text-center">New here? <Link href="/register" className="link link-primary">Register</Link></p>
    </div>
  );
}
