"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/useToast";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import { ChevronLeft, Truck, Shield, Clock, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, clearCart, updateQuantity, removeItem } = useCart();
  const { showToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1); // 1 = cart review, 2 = details, 3 = confirmation
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    pickupDate: "",
    pickupTime: "",
    notes: "",
  });

  const subtotal = getSubtotal();
  const tax = subtotal * 0.1;
  const deliveryFee = subtotal > 50 ? 0 : 5;
  const total = subtotal + tax + deliveryFee;

  const today = new Date().toISOString().split("T")[0];
  const maxDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];

  const timeSlots = [
    "07:00", "07:30", "08:00", "08:30", "09:00", "09:30",
    "10:00", "10:30", "11:00", "11:30", "12:00", "12:30",
    "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
    "16:00", "16:30", "17:00",
  ];

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center py-16">
          <svg className="w-16 h-16 mx-auto mb-4 text-ember-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M15 19v-4h-2v4h-2v-6h4v6zm-4-8h-2v4h2v-4zM5 21h14c-.55-1.24-1.55-2.33-3-3.14V5H8v2H5v15zm11-3h-2V8h2v10z" />
          </svg>
          <h2 className="font-display font-semibold text-2xl text-charcoal-950 mb-2">Your cart is empty</h2>
          <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 max-w-sm mx-auto">
            Looks like you haven't added any bakes yet.
          </p>
          <Link href="/menu" className="btn btn-primary">Browse the Menu</Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    const orderData = {
      items: items.map((item) => ({
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
      })),
      customer: formData,
      totals: { subtotal, tax, deliveryFee, total },
    };

    console.log("Order placed:", orderData);
    showToast("Order placed successfully! Confirmation sent to your email.", "success");
    clearCart();
    setStep(3);
    setIsSubmitting(false);
  };

  return (
    <>
      <section className="page-hero relative bg-charcoal-950 text-cream-50">
        <div className="container">
          <p className="eyebrow eyebrow-light mb-3">Checkout</p>
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            Review your order
          </h1>
        </div>
      </section>

      <section className="section" aria-labelledby="checkout-heading">
        <div className="container">
          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-4 mb-10" role="navigation" aria-label="Checkout progress">
            <div className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${step >= 1 ? "bg-charcoal-950 text-cream-50" : "bg-ember-200 text-charcoal-400"}`}>1</div>
              <span className="hidden sm:block text-sm font-medium text-charcoal-600">Cart</span>
            </div>
            <div className="hidden md:block w-16 h-0.5 bg-ember-200" />
            <div className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${step >= 2 ? "bg-charcoal-950 text-cream-50" : "bg-ember-200 text-charcoal-400"}`}>2</div>
              <span className="hidden sm:block text-sm font-medium text-charcoal-600">Details</span>
            </div>
            <div className="hidden md:block w-16 h-0.5 bg-ember-200" />
            <div className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${step >= 3 ? "bg-charcoal-950 text-cream-50" : "bg-ember-200 text-charcoal-400"}`}>3</div>
              <span className="hidden sm:block text-sm font-medium text-charcoal-600">Confirm</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              {step === 1 && (
                <div className="space-y-4">
                  <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-6">Your Cart</h2>
                  <ul className="space-y-4" role="list">
                    {items.map((item) => (
                      <li key={item.product.id} className="flex gap-4 p-4 bg-cream-50 rounded-xl">
                        <Image
                          src={item.product.image}
                          alt=""
                          width={80}
                          height={80}
                          className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-charcoal-950 truncate">{item.product.name}</h3>
                          <p className="text-sm text-charcoal-500">{formatPrice(item.product.price)} each</p>
                          <div className="flex items-center gap-3 mt-2">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="w-8 h-8 rounded-lg bg-ember-100 text-charcoal-950 hover:bg-ember-200 flex items-center justify-center transition-colors"
                              aria-label={`Decrease ${item.product.name} quantity`}
                            >
                              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <span className="w-10 text-center font-medium text-charcoal-950">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="w-8 h-8 rounded-lg bg-ember-100 text-charcoal-950 hover:bg-ember-200 flex items-center justify-center transition-colors"
                              aria-label={`Increase ${item.product.name} quantity`}
                            >
                              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
                            </button>
                            <button
                              onClick={() => removeItem(item.product.id)}
                              className="ml-auto text-sm text-ember-600 hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                        <p className="font-semibold text-charcoal-950 whitespace-nowrap">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                      </li>
                    ))}
                  </ul>
                  <div className="flex justify-end pt-4 border-t border-ember-200">
                    <Button variant="outline" onClick={() => setStep(2)} size="lg">
                      Continue to Details
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </Button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-2">Your Details</h2>
                  <p className="text-charcoal-600 dark:text-charcoal-300 mb-6">
                    Fill in your details and choose a pickup time. We'll send a confirmation email.
                  </p>

                  <fieldset>
                    <legend className="font-display font-semibold text-lg text-charcoal-950 mb-4">Contact Information</legend>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-charcoal-950 mb-1">
                          Full Name <span className="text-ember-600">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 border border-ember-200 rounded-lg bg-cream-50 text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-ember-500 focus:border-transparent transition-shadow"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-charcoal-950 mb-1">
                          Email <span className="text-ember-600">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 border border-ember-200 rounded-lg bg-cream-50 text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-ember-500 focus:border-transparent transition-shadow"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>
                    <div className="mt-4">
                      <label htmlFor="phone" className="block text-sm font-medium text-charcoal-950 mb-1">
                        Phone <span className="text-ember-600">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 border border-ember-200 rounded-lg bg-cream-50 text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-ember-500 focus:border-transparent transition-shadow"
                        placeholder="+255 7XX XXX XXX"
                      />
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend className="font-display font-semibold text-lg text-charcoal-950 mb-4 mt-6">Pickup Details</legend>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="pickupDate" className="block text-sm font-medium text-charcoal-950 mb-1">
                          Pickup Date <span className="text-ember-600">*</span>
                        </label>
                        <input
                          type="date"
                          id="pickupDate"
                          required
                          min={today}
                          max={maxDate}
                          value={formData.pickupDate}
                          onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                          className="w-full px-4 py-3 border border-ember-200 rounded-lg bg-cream-50 text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-ember-500 focus:border-transparent transition-shadow"
                        />
                      </div>
                      <div>
                        <label htmlFor="pickupTime" className="block text-sm font-medium text-charcoal-950 mb-1">
                          Pickup Time <span className="text-ember-600">*</span>
                        </label>
                        <select
                          id="pickupTime"
                          required
                          value={formData.pickupTime}
                          onChange={(e) => setFormData({ ...formData, pickupTime: e.target.value })}
                          className="w-full px-4 py-3 border border-ember-200 rounded-lg bg-cream-50 text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-ember-500 focus:border-transparent transition-shadow appearance-none"
                        >
                          <option value="">Select a time</option>
                          {timeSlots.map((time) => (
                            <option key={time} value={time}>{time}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </fieldset>

                  <div>
                    <label htmlFor="notes" className="block text-sm font-medium text-charcoal-950 mb-1">
                      Special Instructions / Allergies
                    </label>
                    <textarea
                      id="notes"
                      rows={4}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-4 py-3 border border-ember-200 rounded-lg bg-cream-50 text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-ember-500 focus:border-transparent transition-shadow resize-y"
                      placeholder="Any dietary restrictions, allergies, or special requests..."
                    />
                  </div>

                  <div className="flex gap-4 pt-4 border-t border-ember-200">
                    <Button type="button" variant="outline" onClick={() => setStep(1)} size="lg">
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      Back to Cart
                    </Button>
                    <Button type="submit" size="lg" loading={isSubmitting} className="flex-1">
                      Place Order
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </Button>
                  </div>
                </form>
              )}

              {step === 3 && (
                <div className="text-center py-16">
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
                    <CheckCircle className="h-10 w-10 text-green-600" aria-hidden="true" />
                  </div>
                  <h2 className="font-display font-bold text-3xl text-charcoal-950 mb-3">Order Confirmed!</h2>
                  <p className="text-charcoal-600 dark:text-charcoal-300 mb-8 max-w-md mx-auto">
                    Thank you for your order. A confirmation email has been sent to <strong>{formData.email}</strong>. We'll have your bakes ready for pickup on <strong>{formData.pickupDate}</strong> at <strong>{formData.pickupTime}</strong>.
                  </p>
                  <div className="flex gap-4 justify-center">
                    <Link
                      href="/menu"
                      className={cn(
                        "inline-flex items-center justify-center gap-2 px-7 py-3 text-lg font-medium rounded-lg transition-all duration-200 whitespace-nowrap",
                        "border-2 border-charcoal-950 text-charcoal-950 hover:bg-charcoal-950 hover:text-cream-50"
                      )}
                    >
                      Continue Shopping
                    </Link>
                    <Link
                      href="/contact"
                      className={cn(
                        "inline-flex items-center justify-center gap-2 px-7 py-3 text-lg font-medium rounded-lg transition-all duration-200 whitespace-nowrap",
                        "bg-charcoal-950 text-cream-50 hover:bg-ember-700"
                      )}
                    >
                      View Order History
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 checkout-summary rounded-xl bg-ember-50 p-6 space-y-4">
                <h3 className="font-display font-semibold text-xl text-charcoal-950">Order Summary</h3>
                <ul className="space-y-3" role="list">
                  {items.map((item) => (
                    <li key={item.product.id} className="checkout-item flex justify-between">
                      <span className="checkout-item-name text-charcoal-700">
                        {item.product.name} × {item.quantity}
                      </span>
                      <span className="checkout-item-price font-medium text-charcoal-950">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-ember-200 pt-4 space-y-2">
                  <div className="flex justify-between text-sm text-charcoal-600">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-charcoal-600">
                    <span>Tax (10%)</span>
                    <span>{formatPrice(tax)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-charcoal-600">
                    <span>Delivery</span>
                    <span>{deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}</span>
                  </div>
                  {deliveryFee > 0 && (
                    <p className="text-xs text-ember-600 text-center">Add {formatPrice(50 - subtotal)} more for free delivery!</p>
                  )}
                </div>
                <div className="checkout-total flex justify-between text-lg font-semibold text-charcoal-950 pt-4 border-t border-ember-200">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>

                <div className="border-t border-ember-200 pt-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <Truck className="h-5 w-5 text-ember-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-charcoal-950">Free delivery over $50</p>
                      <p className="text-sm text-charcoal-500">Within 5-mile radius</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-ember-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-charcoal-950">Secure payment</p>
                      <p className="text-sm text-charcoal-500">Pay at pickup or delivery</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-ember-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-charcoal-950">Freshness guaranteed</p>
                      <p className="text-sm text-charcoal-500">Baked the same morning</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}