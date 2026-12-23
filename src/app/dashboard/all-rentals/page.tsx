import type { Metadata } from "next";
import BookingsTable from "@/components/dashboard/BookingsTable";
import { getAdminRentals } from "@/lib/api";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "All Rentals" };
export const dynamic = "force-dynamic";

export default async function AllRentalsPage() {
  await requireRole("admin", "/dashboard/all-rentals");
  const rentals = await getAdminRentals().catch(() => []);
  return (
    <>
      <header>
        <h1 className="!text-4xl">All Rentals</h1>
        <p className="mt-2 opacity-75">Every booking on the platform, across all customers and owners.</p>
      </header>
      <div className="mt-8">
        <BookingsTable bookings={rentals} showCustomer showOwner />
      </div>
    </>
  );
}
