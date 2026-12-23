"use server";

import { revalidatePath } from "next/cache";
import {
  addFavorite,
  ApiError,
  createBooking,
  createCheckoutSession,
  createEquipment,
  deleteEquipment,
  removeFavorite,
  updateEquipment,
  updateEquipmentStatus,
  updateProfile,
  updateUserRole,
  verifyPayment,
} from "@/lib/api";
import { CATEGORIES, type BookingPayload, type EquipmentPayload, type Role } from "@/types";

export interface ActionResult {
  ok: boolean;
  message: string;
  url?: string;
  bookingId?: string;
  equipmentId?: string;
  /** True when the booking was saved but Stripe checkout is not configured. */
  paymentUnavailable?: boolean;
}

function failure(error: unknown): ActionResult {
  if (error instanceof ApiError) return { ok: false, message: error.message };
  return { ok: false, message: "Something went wrong. Please try again." };
}

// ---------- Favorites ----------

export async function addFavoriteAction(equipmentId: string): Promise<ActionResult> {
  try {
    const result = await addFavorite(equipmentId);
    revalidatePath("/dashboard/favorites");
    revalidatePath(`/equipment/${equipmentId}`);
    return { ok: true, message: result.message || "Added to favorites." };
  } catch (error) {
    return failure(error);
  }
}

export async function removeFavoriteAction(equipmentId: string): Promise<ActionResult> {
  try {
    const result = await removeFavorite(equipmentId);
    revalidatePath("/dashboard/favorites");
    revalidatePath(`/equipment/${equipmentId}`);
    return { ok: true, message: result.message || "Removed from favorites." };
  } catch (error) {
    return failure(error);
  }
}

// ---------- Booking + Stripe checkout ----------

export async function createBookingCheckoutAction(
  payload: BookingPayload,
): Promise<ActionResult> {
  let bookingId: string;
  try {
    const result = await createBooking(payload);
    bookingId = result.booking._id;
  } catch (error) {
    return failure(error);
  }
  revalidatePath("/dashboard/my-rentals");
  try {
    const { url } = await createCheckoutSession(bookingId);
    return { ok: true, message: "Redirecting to secure payment…", url, bookingId };
  } catch (error) {
    if (error instanceof ApiError && error.status === 503) {
      return {
        ok: false,
        paymentUnavailable: true,
        bookingId,
        message:
          "Your booking was saved as pending, but online payment is not configured yet. You can find it under My Rentals.",
      };
    }
    return {
      ...failure(error),
      bookingId,
      message: `Booking saved, but checkout could not start: ${failure(error).message}`,
    };
  }
}

export async function verifyPaymentAction(sessionId: string): Promise<ActionResult> {
  try {
    const result = await verifyPayment(sessionId);
    revalidatePath("/dashboard/my-rentals");
    return { ok: true, message: result.message, bookingId: result.booking._id };
  } catch (error) {
    return failure(error);
  }
}

// ---------- Equipment (owner / admin) ----------

function parseEquipment(formData: FormData): { payload?: EquipmentPayload; error?: string } {
  const get = (key: string) => String(formData.get(key) ?? "").trim();
  const name = get("name");
  const description = get("description");
  const category = get("category");
  const location = get("location");
  const rentalPrice = Number(get("rentalPrice"));
  const rentalType = get("rentalType");
  const availableQuantity = Number(get("availableQuantity"));
  const condition = get("condition");
  const brand = get("brand");
  const model = get("model");
  const image = get("image");
  const terms = get("terms");

  if (name.length < 3) return { error: "Equipment name must be at least 3 characters." };
  if (description.length < 10) return { error: "Description must be at least 10 characters." };
  if (!(CATEGORIES as readonly string[]).includes(category))
    return { error: "Please choose a valid category." };
  if (location.length < 2) return { error: "Please enter a location." };
  if (!Number.isFinite(rentalPrice) || rentalPrice <= 0)
    return { error: "Rental price must be a positive number." };
  if (!["daily", "weekly", "monthly"].includes(rentalType))
    return { error: "Please choose a rental type." };
  if (!Number.isInteger(availableQuantity) || availableQuantity < 0)
    return { error: "Available quantity must be a whole number (0 or more)." };
  if (!condition) return { error: "Please choose the equipment condition." };
  try {
    const url = new URL(image);
    if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error();
  } catch {
    return { error: "Image must be a valid URL starting with http:// or https://." };
  }
  return {
    payload: {
      name,
      description,
      category,
      location,
      rentalPrice,
      rentalType: rentalType as EquipmentPayload["rentalType"],
      availableQuantity,
      condition,
      brand,
      model,
      image,
      terms,
    },
  };
}

function revalidateEquipment(id?: string) {
  revalidatePath("/");
  revalidatePath("/equipment");
  revalidatePath("/dashboard");
  revalidatePath("/dashboard/my-equipment");
  revalidatePath("/dashboard/all-equipment");
  if (id) revalidatePath(`/equipment/${id}`);
}

export async function createEquipmentAction(formData: FormData): Promise<ActionResult> {
  const { payload, error } = parseEquipment(formData);
  if (error || !payload) return { ok: false, message: error ?? "Invalid form." };
  try {
    const result = await createEquipment(payload);
    revalidateEquipment(result.equipment._id);
    return {
      ok: true,
      message: result.message || "Equipment submitted for admin approval.",
      equipmentId: result.equipment._id,
    };
  } catch (err) {
    return failure(err);
  }
}

export async function updateEquipmentAction(
  id: string,
  formData: FormData,
): Promise<ActionResult> {
  const { payload, error } = parseEquipment(formData);
  if (error || !payload) return { ok: false, message: error ?? "Invalid form." };
  try {
    const result = await updateEquipment(id, payload);
    revalidateEquipment(id);
    return { ok: true, message: result.message || "Equipment updated.", equipmentId: id };
  } catch (err) {
    return failure(err);
  }
}

export async function deleteEquipmentAction(id: string): Promise<ActionResult> {
  try {
    const result = await deleteEquipment(id);
    revalidateEquipment(id);
    return { ok: true, message: result.message || "Equipment deleted." };
  } catch (err) {
    return failure(err);
  }
}

// ---------- Admin ----------

export async function updateEquipmentStatusAction(
  id: string,
  status: "approved" | "rejected" | "pending",
): Promise<ActionResult> {
  try {
    const result = await updateEquipmentStatus(id, status);
    revalidateEquipment(id);
    return { ok: true, message: result.message || `Equipment ${status}.` };
  } catch (err) {
    return failure(err);
  }
}

export async function updateUserRoleAction(id: string, role: Role): Promise<ActionResult> {
  try {
    const result = await updateUserRole(id, role);
    revalidatePath("/dashboard/all-users");
    return { ok: true, message: result.message || "User role updated." };
  } catch (err) {
    return failure(err);
  }
}

// ---------- Profile ----------

export async function updateProfileAction(formData: FormData): Promise<ActionResult> {
  const get = (key: string) => String(formData.get(key) ?? "").trim();
  const name = get("name");
  if (name.length < 2) return { ok: false, message: "Name must be at least 2 characters." };
  try {
    const result = await updateProfile({
      name,
      image: get("image") || undefined,
      phone: get("phone") || undefined,
      address: get("address") || undefined,
    });
    revalidatePath("/dashboard/profile");
    revalidatePath("/dashboard");
    return { ok: true, message: result.message || "Profile updated." };
  } catch (err) {
    return failure(err);
  }
}
