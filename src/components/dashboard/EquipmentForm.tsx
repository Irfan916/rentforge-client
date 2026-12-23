"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiSave, FiUpload } from "react-icons/fi";
import { toast } from "react-toastify";
import { createEquipmentAction, updateEquipmentAction } from "@/app/actions";
import { CATEGORIES, CONDITIONS, type Equipment } from "@/types";

export default function EquipmentForm({ equipment }: { equipment?: Equipment }) {
  const router = useRouter();
  const [image, setImage] = useState(equipment?.image ?? "");
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const imgbbKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file || !imgbbKey) return;
    setUploading(true);
    try {
      const body = new FormData();
      body.append("image", file);
      const response = await fetch(
        `https://api.imgbb.com/1/upload?key=${encodeURIComponent(imgbbKey)}`,
        { method: "POST", body },
      );
      const data = (await response.json()) as {
        success?: boolean;
        data?: { url?: string; display_url?: string };
      };
      const url = data.data?.url || data.data?.display_url;
      if (!response.ok || !url) throw new Error("Upload failed");
      setImage(url);
      toast.success("Image uploaded successfully.");
    } catch {
      toast.error("Image upload failed. Please paste an image URL instead.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set("image", image);
    setSubmitting(true);
    const result = equipment
      ? await updateEquipmentAction(equipment._id, formData)
      : await createEquipmentAction(formData);
    setSubmitting(false);
    if (result.ok) {
      toast.success(result.message);
      router.push("/dashboard/my-equipment");
      router.refresh();
    } else {
      toast.error(result.message);
    }
  }

  const label = (text: string) => (
    <span className="label-text font-semibold">{text}</span>
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-base-300 bg-base-100 p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-x-5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="name">{label("Equipment name *")}</label>
          <input id="name" name="name" required defaultValue={equipment?.name} placeholder="e.g. CAT 320 Excavator" className="input input-bordered w-full" />
        </div>
        <div>
          <label className="label" htmlFor="category">{label("Category *")}</label>
          <select id="category" name="category" required defaultValue={equipment?.category ?? ""} className="select select-bordered w-full">
            <option value="" disabled>Select a category</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="location">{label("Location *")}</label>
          <input id="location" name="location" required defaultValue={equipment?.location} placeholder="e.g. Mirpur, Dhaka" className="input input-bordered w-full" />
        </div>
        <div>
          <label className="label" htmlFor="condition">{label("Condition *")}</label>
          <select id="condition" name="condition" required defaultValue={equipment?.condition ?? ""} className="select select-bordered w-full">
            <option value="" disabled>Select condition</option>
            {CONDITIONS.map((condition) => (
              <option key={condition} value={condition}>{condition}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="rentalPrice">{label("Rental price (৳) *")}</label>
          <input id="rentalPrice" name="rentalPrice" type="number" min={1} step="any" required defaultValue={equipment?.rentalPrice} placeholder="e.g. 15000" className="input input-bordered w-full" />
        </div>
        <div>
          <label className="label" htmlFor="rentalType">{label("Rental type *")}</label>
          <select id="rentalType" name="rentalType" required defaultValue={equipment?.rentalType ?? "daily"} className="select select-bordered w-full">
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="availableQuantity">{label("Available quantity *")}</label>
          <input id="availableQuantity" name="availableQuantity" type="number" min={0} step={1} required defaultValue={equipment?.availableQuantity ?? 1} className="input input-bordered w-full" />
        </div>
        <div>
          <label className="label" htmlFor="brand">{label("Brand")}</label>
          <input id="brand" name="brand" defaultValue={equipment?.brand} placeholder="e.g. Caterpillar" className="input input-bordered w-full" />
        </div>
        <div>
          <label className="label" htmlFor="model">{label("Model")}</label>
          <input id="model" name="model" defaultValue={equipment?.model} placeholder="e.g. 320D" className="input input-bordered w-full" />
        </div>
        <div>
          <label className="label" htmlFor="image">{label("Image URL *")}</label>
          <input id="image" value={image} onChange={(e) => setImage(e.target.value)} required placeholder="https://…" className="input input-bordered w-full" />
          {imgbbKey && (
            <label className="btn btn-outline btn-sm mt-2 cursor-pointer">
              {uploading ? <span className="loading loading-spinner loading-xs" /> : <FiUpload />}
              Upload via imgbb
              <input type="file" accept="image/*" className="hidden" onChange={handleUpload} disabled={uploading} />
            </label>
          )}
        </div>
      </div>

      {image && (
        <div className="relative mt-4 aspect-[16/7] overflow-hidden rounded-xl bg-base-200">
          {/* Preview of the owner-supplied image URL */}
          <Image src={image} alt="Equipment preview" fill sizes="100vw" className="object-cover" unoptimized />
        </div>
      )}

      <div className="mt-2">
        <label className="label" htmlFor="description">{label("Description *")}</label>
        <textarea id="description" name="description" required rows={4} defaultValue={equipment?.description} placeholder="Describe the equipment, its capabilities and what is included…" className="textarea textarea-bordered w-full" />
      </div>
      <div>
        <label className="label" htmlFor="terms">{label("Rental terms")}</label>
        <textarea id="terms" name="terms" rows={3} defaultValue={equipment?.terms} placeholder="Delivery, deposit, fuel, operator and return conditions…" className="textarea textarea-bordered w-full" />
      </div>

      {!equipment && (
        <p className="mt-4 rounded-xl bg-warning/15 p-4 text-sm">
          New equipment starts as <strong>pending</strong> and becomes public
          after an admin approves it.
        </p>
      )}
      <button type="submit" className="btn btn-primary mt-6" disabled={submitting || uploading}>
        {submitting ? <span className="loading loading-spinner loading-sm" /> : <FiSave />}
        {equipment ? "Save Changes" : "Submit Equipment"}
      </button>
    </form>
  );
}
