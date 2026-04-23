// Domain shared types

export type UserRole = "customer" | "provider" | "admin" | "ops";

export type OrderStatus =
  | "draft"
  | "requested"
  | "quoted"
  | "accepted"
  | "in_progress"
  | "completed"
  | "cancelled"
  | "disputed";

export type PaymentStatus =
  | "pending"
  | "authorized"
  | "captured"
  | "released"
  | "refunded"
  | "failed";

export type ProviderStatus =
  | "pending_verification"
  | "verified"
  | "rejected"
  | "suspended";

export interface GeoLocation {
  latitude: number;
  longitude: number;
  address?: string;
  city?: string;
  region?: string;
  country?: string;
}
