"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/uploadImage";
import { DISTRICTS } from "@/lib/constants";
import Field from "@/components/Field";

type User = { name: string; email: string; role: string; image?: string | null; phone?: string | null; district?: string | null; address?: string | null; farmName?: string | null };

export default function ProfileForm({ user }: { user: User }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = (k: string) => String(form.get(k) ?? "").trim();
    const photo = form.get("photo") as File;
    if (!text("name")) return void toast.error("Name is required");
    if (user.role === "operator" && !text("farmName")) return void toast.error("Farm name is required");

    setBusy(true);
    try {
      const image = photo?.size ? await uploadImage(photo) : undefined;
      const { error } = await authClient.updateUser({
        name: text("name"), phone: text("phone"), district: text("district"), address: text("address"),
        ...(user.role === "operator" ? { farmName: text("farmName") } : {}),
        ...(image ? { image } : {}),
      });
      if (error) throw new Error(error.message ?? "Update failed");
      toast.success("Profile updated");
      router.refresh();
    } catch (err) {
      toast.error((err as Error).message);
    }
    setBusy(false);
  }

  return (
    <form onSubmit={onSubmit} className="grid max-w-2xl gap-3 md:grid-cols-2">
      <Field label="Name" name="name" defaultValue={user.name} required />
      <label className="grid gap-1"><span className="font-medium">Photo</span>
        <input type="file" name="photo" accept="image/*" className="file-input w-full" />
      </label>
      <Field label="Email" value={user.email} readOnly />
      <Field label="Role" value={user.role} readOnly />
      <Field label="Phone" name="phone" type="tel" defaultValue={user.phone ?? ""} />
      <label className="grid gap-1"><span className="font-medium">District</span>
        <select name="district" className="select w-full" defaultValue={user.district ?? ""}>
          <option value="">Choose a district</option>
          {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
        </select>
      </label>
      <div className="md:col-span-2"><Field label="Address" name="address" defaultValue={user.address ?? ""} /></div>
      {user.role === "operator" && <Field label="Farm name" name="farmName" defaultValue={user.farmName ?? ""} />}
      <div className="md:col-span-2"><button className="btn btn-primary" disabled={busy}>{busy ? "Saving" : "Save profile"}</button></div>
    </form>
  );
}