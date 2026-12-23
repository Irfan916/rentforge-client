import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiEdit, FiEye, FiPlusCircle } from "react-icons/fi";
import { DeleteEquipmentButton } from "@/components/dashboard/ActionButtons";
import { EmptyTable } from "@/components/dashboard/BookingsTable";
import { getMyEquipment } from "@/lib/api";
import { formatBDT, rentalUnitLabel, statusBadgeClass } from "@/lib/format";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "My Equipment" };
export const dynamic = "force-dynamic";

export default async function MyEquipmentPage() {
  await requireRole("owner", "/dashboard/my-equipment");
  const items = await getMyEquipment().catch(() => []);
  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="!text-4xl">My Equipment</h1>
          <p className="mt-2 opacity-75">
            Your listings and their approval status. Pending items go public
            once an admin approves them.
          </p>
        </div>
        <Link prefetch={false} href="/dashboard/add-equipment" className="btn btn-primary">
          <FiPlusCircle /> Add Equipment
        </Link>
      </header>
      <div className="mt-8">
        {items.length === 0 ? (
          <EmptyTable message="You have not listed any equipment yet. Add your first item to start earning." />
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100 shadow-sm">
            <table className="table">
              <thead>
                <tr>
                  <th>Equipment</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <span className="relative block h-11 w-14 shrink-0 overflow-hidden rounded-lg">
                          <Image src={item.image} alt={item.name} fill sizes="56px" className="object-cover" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-semibold">{item.name}</p>
                          <p className="text-xs opacity-65">{item.location}</p>
                        </div>
                      </div>
                    </td>
                    <td>{item.category}</td>
                    <td className="whitespace-nowrap font-bold text-accent">
                      {formatBDT(item.rentalPrice)} / {rentalUnitLabel(item.rentalType)}
                    </td>
                    <td>{item.availableQuantity}</td>
                    <td>
                      <span className={`badge badge-sm capitalize ${statusBadgeClass(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <span className="flex items-center gap-1">
                        <Link prefetch={false} href={`/equipment/${item._id}`} className="btn btn-ghost btn-sm">
                          <FiEye /> View
                        </Link>
                        <Link prefetch={false} href={`/dashboard/my-equipment/${item._id}/edit`} className="btn btn-ghost btn-sm">
                          <FiEdit /> Edit
                        </Link>
                        <DeleteEquipmentButton id={item._id} name={item.name} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
