import { useMemo, useState } from "react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PayPalDonateButton from "@/components/PayPalDonateButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  getProductById,
  getShippingCost,
  FREE_SHIPPING_THRESHOLD,
} from "@/data/products";
import { validateShippingAddress, formatShippingSummary } from "@/lib/checkout";
import {
  emptyShippingAddress,
  type CheckoutStep,
  type ShippingAddress,
} from "@/types/checkout";
import { Check, ChevronLeft, Package, MapPin, CreditCard } from "lucide-react";

const steps: { id: CheckoutStep; label: string; icon: typeof Package }[] = [
  { id: "review", label: "Review", icon: Package },
  { id: "shipping", label: "Shipping", icon: MapPin },
  { id: "payment", label: "Payment", icon: CreditCard },
];

export default function ProductCheckout() {
  const productId = Number(new URLSearchParams(window.location.search).get("id"));
  const product = getProductById(productId);

  const [step, setStep] = useState<CheckoutStep>("review");
  const [quantity, setQuantity] = useState(1);
  const [shipping, setShipping] = useState<ShippingAddress>(emptyShippingAddress);
  const [shippingError, setShippingError] = useState<string | null>(null);
  const [orderComplete, setOrderComplete] = useState(false);

  const subtotal = product ? product.price * quantity : 0;
  const shippingCost = getShippingCost(subtotal);
  const total = subtotal + shippingCost;

  const stepIndex = steps.findIndex((s) => s.id === step);

  const updateShipping = (field: keyof ShippingAddress, value: string) => {
    setShipping((prev) => ({ ...prev, [field]: value }));
    setShippingError(null);
  };

  const goToShipping = () => {
    if (quantity < 1) return;
    setStep("shipping");
  };

  const goToPayment = () => {
    const error = validateShippingAddress(shipping);
    if (error) {
      setShippingError(error);
      return;
    }
    setStep("payment");
  };

  const paymentDescription = useMemo(() => {
    if (!product) return "";
    return `${product.name} x${quantity} — Ship to: ${formatShippingSummary(shipping)}`;
  }, [product, quantity, shipping]);

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
        <Header />
        <div className="max-w-lg mx-auto pt-32 px-4 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Product not found</h1>
          <Link href="/products">
            <Button>Back to products</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
        <Header />
        <div className="max-w-lg mx-auto pt-32 px-4 text-center">
          <div className="bg-white rounded-3xl shadow-xl p-10">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Order confirmed!</h1>
            <p className="text-gray-600 mb-6">
              Thank you for your order. We&apos;ll ship {product.name} to{" "}
              <strong>{shipping.city}, {shipping.state}</strong> soon.
            </p>
            <Link href="/products">
              <Button className="w-full">Continue shopping</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
      <Header />

      <div className="max-w-3xl mx-auto pt-28 pb-16 px-4">
        <Link
          href="/products"
          className="inline-flex items-center text-sm text-purple-600 hover:text-purple-800 mb-6"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back to products
        </Link>

        <h1 className="text-3xl font-bold text-gray-800 mb-8">Checkout</h1>

        {/* Step indicator */}
        <div className="flex items-center justify-between mb-10">
          {steps.map((s, i) => {
            const Icon = s.icon;
            const active = i === stepIndex;
            const done = i < stepIndex;
            return (
              <div key={s.id} className="flex flex-1 items-center">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition ${
                      done
                        ? "bg-green-500 border-green-500 text-white"
                        : active
                          ? "bg-purple-600 border-purple-600 text-white"
                          : "bg-white border-gray-300 text-gray-400"
                    }`}
                  >
                    {done ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                  </div>
                  <span
                    className={`text-xs mt-2 font-medium ${active ? "text-purple-600" : "text-gray-500"}`}
                  >
                    {s.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 mx-2 mb-6 ${i < stepIndex ? "bg-green-500" : "bg-gray-200"}`}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Main step content */}
          <div className="lg:col-span-3 bg-white rounded-2xl shadow-lg p-6 md:p-8">
            {step === "review" && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-800">Review your order</h2>
                <div className="flex gap-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-24 h-24 object-cover rounded-xl"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">{product.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{product.description}</p>
                    <p className="text-lg font-bold text-purple-600 mt-2">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div>
                  <Label htmlFor="quantity">Quantity</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min={1}
                    max={10}
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(Math.max(1, Math.min(10, Number(e.target.value) || 1)))
                    }
                    className="mt-1 max-w-[120px]"
                  />
                </div>

                {subtotal < FREE_SHIPPING_THRESHOLD && (
                  <p className="text-sm text-gray-500 bg-purple-50 rounded-lg p-3">
                    Add ${(FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2)} more for free shipping
                    (orders over ${FREE_SHIPPING_THRESHOLD}).
                  </p>
                )}

                <Button
                  onClick={goToShipping}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600"
                >
                  Continue to shipping
                </Button>
              </div>
            )}

            {step === "shipping" && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">Shipping address</h2>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <Label htmlFor="fullName">Full name</Label>
                    <Input
                      id="fullName"
                      value={shipping.fullName}
                      onChange={(e) => updateShipping("fullName", e.target.value)}
                      className="mt-1"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={shipping.email}
                      onChange={(e) => updateShipping("email", e.target.value)}
                      className="mt-1"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={shipping.phone}
                      onChange={(e) => updateShipping("phone", e.target.value)}
                      className="mt-1"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="addressLine1">Street address</Label>
                    <Input
                      id="addressLine1"
                      value={shipping.addressLine1}
                      onChange={(e) => updateShipping("addressLine1", e.target.value)}
                      className="mt-1"
                      placeholder="123 Main St"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="addressLine2">Apt, suite, etc. (optional)</Label>
                    <Input
                      id="addressLine2"
                      value={shipping.addressLine2}
                      onChange={(e) => updateShipping("addressLine2", e.target.value)}
                      className="mt-1"
                      placeholder="Apt 4B"
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={shipping.city}
                      onChange={(e) => updateShipping("city", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">State / Province</Label>
                    <Input
                      id="state"
                      value={shipping.state}
                      onChange={(e) => updateShipping("state", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="zip">ZIP / Postal code</Label>
                    <Input
                      id="zip"
                      value={shipping.zip}
                      onChange={(e) => updateShipping("zip", e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="country">Country</Label>
                    <Input
                      id="country"
                      value={shipping.country}
                      onChange={(e) => updateShipping("country", e.target.value.toUpperCase())}
                      className="mt-1"
                      placeholder="US"
                      maxLength={2}
                    />
                  </div>
                </div>

                {shippingError && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
                    {shippingError}
                  </p>
                )}

                <div className="flex gap-3 pt-2">
                  <Button variant="outline" onClick={() => setStep("review")}>
                    Back
                  </Button>
                  <Button
                    onClick={goToPayment}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600"
                  >
                    Continue to payment
                  </Button>
                </div>
              </div>
            )}

            {step === "payment" && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-800">Payment</h2>

                <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-700 space-y-1">
                  <p className="font-semibold text-gray-900">Shipping to</p>
                  <p>{shipping.fullName}</p>
                  <p>{shipping.addressLine1}</p>
                  {shipping.addressLine2 && <p>{shipping.addressLine2}</p>}
                  <p>
                    {shipping.city}, {shipping.state} {shipping.zip}
                  </p>
                  <p>{shipping.country}</p>
                  <p className="pt-2 text-gray-500">{shipping.email} · {shipping.phone}</p>
                </div>

                <PayPalDonateButton
                  amount={total}
                  description={paymentDescription}
                  label="pay"
                  successMessage={`Your order for ${product.name} is confirmed!`}
                  shipping={{
                    fullName: shipping.fullName,
                    address: shipping,
                  }}
                  onSuccess={() => setOrderComplete(true)}
                />

                <Button variant="outline" onClick={() => setStep("shipping")} className="w-full">
                  Edit shipping address
                </Button>
              </div>
            )}
          </div>

          {/* Order summary sidebar */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-28">
              <h3 className="font-bold text-gray-800 mb-4">Order summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">
                    {product.name} × {quantity}
                  </span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span>
                    {shippingCost === 0 ? (
                      <span className="text-green-600 font-medium">Free</span>
                    ) : (
                      `$${shippingCost.toFixed(2)}`
                    )}
                  </span>
                </div>
                <div className="border-t pt-2 flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span className="text-purple-600">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
