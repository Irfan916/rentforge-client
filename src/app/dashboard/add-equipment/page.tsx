import type { Metadata } from "next";
import EquipmentForm from "@/components/dashboard/EquipmentForm";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Add Equipment" };
export const dynamic = "force-dynamic";

export default async function AddEquipmentPage() {
  await requireRole("owner", "/dashboard/add-equipment");
  return (
    <>
      <header>
        <h1 className="!text-4xl">Add Equipment</h1>
        <p className="mt-2 max-w-2xl opacity-75">
          List a new item for rent. It will be reviewed by an admin before it
          appears in the public catalogue.
        </p>
      </header>
      <div className="mt-8 max-w-4xl">
        <EquipmentForm />
      </div>
    </>
  );
}
