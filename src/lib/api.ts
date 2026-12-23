import "server-only";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { env } from "@/lib/env";
import type {
  AdminAnalytics,
  AppUser,
  Booking,
  BookingPayload,
  Equipment,
  EquipmentList,
  EquipmentPayload,
  Favorite,
  OwnerAnalytics,
  Payment,
  Review,
  Role,
  SiteStats,
} from "@/types";

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, init: RequestInit = {}, token?: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${env.apiUrl}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...init.headers,
      },
      cache: "no-store",
    });
  } catch {
    throw new ApiError(
      503,
      "Could not reach the RentForge server. Please try again in a moment.",
    );
  }
  const data = (await response.json().catch(() => null)) as
    | { message?: string }
    | T
    | null;
  if (!response.ok) {
    const message =
      data && typeof data === "object" && "message" in data && data.message
        ? String(data.message)
        : "Something went wrong. Please try again.";
    throw new ApiError(response.status, message);
  }
  return data as T;
}

/** Short-lived JWT issued by BetterAuth; the Express API verifies it via JWKS. */
export async function getApiToken(): Promise<string> {
  const result = await auth.api.getToken({ headers: await headers() });
  if (!result?.token) throw new ApiError(401, "Please log in to continue.");
  return result.token;
}

async function authed<T>(path: string, init: RequestInit = {}): Promise<T> {
  return request<T>(path, init, await getApiToken());
}

// ---------- Public reads ----------

export interface EquipmentQuery {
  search?: string;
  category?: string;
  rentalType?: string;
  minPrice?: string;
  maxPrice?: string;
  availability?: string;
  sort?: string;
  page?: string;
  limit?: string;
}

export function getEquipment(params: EquipmentQuery = {}): Promise<EquipmentList> {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value) query.set(key, value);
  }
  const suffix = query.toString() ? `?${query}` : "";
  return request<EquipmentList>(`/api/equipment${suffix}`);
}

export async function getEquipmentById(id: string, withToken = false): Promise<Equipment | null> {
  try {
    if (withToken) {
      try {
        return await authed<Equipment>(`/api/equipment/${encodeURIComponent(id)}`);
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          return await request<Equipment>(`/api/equipment/${encodeURIComponent(id)}`);
        }
        throw error;
      }
    }
    return await request<Equipment>(`/api/equipment/${encodeURIComponent(id)}`);
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) {
      return null;
    }
    throw error;
  }
}

export function getReviews(limit = 6): Promise<Review[]> {
  return request<Review[]>(`/api/reviews?limit=${limit}`);
}

export function getStats(): Promise<SiteStats> {
  return request<SiteStats>("/api/stats");
}

// ---------- Profile ----------

export function getProfile(): Promise<AppUser> {
  return authed<AppUser>("/api/profile");
}

export function updateProfile(payload: {
  name: string;
  image?: string;
  phone?: string;
  address?: string;
}) {
  return authed<{ message: string; user: AppUser }>("/api/profile", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}

// ---------- Customer ----------

export function getFavorites(): Promise<Favorite[]> {
  return authed<Favorite[]>("/api/favorites");
}

export function addFavorite(equipmentId: string) {
  return authed<{ message: string }>("/api/favorites", {
    method: "POST",
    body: JSON.stringify({ equipmentId }),
  });
}

export function removeFavorite(equipmentId: string) {
  return authed<{ message: string }>(
    `/api/favorites/${encodeURIComponent(equipmentId)}`,
    { method: "DELETE" },
  );
}

export async function checkFavorite(equipmentId: string): Promise<boolean> {
  try {
    const result = await authed<{ isFavorite: boolean }>(
      `/api/favorites/check/${encodeURIComponent(equipmentId)}`,
    );
    return Boolean(result.isFavorite);
  } catch {
    return false;
  }
}

export function createBooking(payload: BookingPayload) {
  return authed<{ message: string; booking: Booking }>("/api/bookings", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function createCheckoutSession(bookingId: string) {
  return authed<{ url: string }>("/api/payments/create-checkout-session", {
    method: "POST",
    body: JSON.stringify({ bookingId }),
  });
}

export function verifyPayment(sessionId: string) {
  return authed<{ message: string; booking: Booking; payment: Payment }>(
    "/api/payments/verify",
    { method: "POST", body: JSON.stringify({ sessionId }) },
  );
}

export function getMyRentals(): Promise<Booking[]> {
  return authed<Booking[]>("/api/my-rentals");
}

// ---------- Owner ----------

export function createEquipment(payload: EquipmentPayload) {
  return authed<{ message: string; equipment: Equipment }>("/api/equipment", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getMyEquipment(): Promise<Equipment[]> {
  return authed<Equipment[]>("/api/my-equipment");
}

export function getOwnerRentals(): Promise<Booking[]> {
  return authed<Booking[]>("/api/owner/rentals");
}

export function getOwnerAnalytics(): Promise<OwnerAnalytics> {
  return authed<OwnerAnalytics>("/api/owner/analytics");
}

// ---------- Owner or admin ----------

export function updateEquipment(id: string, payload: Partial<EquipmentPayload>) {
  return authed<{ message: string; equipment: Equipment }>(
    `/api/equipment/${encodeURIComponent(id)}`,
    { method: "PATCH", body: JSON.stringify(payload) },
  );
}

export function deleteEquipment(id: string) {
  return authed<{ message: string }>(`/api/equipment/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

// ---------- Admin ----------

export function getAdminUsers(): Promise<AppUser[]> {
  return authed<AppUser[]>("/api/admin/users");
}

export function updateUserRole(id: string, role: Role) {
  return authed<{ message: string; user: AppUser }>(
    `/api/admin/users/${encodeURIComponent(id)}/role`,
    { method: "PATCH", body: JSON.stringify({ role }) },
  );
}

export function getAdminEquipment(status?: string): Promise<Equipment[]> {
  const suffix = status ? `?status=${encodeURIComponent(status)}` : "";
  return authed<Equipment[]>(`/api/admin/equipment${suffix}`);
}

export function updateEquipmentStatus(id: string, status: "approved" | "rejected" | "pending") {
  return authed<{ message: string; equipment: Equipment }>(
    `/api/admin/equipment/${encodeURIComponent(id)}/status`,
    { method: "PATCH", body: JSON.stringify({ status }) },
  );
}

export function getAdminRentals(): Promise<Booking[]> {
  return authed<Booking[]>("/api/admin/rentals");
}

export function getAdminAnalytics(): Promise<AdminAnalytics> {
  return authed<AdminAnalytics>("/api/admin/analytics");
}
