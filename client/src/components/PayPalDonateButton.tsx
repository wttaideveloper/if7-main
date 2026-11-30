import { useEffect, useRef, useState } from "react";
import {
  PayPalButtons,
  usePayPalScriptReducer,
} from "@paypal/react-paypal-js";
import { formatPayPalAmount, isPayPalConfigured, isValidPayPalAmount } from "@/lib/paypal";
import type { ShippingAddress } from "@/types/checkout";
import { useToast } from "@/hooks/use-toast";

type PayPalButtonLabel = "donate" | "pay" | "buynow" | "checkout";

export interface PayPalShippingDetails {
  fullName: string;
  address: ShippingAddress;
}

interface PayPalDonateButtonProps {
  amount: number;
  description: string;
  disabled?: boolean;
  label?: PayPalButtonLabel;
  successMessage?: string;
  shipping?: PayPalShippingDetails;
  onSuccess?: () => void;
}

type PaymentResult = {
  amount: number;
  message: string;
  transactionId?: string;
  pending: boolean;
};

type PayPalErrorDetail = { issue?: string; description?: string };

function getPayPalErrorDetail(err: unknown): PayPalErrorDetail | undefined {
  const e = err as { details?: PayPalErrorDetail[]; message?: string } | undefined;
  if (e?.details?.[0]) return e.details[0];
  // The SDK sometimes only exposes PayPal's JSON body inside the message.
  const match =
    typeof e?.message === "string" ? e.message.match(/"issue"\s*:\s*"([A-Z_]+)"/) : null;
  return match ? { issue: match[1] } : undefined;
}

export default function PayPalDonateButton(props: PayPalDonateButtonProps) {
  if (!isPayPalConfigured) {
    return (
      <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-3">
        PayPal is not configured. Add VITE_PAYPAL_CLIENT_ID to your .env.local file.
      </p>
    );
  }

  return <PayPalDonateButtonInner {...props} />;
}

function PayPalDonateButtonInner({
  amount,
  description,
  disabled = false,
  label = "donate",
  successMessage = "Your payment was completed successfully.",
  shipping,
  onSuccess,
}: PayPalDonateButtonProps) {
  const [{ isPending, isRejected }] = usePayPalScriptReducer();
  const { toast } = useToast();
  const [paid, setPaid] = useState<PaymentResult | null>(null);
  const valid = !disabled && isValidPayPalAmount(amount);

  // PayPal's button can hold on to the callbacks from an earlier render, so
  // read the latest values through a ref when the order is created/captured.
  const latest = useRef({ amount, description, successMessage, shipping, onSuccess });
  useEffect(() => {
    latest.current = { amount, description, successMessage, shipping, onSuccess };
  }, [amount, description, successMessage, shipping, onSuccess]);

  if (paid) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-green-200 bg-green-50 p-6 text-center"
      >
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-2xl text-white">
          ✓
        </div>
        <h3 className="text-xl font-semibold text-green-800">Thank you!</h3>
        <p className="mt-2 text-green-700">{paid.message}</p>
        <p className="mt-1 text-green-700">
          Amount: <span className="font-semibold">${paid.amount.toFixed(2)}</span>
        </p>
        {paid.pending && (
          <p className="mt-2 text-sm text-amber-700">
            PayPal is still processing it. You'll get an email from PayPal when it's done.
          </p>
        )}
        {paid.transactionId && (
          <p className="mt-3 text-sm text-gray-600">
            Transaction ID: <span className="font-mono">{paid.transactionId}</span>
          </p>
        )}
        <p className="mt-1 text-sm text-gray-500">PayPal will email you a receipt.</p>
        <button
          type="button"
          onClick={() => setPaid(null)}
          className="mt-5 text-sm font-medium text-blue-700 underline hover:text-blue-900"
        >
          Make another payment
        </button>
      </div>
    );
  }

  if (isRejected) {
    return (
      <p className="text-sm text-red-600">
        PayPal could not load. Check your Client ID and mode (sandbox vs production).
      </p>
    );
  }

  if (isPending) {
    return <p className="text-sm text-gray-500">Loading PayPal…</p>;
  }

  if (!valid) {
    return (
      <p className="text-sm text-gray-500">Enter at least $1 to enable PayPal checkout.</p>
    );
  }

  return (
    <div className="w-full">
      <PayPalButtons
        style={{ layout: "vertical", shape: "rect", label }}
        forceReRender={[amount, description, label, shipping?.fullName ?? ""]}
        createOrder={(_data, actions) => {
          const { amount: orderAmount, description: orderDescription, shipping: ship } =
            latest.current;
          return actions.order.create({
            intent: "CAPTURE",
            purchase_units: [
              {
                description: orderDescription,
                amount: {
                  currency_code: "USD",
                  value: formatPayPalAmount(orderAmount),
                },
                ...(ship && {
                  shipping: {
                    name: { full_name: ship.fullName },
                    address: {
                      address_line_1: ship.address.addressLine1,
                      address_line_2: ship.address.addressLine2 || undefined,
                      admin_area_2: ship.address.city,
                      admin_area_1: ship.address.state,
                      postal_code: ship.address.zip,
                      country_code: ship.address.country,
                    },
                  },
                }),
              },
            ],
          });
        }}
        onApprove={async (_data, actions) => {
          if (!actions.order) throw new Error("PayPal order is unavailable.");

          let result;
          try {
            result = await actions.order.capture();
          } catch (err) {
            // Card/funding source declined: let the buyer pick another one.
            if (getPayPalErrorDetail(err)?.issue === "INSTRUMENT_DECLINED") {
              toast({
                title: "Payment method declined",
                description: "Please choose a different card or funding source.",
                variant: "destructive",
              });
              return actions.restart();
            }
            throw err;
          }

          if (result?.status !== "COMPLETED") {
            throw new Error(
              `Payment was not completed (status: ${result?.status ?? "unknown"}).`,
            );
          }

          const capture = result.purchase_units?.[0]?.payments?.captures?.[0];
          const { amount: paidAmount, successMessage: message, onSuccess: done } =
            latest.current;
          setPaid({
            amount: paidAmount,
            message,
            transactionId: capture?.id ?? result.id,
            pending: capture?.status === "PENDING",
          });
          toast({ title: "Thank you!", description: message });
          done?.();
        }}
        onError={(err) => {
          console.error("PayPal error:", err);
          const detail = getPayPalErrorDetail(err);
          toast({
            title: "Payment failed",
            description:
              detail?.description ||
              (err instanceof Error && err.message && !err.message.startsWith("{")
                ? err.message
                : "Something went wrong with PayPal. Please try again."),
            variant: "destructive",
          });
        }}
        onCancel={() => {
          toast({
            title: "Payment cancelled",
            description: "You can try again whenever you're ready.",
          });
        }}
      />
    </div>
  );
}
