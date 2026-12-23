"use client";

import { useMemo, useRef, useState } from "react";
import { FiCalendar, FiCreditCard, FiX } from "react-icons/fi";
import { toast } from "react-toastify";
import { createBookingCheckoutAction } from "@/app/actions";
import { formatBDT, rentalUnitLabel, rentalUnits } from "@/lib/format";
import type { Equipment } from "@/types";

function todayISO(): string {
  // Local calendar date (not UTC) so the default/min date matches the user.
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

export default function BookingModal({ equipment }: { equipment: Equipment }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [startDate, setStartDate] = useState(todayISO());
  const [endDate, setEndDate] = useState(todayISO());
  const [quantity, setQuantity] = useState(1);
  const [contactNumber, setContactNumber] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const units = useMemo(
    () => rentalUnits(startDate, endDate, equipment.rentalType),
    [startDate, endDate, equipment.rentalType],
  );
  const total = units * equipment.rentalPrice * Math.max(quantity, 0);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!startDate) next.startDate = "Choose a start date.";
    if (startDate && startDate < todayISO())
      next.startDate = "Start date cannot be in the past.";
    if (!endDate) next.endDate = "Choose an end date.";
    if (startDate && endDate && endDate < startDate)
      next.endDate = "End date must be on or after the start date.";
    if (!Number.isInteger(quantity) || quantity < 1)
      next.quantity = "Quantity must be at least 1.";
    if (quantity > equipment.availableQuantity)
      next.quantity = `Only ${equipment.availableQuantity} unit(s) available.`;
    if (contactNumber.trim().length < 6) next.contactNumber = "Enter a valid contact number.";
    if (deliveryAddress.trim().length < 5) next.deliveryAddress = "Enter a delivery address.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setSubmitting(true);
    const result = await createBookingCheckoutAction({
      equipmentId: equipment._id,
      startDate,
      endDate,
      quantity,
      contactNumber: contactNumber.trim(),
      deliveryAddress: deliveryAddress.trim(),
      notes: notes.trim() || undefined,
    });
    if (result.ok && result.url) {
      toast.success(result.message);
      window.location.href = result.url;
      return;
    }
    setSubmitting(false);
    if (result.paymentUnavailable) {
      toast.warning(result.message, { autoClose: 7000 });
      dialogRef.current?.close();
    } else {
      toast.error(result.message);
    }
  }

  const inputClass = (key: string) =>
    `input input-bordered w-full ${errors[key] ? "input-error" : ""}`;

  return (
    <>
      <button
        type="button"
        className="btn btn-primary flex-1"
        disabled={equipment.availableQuantity < 1}
        onClick={() => dialogRef.current?.showModal()}
      >
        <FiCalendar /> {equipment.availableQuantity < 1 ? "Currently Unavailable" : "Book Now"}
      </button>
      <dialog ref={dialogRef} className="modal">
        <div className="modal-box max-w-lg">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="!text-2xl">Book Equipment</h3>
              <p className="mt-1 text-sm opacity-75">
                {equipment.name} · {formatBDT(equipment.rentalPrice)} /{" "}
                {rentalUnitLabel(equipment.rentalType)}
              </p>
            </div>
            <form method="dialog">
              <button className="btn btn-ghost btn-circle btn-sm" aria-label="Close booking form">
                <FiX className="text-lg" />
              </button>
            </form>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-1">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label" htmlFor="startDate"><span className="label-text font-semibold">Start date</span></label>
                <input id="startDate" type="date" min={todayISO()} value={startDate} onChange={(e) => setStartDate(e.target.value)} className={inputClass("startDate")} />
                {errors.startDate && <p className="mt-1 text-sm text-error">{errors.startDate}</p>}
              </div>
              <div>
                <label className="label" htmlFor="endDate"><span className="label-text font-semibold">End date</span></label>
                <input id="endDate" type="date" min={startDate || todayISO()} value={endDate} onChange={(e) => setEndDate(e.target.value)} className={inputClass("endDate")} />
                {errors.endDate && <p className="mt-1 text-sm text-error">{errors.endDate}</p>}
              </div>
            </div>
            <div>
              <label className="label" htmlFor="quantity">
                <span className="label-text font-semibold">Quantity (max {equipment.availableQuantity})</span>
              </label>
              <input id="quantity" type="number" min={1} max={equipment.availableQuantity} value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} className={inputClass("quantity")} />
              {errors.quantity && <p className="mt-1 text-sm text-error">{errors.quantity}</p>}
            </div>
            <div>
              <label className="label" htmlFor="contactNumber"><span className="label-text font-semibold">Contact number</span></label>
              <input id="contactNumber" type="tel" value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} placeholder="+880 1…" className={inputClass("contactNumber")} />
              {errors.contactNumber && <p className="mt-1 text-sm text-error">{errors.contactNumber}</p>}
            </div>
            <div>
              <label className="label" htmlFor="deliveryAddress"><span className="label-text font-semibold">Delivery address</span></label>
              <input id="deliveryAddress" value={deliveryAddress} onChange={(e) => setDeliveryAddress(e.target.value)} placeholder="House, road, area, city" className={inputClass("deliveryAddress")} />
              {errors.deliveryAddress && <p className="mt-1 text-sm text-error">{errors.deliveryAddress}</p>}
            </div>
            <div>
              <label className="label" htmlFor="notes"><span className="label-text font-semibold">Notes (optional)</span></label>
              <textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className="textarea textarea-bordered w-full" placeholder="Anything the owner should know?" />
            </div>

            <div className="mt-4 rounded-xl bg-base-200 p-4 text-sm">
              <div className="flex justify-between">
                <span>{formatBDT(equipment.rentalPrice)} × {units} {rentalUnitLabel(equipment.rentalType)}(s) × {quantity || 0} unit(s)</span>
                <span>{formatBDT(total)}</span>
              </div>
              <div className="mt-2 flex justify-between border-t border-base-300 pt-2 font-bold">
                <span>Total payable</span>
                <span className="text-accent">{formatBDT(total)}</span>
              </div>
              <p className="mt-2 text-xs opacity-70">
                Final amount is calculated and confirmed by the server before payment.
              </p>
            </div>

            <button type="submit" className="btn btn-primary mt-5 w-full" disabled={submitting || total <= 0}>
              {submitting ? <span className="loading loading-spinner loading-sm" /> : <FiCreditCard />}
              Confirm &amp; Pay with Stripe
            </button>
          </form>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button aria-label="Close">close</button>
        </form>
      </dialog>
    </>
  );
}
