import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FiAlertTriangle, FiCheckCircle, FiHome, FiList } from "react-icons/fi";
import { ApiError, verifyPayment } from "@/lib/api";
import { formatBDT, formatDate, statusBadgeClass } from "@/lib/format";
import { requireUser } from "@/lib/session";
import type { Booking } from "@/types";

export const metadata: Metadata = { title: "Payment Successful" };
export const dynamic = "force-dynamic";

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  await requireUser("/payment/success");
  const { session_id: sessionId } = await searchParams;

  let booking: Booking | null = null;
  let errorMessage: string | null = null;
  if (!sessionId) {
    errorMessage = "No payment session was provided, so there is nothing to verify.";
  } else {
    try {
      const result = await verifyPayment(sessionId);
      booking = result.booking;
    } catch (error) {
      errorMessage =
        error instanceof ApiError
          ? error.message
          : "We could not verify this payment yet. Please check My Rentals in a moment.";
    }
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:py-20">
      <div className="rounded-3xl border border-base-300 bg-base-100 p-7 text-center shadow-sm sm:p-10">
        {booking ? (
          <>
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-success/15 text-3xl text-success">
              <FiCheckCircle />
            </span>
            <h1 className="mt-6">Payment successful</h1>
            <p className="mt-3 opacity-75">
              Your booking is confirmed and paid. The owner has your contact
              and delivery details.
            </p>
            <div className="mt-8 flex items-center gap-4 rounded-2xl bg-base-200 p-5 text-left">
              {booking.equipmentImage && (
                <span className="relative block h-16 w-20 shrink-0 overflow-hidden rounded-xl">
                  <Image src={booking.equipmentImage} alt={booking.equipmentName} fill sizes="80px" className="object-cover" />
                </span>
              )}
              <div className="min-w-0">
                <p className="truncate font-heading text-xl font-bold uppercase">{booking.equipmentName}</p>
                <p className="text-sm opacity-75">
                  {formatDate(booking.startDate)} – {formatDate(booking.endDate)} · Qty {booking.quantity}
                </p>
                <p className="mt-1 flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-bold text-accent">{formatBDT(booking.totalAmount)}</span>
                  <span className={`badge badge-sm ${statusBadgeClass(booking.paymentStatus)}`}>{booking.paymentStatus}</span>
                  <span className={`badge badge-sm ${statusBadgeClass(booking.bookingStatus)}`}>{booking.bookingStatus}</span>
                </p>
              </div>
            </div>
          </>
        ) : (
          <>
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-warning/20 text-3xl text-warning">
              <FiAlertTriangle />
            </span>
            <h1 className="mt-6">Payment verification</h1>
            <p className="mt-3 opacity-75">{errorMessage}</p>
            <p className="mt-2 text-sm opacity-70">
              If you completed checkout, refreshing this page or checking My
              Rentals will show the updated status — verification is safe to repeat.
            </p>
          </>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link prefetch={false} href="/dashboard/my-rentals" className="btn btn-primary">
            <FiList /> View My Rentals
          </Link>
          <Link href="/" className="btn btn-outline">
            <FiHome /> Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
