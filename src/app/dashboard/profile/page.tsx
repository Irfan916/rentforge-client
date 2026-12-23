import type { Metadata } from "next";
import ProfileForm from "@/components/dashboard/ProfileForm";
import { getProfile } from "@/lib/api";
import { requireUser, userRole } from "@/lib/session";
import type { AppUser } from "@/types";

export const metadata: Metadata = { title: "Profile" };
export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await requireUser("/dashboard/profile");
  const fallback: AppUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    image: user.image,
    role: userRole(user),
    phone: user.phone ?? null,
    address: user.address ?? null,
  };
  const profile = await getProfile().catch(() => fallback);
  return (
    <>
      <header>
        <h1 className="!text-4xl">Profile</h1>
        <p className="mt-2 opacity-75">Update your name, photo, phone and address. Email and role are managed by the platform.</p>
      </header>
      <div className="mt-8 max-w-3xl">
        <ProfileForm profile={{ ...fallback, ...profile, role: profile.role ?? fallback.role }} />
      </div>
    </>
  );
}
