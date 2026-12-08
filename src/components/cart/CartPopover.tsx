"use client";

import Image from "next/image";
import { useCart } from "@/hooks/useCart";
import { Plus, Minus, Trash2, ChevronRight } from "lucide-react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function CartPopover() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal } = useCart();
  const subtotal = getSubtotal();
  const tax = subtotal * 0.1;
  const deliveryFee = subtotal > 50 ? 0 : 5;
  const total = subtotal + tax + deliveryFee;

  if (!isOpen && items.length === 0) return null;

  return (
    <>
      <div
        className={cn("fixed inset-0 bg-black/20 z-50 transition-opacity", isOpen ? "opacity-100" : "opacity-0 pointer-events-none")}
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        className={cn("cart-popover fixed bottom-16 right-4 left-4 md:right-4 md:left-auto md:w-96 z-60", isOpen ? "open" : "")}
        role="dialog"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-xl text-charcoal-950">Your Cart</h3>
          <button
            onClick={closeCart}
            className="p-1 text-charcoal-400 hover:text-charcoal-950 transition-colors rounded-lg hover:bg-ember-100"
            aria-label="Close cart"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="cart-items max-h-80 overflow-y-auto pr-2 mb-4">
          {items.length === 0 ? (
            <p className="empty-cart text-center text-charcoal-500 py-8">Your cart is empty</p>
          ) : (
            <ul className="space-y-3" role="list">
              {items.map((item) => (
                <li key={item.product.id} className="cart-item flex gap-3">
                  <Image
                    src={item.product.image}
                    alt=""
                    width={64}
                    height={64}
                    className="cart-item-image rounded-lg object-cover"
                    loading="lazy"
                  />
                  <div className="cart-item-details flex-1 min-w-0">
                    <h4 className="cart-item-name font-medium text-charcoal-950 truncate">{item.product.name}</h4>
                    <p className="cart-item-price text-sm text-charcoal-500">{formatPrice(item.product.price)}</p>
                    <div className="cart-item-quantity flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="quantity-btn h-7 w-7 rounded-md bg-ember-100 text-charcoal-950 hover:bg-ember-200 transition-colors flex items-center justify-center"
                        aria-label={`Decrease quantity of ${item.product.name}`}
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium text-charcoal-950">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="quantity-btn h-7 w-7 rounded-md bg-ember-100 text-charcoal-950 hover:bg-ember-200 transition-colors flex items-center justify-center"
                        aria-label={`Increase quantity of ${item.product.name}`}
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="p-1 text-charcoal-400 hover:text-red-500 transition-colors rounded-lg hover:bg-ember-100 self-start"
                    aria-label={`Remove ${item.product.name} from cart`}
                  >
                    <Trash2 className="h-5 w-5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <>
            <div className="cart-total flex justify-between text-lg font-semibold text-charcoal-950 mb-4 pb-4 border-t border-ember-200">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="space-y-2 text-sm text-charcoal-600 mb-4">
              <div className="flex justify-between">
                <span>Estimated Tax (10%)</span>
                <span>{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}</span>
              </div>
              {deliveryFee > 0 && (
                <p className="text-xs text-ember-600">Free delivery on orders over $50</p>
              )}
            </div>
            <div className="checkout-total flex justify-between text-lg font-semibold text-charcoal-950 mb-4 pb-4 border-t border-ember-200">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <Link
              href="/checkout"
              className="btn btn-primary btn-lg w-full text-center"
              onClick={closeCart}
            >
              Proceed to Checkout
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </>
        )}
      </aside>
    </>
  );
}