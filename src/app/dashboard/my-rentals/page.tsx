import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import BookingsTable from "@/components/dashboard/BookingsTable";
import { getMyRentals } from "@/lib/api";
import { requireRole } from "@/lib/session";

export const metadata: Metadata = { title: "My Rentals" };
export const dynamic = "force-dynamic";

export default async function MyRentalsPage() {
  await requireRole("customer", "/dashboard/my-rentals");
  const rentals = await getMyRentals().catch(() => []);
  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="!text-4xl">My Rentals</h1>
          <p className="mt-2 opacity-75">Every booking you have made, with payment and booking status.</p>
        </div>
        <Link href="/equipment" className="btn btn-primary">Rent More Gear <FiArrowRight /></Link>
      </header>
      <div className="mt-8">
        <BookingsTable bookings={rentals} showOwner />
      </div>
    </>
  );
}
