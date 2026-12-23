import type { Metadata } from "next";
import BookingsTable from "@/components/dashboard/BookingsTable";
import { getOwnerRentals } from "@/lib/api";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "Equipment Rentals" };
export const dynamic = "force-dynamic";

export default async function EquipmentRentalsPage() {
  await requireRole("owner", "/dashboard/equipment-rentals");
  const rentals = await getOwnerRentals().catch(() => []);
  return (
    <>
      <header>
        <h1 className="!text-4xl">Equipment Rentals</h1>
        <p className="mt-2 opacity-75">Bookings customers have made for your equipment, with contact details.</p>
      </header>
      <div className="mt-8">
        <BookingsTable bookings={rentals} showCustomer />
      </div>
    </>
  );
}
