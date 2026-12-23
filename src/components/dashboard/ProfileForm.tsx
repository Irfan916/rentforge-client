"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiSave } from "react-icons/fi";
import { toast } from "react-toastify";
import { updateProfileAction } from "@/app/actions";
import { initials } from "@/lib/format";
import type { AppUser } from "@/types";

export default function ProfileForm({ profile }: { profile: AppUser }) {
  const router = useRouter();
  const [image, setImage] = useState(profile.image ?? "");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    const result = await updateProfileAction(new FormData(event.currentTarget));
    setSubmitting(false);
    if (result.ok) {
      toast.success(result.message);
      router.refresh();
    } else {
      toast.error(result.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-8">
      <div className="flex items-center gap-4">
        {image ? (
          <span className="relative block h-20 w-20 overflow-hidden rounded-2xl">
            <Image src={image} alt={profile.name} fill sizes="80px" className="object-cover" unoptimized />
          </span>
        ) : (
          <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-neutral text-2xl font-bold text-primary">
            {initials(profile.name)}
          </span>
        )}
        <div>
          <p className="font-heading text-2xl font-bold uppercase">{profile.name}</p>
          <p className="text-sm capitalize opacity-70">{profile.role} account</p>
        </div>
      </div>

      <div className="mt-7 grid gap-x-5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="name"><span className="label-text font-semibold">Full name *</span></label>
          <input id="name" name="name" required defaultValue={profile.name} className="input input-bordered w-full" />
        </div>
        <div>
          <label className="label" htmlFor="email"><span className="label-text font-semibold">Email (read-only)</span></label>
          <input id="email" value={profile.email} readOnly disabled className="input input-bordered w-full opacity-70" />
        </div>
        <div>
          <label className="label" htmlFor="role"><span className="label-text font-semibold">Role (read-only)</span></label>
          <input id="role" value={profile.role} readOnly disabled className="input input-bordered w-full capitalize opacity-70" />
        </div>
        <div>
          <label className="label" htmlFor="phone"><span className="label-text font-semibold">Phone</span></label>
          <input id="phone" name="phone" type="tel" defaultValue={profile.phone ?? ""} placeholder="+880 1…" className="input input-bordered w-full" />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="image"><span className="label-text font-semibold">Photo URL</span></label>
          <input id="image" name="image" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://…" className="input input-bordered w-full" />
        </div>
        <div className="sm:col-span-2">
          <label className="label" htmlFor="address"><span className="label-text font-semibold">Address</span></label>
          <textarea id="address" name="address" rows={2} defaultValue={profile.address ?? ""} placeholder="House, road, area, city" className="textarea textarea-bordered w-full" />
        </div>
      </div>

      <button type="submit" className="btn btn-primary mt-6" disabled={submitting}>
        {submitting ? <span className="loading loading-spinner loading-sm" /> : <FiSave />}
        Save Profile
      </button>
    </form>
  );
}
