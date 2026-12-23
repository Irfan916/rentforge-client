import Image from "next/image";
import { FiInbox } from "react-icons/fi";
import { formatBDT, formatDate, statusBadgeClass } from "@/lib/format";
import type { Booking } from "@/types";

export function EmptyTable({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-base-300 bg-base-100 p-12 text-center">
      <FiInbox className="mx-auto text-5xl text-accent" />
      <p className="mx-auto mt-4 max-w-md opacity-75">{message}</p>
    </div>
  );
}

export default function BookingsTable({
  bookings,
  showCustomer = false,
  showOwner = false,
}: {
  bookings: Booking[];
  showCustomer?: boolean;
  showOwner?: boolean;
}) {
  if (bookings.length === 0) {
    return <EmptyTable message="No rentals to show yet. Bookings will appear here as soon as they are created." />;
  }
  return (
    <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100 shadow-sm">
      <table className="table">
        <thead>
          <tr>
            <th>Equipment</th>
            {showCustomer && <th>Customer</th>}
            {showOwner && <th>Owner</th>}
            <th>Rental Period</th>
            <th>Qty</th>
            <th>Total</th>
            <th>Payment</th>
            <th>Booking</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking._id}>
              <td>
                <div className="flex items-center gap-3">
                  {booking.equipmentImage && (
                    <span className="relative block h-11 w-14 shrink-0 overflow-hidden rounded-lg">
                      <Image src={booking.equipmentImage} alt={booking.equipmentName} fill sizes="56px" className="object-cover" />
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{booking.equipmentName}</p>
                    <p className="text-xs opacity-65">{booking.category || "Equipment"}</p>
                  </div>
                </div>
              </td>
              {showCustomer && (
                <td>
                  <p className="font-semibold">{booking.customerName}</p>
                  <p className="text-xs opacity-65">{booking.customerEmail}</p>
                  <p className="text-xs opacity-65">{booking.contactNumber}</p>
                </td>
              )}
              {showOwner && <td className="text-sm">{booking.ownerEmail}</td>}
              <td className="whitespace-nowrap text-sm">
                {formatDate(booking.startDate)}
                <br />
                <span className="opacity-65">to {formatDate(booking.endDate)}</span>
              </td>
              <td>{booking.quantity}</td>
              <td className="whitespace-nowrap font-bold text-accent">{formatBDT(booking.totalAmount)}</td>
              <td><span className={`badge badge-sm ${statusBadgeClass(booking.paymentStatus)}`}>{booking.paymentStatus}</span></td>
              <td><span className={`badge badge-sm ${statusBadgeClass(booking.bookingStatus)}`}>{booking.bookingStatus}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
