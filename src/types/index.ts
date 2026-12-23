export type Role = "customer" | "owner" | "admin";
export type RentalType = "daily" | "weekly" | "monthly";
export type EquipmentStatus = "pending" | "approved" | "rejected";

export const CATEGORIES = [
  "Construction Equipment",
  "Photography Equipment",
  "Vehicles & Transportation",
  "Agriculture Equipment",
  "Electronics",
  "Event Equipment",
] as const;
export type Category = (typeof CATEGORIES)[number];

export const CONDITIONS = ["Excellent", "Good", "Fair", "Like New", "Used"] as const;

export interface Equipment {
  _id: string;
  name: string;
  description: string;
  category: string;
  location: string;
  rentalPrice: number;
  rentalType: RentalType;
  availableQuantity: number;
  condition: string;
  brand: string;
  model: string;
  image: string;
  terms: string;
  status: EquipmentStatus;
  ownerEmail: string;
  ownerName: string;
  ownerImage?: string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface EquipmentPayload {
  name: string;
  description: string;
  category: string;
  location: string;
  rentalPrice: number;
  rentalType: RentalType;
  availableQuantity: number;
  condition: string;
  brand: string;
  model: string;
  image: string;
  terms: string;
  status?: EquipmentStatus;
}

export interface EquipmentList {
  items: Equipment[];
  total: number;
  page: number;
  totalPages: number;
}

export interface Booking {
  _id: string;
  equipmentId: string;
  equipmentName: string;
  equipmentImage?: string;
  category?: string;
  customerEmail: string;
  customerName: string;
  ownerEmail: string;
  startDate: string;
  endDate: string;
  quantity: number;
  contactNumber: string;
  deliveryAddress: string;
  notes?: string;
  totalAmount: number;
  rentalPrice: number;
  rentalType: RentalType;
  paymentStatus: "unpaid" | "paid";
  bookingStatus: "pending" | "confirmed" | "completed" | "cancelled";
  stripeSessionId?: string | null;
  createdAt: string;
}

export interface BookingPayload {
  equipmentId: string;
  startDate: string;
  endDate: string;
  quantity: number;
  contactNumber: string;
  deliveryAddress: string;
  notes?: string;
}

export interface Payment {
  _id: string;
  bookingId: string;
  customerEmail: string;
  ownerEmail: string;
  amount: number;
  currency: string;
  transactionId: string;
  status: string;
  paidAt?: string;
  createdAt: string;
}

export interface Review {
  _id: string;
  customerName: string;
  customerImage?: string | null;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface AppUser {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  image?: string | null;
  role: Role;
  phone?: string | null;
  address?: string | null;
  createdAt?: string;
}

export interface Favorite {
  _id: string;
  equipmentId: string;
  equipment: Equipment | null;
  createdAt: string;
}

export interface SiteStats {
  totalEquipment: number;
  totalOwners: number;
  totalCustomers: number;
  totalRentals: number;
}

export interface OwnerAnalytics {
  totalEquipment: number;
  pendingEquipment: number;
  totalRentals: number;
  completedRentals: number;
  totalEarnings: number;
  monthlyEarnings: { month: string; earnings: number; bookings: number }[];
}

export interface AdminAnalytics {
  totalUsers: number;
  totalEquipment: number;
  totalBookings: number;
  pendingApprovals: number;
  completedRentals: number;
  totalRevenue: number;
  monthlyBookings: { month: string; bookings: number; revenue: number }[];
}
