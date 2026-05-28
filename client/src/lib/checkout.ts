import type { ShippingAddress } from "@/types/checkout";

export function validateShippingAddress(address: ShippingAddress): string | null {
  if (!address.fullName.trim()) return "Full name is required.";
  if (!address.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address.email)) {
    return "A valid email is required.";
  }
  if (!address.phone.trim()) return "Phone number is required.";
  if (!address.addressLine1.trim()) return "Street address is required.";
  if (!address.city.trim()) return "City is required.";
  if (!address.state.trim()) return "State / province is required.";
  if (!address.zip.trim()) return "ZIP / postal code is required.";
  if (!address.country.trim()) return "Country is required.";
  return null;
}

export function formatShippingSummary(address: ShippingAddress): string {
  const lines = [
    address.fullName,
    address.addressLine1,
    address.addressLine2,
    `${address.city}, ${address.state} ${address.zip}`,
    address.country,
    address.email,
    address.phone,
  ].filter(Boolean);
  return lines.join(" | ");
}
