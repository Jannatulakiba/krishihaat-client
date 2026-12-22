"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { DISTRICTS } from "@/lib/constants";
import Field from "@/components/Field";

function checkPassword(p: string) {
  if (p.length < 6) return "Use at least 6 characters";
  if (!/[A-Z]/.test(p)) return "Add at least one uppercase letter";
  if (!/[a-z]/.test(p)) return "Add at least one lowercase letter";
}

export default function RegisterForm() {
  const router = useRouter();
  const [role, setRole] = useState("user");
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const next = {
      name: f.name.trim() ? undefined : "Enter your full name",
      password: checkPassword(f.password),
      phone: /^01\d{9}$/.test(f.phone) ? undefined : "Enter an 11-digit number starting with 01",
      farmName: role === "operator" && !f.farmName?.trim() ? "Enter your farm or group name" : undefined,
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;

    setBusy(true);
    const { error } = await authClient.signUp.email({
      name: f.name.trim(), email: f.email, password: f.password,
      phone: f.phone, district: f.district, role, farmName: f.farmName?.trim() ?? "",
    });
    setBusy(false);
    if (error) return void toast.error(error.message ?? "Registration failed. Try again.");
    toast.success("Account created");
    router.push(`/dashboard/${role}`);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4">
      <Field label="Full name" name="name" error={errors.name} />
      <Field label="Email" name="email" type="email" required />
      <Field label="Password" name="password" type="password" error={errors.password} />
      <Field label="Phone" name="phone" type="tel" error={errors.phone} />
      <label className="grid gap-1">
        <span className="font-medium">District</span>
        <select name="district" className="select w-full" defaultValue="Dhaka">
          {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
        </select>
      </label>
      <label className="grid gap-1">
        <span className="font-medium">Account type</span>
        <select className="select w-full" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="user">User (Buyer)</option>
          <option value="operator">Operator (Farmer group)</option>
        </select>
      </label>
      {role === "operator" && <Field label="Farm / Group name" name="farmName" error={errors.farmName} />}
      <button className="btn btn-primary" disabled={busy}>{busy ? "Creating account" : "Register"}</button>
      <p className="text-center">Already registered? <Link href="/login" className="link link-primary">Login</Link></p>
    </form>
  );
}
