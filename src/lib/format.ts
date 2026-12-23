import type { RentalType } from "@/types";

export function formatBDT(amount: number): string {
  return `৳${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(amount || 0)}`;
}

export function formatDate(iso?: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(d);
}

export function rentalUnitLabel(type: RentalType): string {
  return type === "daily" ? "day" : type === "weekly" ? "week" : "month";
}

/**
 * Mirrors the server price calculation: whole rental units covering the
 * selected range (inclusive days), rounded up per unit, × quantity.
 */
export function rentalUnits(start: string, end: string, type: RentalType): number {
  const s = new Date(start);
  const e = new Date(end);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime()) || e < s) return 0;
  // Matches server: rental days = end - start (minimum 1), then unit rounding.
  const days = Math.max(1, Math.round((e.getTime() - s.getTime()) / 86_400_000));
  if (type === "daily") return days;
  if (type === "weekly") return Math.ceil(days / 7);
  return Math.ceil(days / 30);
}

export function initials(name?: string | null): string {
  if (!name) return "RF";
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]!.toUpperCase())
      .join("") || "RF"
  );
}

export function statusBadgeClass(status: string): string {
  switch (status) {
    case "approved":
    case "confirmed":
    case "paid":
    case "completed":
      return "badge-success";
    case "pending":
    case "unpaid":
      return "badge-warning";
    case "rejected":
    case "cancelled":
      return "badge-error";
    default:
      return "badge-ghost";
  }
}
