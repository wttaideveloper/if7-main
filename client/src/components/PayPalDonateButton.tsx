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
  const valid = !disabled && isValidPayPalAmount(amount);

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
        createOrder={(_data, actions) =>
          actions.order.create({
            purchase_units: [
              {
                description,
                amount: {
                  currency_code: "USD",
                  value: formatPayPalAmount(amount),
                },
                ...(shipping && {
                  shipping: {
                    name: { full_name: shipping.fullName },
                    address: {
                      address_line_1: shipping.address.addressLine1,
                      address_line_2: shipping.address.addressLine2 || undefined,
                      admin_area_2: shipping.address.city,
                      admin_area_1: shipping.address.state,
                      postal_code: shipping.address.zip,
                      country_code: shipping.address.country,
                    },
                  },
                }),
              },
            ],
          })
        }
        onApprove={async (_data, actions) => {
          await actions.order?.capture();
          toast({
            title: "Thank you!",
            description: successMessage,
          });
          onSuccess?.();
        }}
        onError={() => {
          toast({
            title: "Payment error",
            description: "Something went wrong with PayPal. Please try again.",
            variant: "destructive",
          });
        }}
      />
    </div>
  );
}
