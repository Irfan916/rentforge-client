import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiEdit, FiEye } from "react-icons/fi";
import {
  DeleteEquipmentButton,
  EquipmentStatusButtons,
} from "@/components/dashboard/ActionButtons";
import { EmptyTable } from "@/components/dashboard/BookingsTable";
import { getAdminEquipment } from "@/lib/api";
import { formatBDT, rentalUnitLabel, statusBadgeClass } from "@/lib/format";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "All Equipment (Admin)" };
export const dynamic = "force-dynamic";

const FILTERS = [
  { label: "All", value: "" },
  { label: "Pending", value: "pending" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
];

export default async function AllEquipmentPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  await requireRole("admin", "/dashboard/all-equipment");
  const { status } = await searchParams;
  const items = await getAdminEquipment(status || undefined).catch(() => []);
  return (
    <>
      <header>
        <h1 className="!text-4xl">All Equipment</h1>
        <p className="mt-2 opacity-75">
          Approve or reject owner listings. Only approved equipment appears in
          the public catalogue.
        </p>
      </header>
      <div className="mt-6 flex flex-wrap gap-2" role="navigation" aria-label="Filter by status">
        {FILTERS.map((filter) => (
          <Link
            key={filter.label}
            href={filter.value ? `/dashboard/all-equipment?status=${filter.value}` : "/dashboard/all-equipment"}
            className={`btn btn-sm ${(status ?? "") === filter.value ? "btn-primary" : "btn-outline"}`}
          >
            {filter.label}
          </Link>
        ))}
      </div>
      <div className="mt-6">
        {items.length === 0 ? (
          <EmptyTable message="No equipment matches this status." />
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100 shadow-sm">
            <table className="table">
              <thead>
                <tr>
                  <th>Equipment</th>
                  <th>Owner</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Moderation</th>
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
                          <p className="text-xs opacity-65">{item.category} · {item.location}</p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <p className="font-semibold">{item.ownerName}</p>
                      <p className="text-xs opacity-65">{item.ownerEmail}</p>
                    </td>
                    <td className="whitespace-nowrap font-bold text-accent">
                      {formatBDT(item.rentalPrice)} / {rentalUnitLabel(item.rentalType)}
                    </td>
                    <td>
                      <span className={`badge badge-sm capitalize ${statusBadgeClass(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <EquipmentStatusButtons id={item._id} status={item.status} />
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
