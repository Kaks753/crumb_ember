"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/useToast";
import { Button } from "@/components/ui/Button";
import { bakeryInfo } from "@/lib/data";
import { MapPin, Phone, Mail, Clock, Truck, Calendar } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function ContactPage() {
  const { items, getSubtotal, clearCart } = useCart();
  const { showToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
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
    showToast("Order placed successfully! We'll confirm via email.", "success");
    clearCart();
    setFormData({
      name: "",
      email: "",
      phone: "",
      pickupDate: "",
      pickupTime: "",
      notes: "",
    });
    setIsSubmitting(false);
  };

  const today = new Date().toISOString().split("T")[0];
  const maxDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];

  const timeSlots = [
    "07:00", "07:30", "08:00", "08:30", "09:00", "09:30",
    "10:00", "10:30", "11:00", "11:30", "12:00", "12:30",
    "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
    "16:00", "16:30", "17:00",
  ];

  return (
    <>
      <section className="page-hero relative bg-charcoal-950 text-cream-50">
        <div className="container">
          <p className="eyebrow eyebrow-light mb-3">Contact & Orders</p>
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            Let's get you baked goods.
          </h1>
          <p className="text-lg text-charcoal-200 max-w-2xl">
            Pre-order for pickup, ask about custom cakes, or just say hello.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-heading">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Info Column */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2 id="contact-heading" className="font-display font-bold text-2xl md:text-3xl text-charcoal-950 mb-6">
                  Visit Us
                </h2>
                <address className="not-italic space-y-4 text-charcoal-600 dark:text-charcoal-300">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-ember-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-charcoal-950">{bakeryInfo.address.street}</p>
                      <p>{bakeryInfo.address.city}, {bakeryInfo.address.country}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-ember-600 flex-shrink-0" aria-hidden="true" />
                    <a href={`tel:${bakeryInfo.phone.replace(/\s/g, "")}`} className="hover:text-ember-600 transition-colors">
                      {bakeryInfo.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-ember-600 flex-shrink-0" aria-hidden="true" />
                    <a href={`mailto:${bakeryInfo.email}`} className="hover:text-ember-600 transition-colors">
                      {bakeryInfo.email}
                    </a>
                  </div>
                </address>
              </div>

              <div className="border-t border-ember-200 pt-6">
                <h3 className="font-display font-semibold text-xl text-charcoal-950 mb-4">Hours</h3>
                <dl className="space-y-2 text-charcoal-600 dark:text-charcoal-300">
                  {bakeryInfo.hours.map((h) => (
                    <div key={h.day} className="flex justify-between">
                      <dt className="font-medium text-cream-400">{h.day}</dt>
                      <dd>{h.closed ? "Closed" : `${h.open} – ${h.close}`}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="border-t border-ember-200 pt-6">
                <h3 className="font-display font-semibold text-xl text-charcoal-950 mb-4">Order Info</h3>
                <ul className="space-y-3 text-sm text-charcoal-600 dark:text-charcoal-300">
                  <li className="flex items-start gap-2">
                    <Calendar className="h-5 w-5 text-ember-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span>Pre-orders close 8 PM for next-day pickup</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Truck className="h-5 w-5 text-ember-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span>Free delivery on orders over $50 (5-mile radius)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="h-5 w-5 text-ember-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <span>Custom cakes require 48 hours notice</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-2">
              {items.length > 0 ? (
                <form onSubmit={handleSubmit} className="contact-form space-y-6" noValidate>
                  <h2 className="font-display font-bold text-2xl md:text-3xl text-charcoal-950 mb-2">
                    Checkout
                  </h2>
                  <p className="text-charcoal-600 dark:text-charcoal-300">
                    Fill in your details and choose a pickup time. We'll send a confirmation email.
                  </p>

                  {/* Cart Summary */}
                  <div className="checkout-summary rounded-xl bg-ember-50 p-6">
                    <h3 className="font-display font-semibold text-lg text-charcoal-950 mb-4 pb-4 border-b border-ember-200">
                      Order Summary
                    </h3>
                    <ul className="space-y-3 mb-4" role="list">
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
                    <div className="checkout-total flex justify-between text-lg font-semibold text-charcoal-950 pt-4 border-t border-ember-200">
                      <span>Total</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                    {deliveryFee > 0 && (
                      <p className="text-xs text-ember-600 mt-2 text-center">
                        Add ${formatPrice(50 - subtotal)} more for free delivery!
                      </p>
                    )}
                  </div>

                  {/* Customer Info */}
                  <fieldset>
                    <legend className="font-display font-semibold text-lg text-charcoal-950 mb-4">Your Details</legend>
                    <div className="form-row grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="form-group">
                        <label htmlFor="name" className="block text-sm font-medium text-charcoal-950 mb-1">
                          Full Name <span className="text-ember-600">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 border border-ember-200 rounded-lg bg-cream-50 text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-ember-500 focus:border-transparent transition-shadow"
                          placeholder="Your name"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="email" className="block text-sm font-medium text-charcoal-950 mb-1">
                          Email <span className="text-ember-600">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 border border-ember-200 rounded-lg bg-cream-50 text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-ember-500 focus:border-transparent transition-shadow"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>
                    <div className="form-group mt-4">
                      <label htmlFor="phone" className="block text-sm font-medium text-charcoal-950 mb-1">
                        Phone <span className="text-ember-600">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 border border-ember-200 rounded-lg bg-cream-50 text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-ember-500 focus:border-transparent transition-shadow"
                        placeholder="+255 7XX XXX XXX"
                      />
                    </div>
                  </fieldset>

                  {/* Pickup Details */}
                  <fieldset>
                    <legend className="font-display font-semibold text-lg text-charcoal-950 mb-4">Pickup Details</legend>
                    <div className="form-row grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="form-group">
                        <label htmlFor="pickupDate" className="block text-sm font-medium text-charcoal-950 mb-1">
                          Pickup Date <span className="text-ember-600">*</span>
                        </label>
                        <input
                          type="date"
                          id="pickupDate"
                          name="pickupDate"
                          required
                          min={today}
                          max={maxDate}
                          value={formData.pickupDate}
                          onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                          className="w-full px-4 py-3 border border-ember-200 rounded-lg bg-cream-50 text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-ember-500 focus:border-transparent transition-shadow"
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="pickupTime" className="block text-sm font-medium text-charcoal-950 mb-1">
                          Pickup Time <span className="text-ember-600">*</span>
                        </label>
                        <select
                          id="pickupTime"
                          name="pickupTime"
                          required
                          value={formData.pickupTime}
                          onChange={(e) => setFormData({ ...formData, pickupTime: e.target.value })}
                          className="w-full px-4 py-3 border border-ember-200 rounded-lg bg-cream-50 text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-ember-500 focus:border-transparent transition-shadow appearance-none"
                        >
                          <option value="">Select a time</option>
                          {timeSlots.map((time) => (
                            <option key={time} value={time}>
                              {time}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </fieldset>

                  {/* Notes */}
                  <div className="form-group">
                    <label htmlFor="notes" className="block text-sm font-medium text-charcoal-950 mb-1">
                      Special Instructions / Allergies
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={4}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-4 py-3 border border-ember-200 rounded-lg bg-cream-50 text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-ember-500 focus:border-transparent transition-shadow resize-y"
                      placeholder="Any dietary restrictions, allergies, or special requests..."
                    />
                  </div>

                  {/* Submit */}
                  <Button type="submit" className="w-full md:w-auto" size="lg" loading={isSubmitting}>
                    {isSubmitting ? "Placing Order..." : "Place Order"}
                  </Button>

                  <p className="text-xs text-charcoal-500 text-center md:text-left">
                    By placing an order, you agree to our <a href="/terms" className="underline hover:text-ember-600">Terms</a> and <a href="/privacy" className="underline hover:text-ember-600">Privacy Policy</a>.
                  </p>
                </form>
              ) : (
                <div className="text-center py-16 bg-ember-50 rounded-xl">
                  <svg className="w-16 h-16 mx-auto mb-4 text-ember-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M15 19v-4h-2v4h-2v-6h4v6zm-4-8h-2v4h2v-4zM5 21h14c-.55-1.24-1.55-2.33-3-3.14V5H8v2H5v15zm11-3h-2V8h2v10z" />
                  </svg>
                  <h3 className="font-display font-semibold text-xl text-charcoal-950 mb-2">Your cart is empty</h3>
                  <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 max-w-sm mx-auto">
                    Add some delicious bakes from our menu, then come back here to place your order.
                  </p>
                  <Link
  href="/menu"
  className={cn(
    "inline-flex items-center justify-center gap-2 px-7 py-3 text-lg font-medium rounded-lg transition-all duration-200 whitespace-nowrap",
    "bg-charcoal-950 text-cream-50 hover:bg-ember-700"
  )}
>
  Browse the Menu
</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}