import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import EquipmentForm from "@/components/dashboard/EquipmentForm";
import { getEquipmentById } from "@/lib/api";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Edit Equipment" };
export const dynamic = "force-dynamic";

export default async function EditEquipmentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireRole(["owner", "admin"], `/dashboard/my-equipment/${id}/edit`);
  const equipment = await getEquipmentById(id, true).catch(() => null);
  if (!equipment) notFound();
  const isAdmin = (user as { role?: string }).role === "admin";
  if (!isAdmin && equipment.ownerEmail !== user.email) notFound();

  return (
    <>
      <Link prefetch={false} href={isAdmin ? "/dashboard/all-equipment" : "/dashboard/my-equipment"} className="btn btn-ghost btn-sm -ml-2">
        <FiArrowLeft /> Back
      </Link>
      <header className="mt-3">
        <h1 className="!text-4xl">Edit Equipment</h1>
        <p className="mt-2 opacity-75">
          Update the details for <strong>{equipment.name}</strong>. Approval
          status is managed by admins and cannot be changed here.
        </p>
      </header>
      <div className="mt-8 max-w-4xl">
        <EquipmentForm equipment={equipment} />
      </div>
    </>
  );
}
