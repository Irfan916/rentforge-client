import type { Metadata } from "next";
import Link from "next/link";
import { FiHome, FiList, FiXCircle } from "react-icons/fi";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Payment Cancelled" };
export const dynamic = "force-dynamic";

export default async function PaymentCancelPage() {
  await requireUser("/payment/cancel");
  return (
    <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-warning/20 text-3xl text-warning">
        <FiXCircle />
      </span>
      <h1 className="mt-6">Payment cancelled</h1>
      <p className="mt-3 opacity-75">
        No charge was made. Your booking is saved as pending - you can review
        it under My Rentals or browse for other equipment.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link prefetch={false} href="/dashboard/my-rentals" className="btn btn-primary"><FiList /> My Rentals</Link>
        <Link href="/" className="btn btn-outline"><FiHome /> Back to Home</Link>
      </div>
    </section>
  );
}
