import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import ProfileForm from "./ProfileForm";

export default async function ProfilePage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  const u = session.user;
  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-bold">Profile</h1>
      {u.image && <img src={u.image} alt="" className="h-24 w-24 rounded-full object-cover" />}
      <ProfileForm user={{ name: u.name, email: u.email, role: u.role ?? "user", image: u.image, phone: u.phone, district: u.district, address: u.address, farmName: u.farmName }} />
    </div>
  );
}