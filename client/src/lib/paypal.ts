export const paypalClientId = import.meta.env.VITE_PAYPAL_CLIENT_ID ?? "";

export const paypalMode =
  (import.meta.env.VITE_PAYPAL_MODE ?? "sandbox") as "sandbox" | "production";

export const isPayPalConfigured = Boolean(paypalClientId);

export const paypalScriptOptions = {
  clientId: paypalClientId,
  currency: "USD",
  intent: "capture" as const,
};

export function formatPayPalAmount(amount: number): string {
  return amount.toFixed(2);
}

export function isValidPayPalAmount(amount: number): boolean {
  return !isNaN(amount) && amount >= 1;
}
