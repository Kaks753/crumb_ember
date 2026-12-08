"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/useToast";
import { Plus, Minus } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const images = product.thumbnails && product.thumbnails.length > 0
    ? [product.image, ...product.thumbnails]
    : [product.image];

  const handleAddToCart = () => {
    if (!product.available) return;
    addItem(product, quantity);
    showToast(`${product.name} ×${quantity} added to cart`, "success");
    setQuantity(1);
  };

  return (
    <div className="product-detail grid gap-8 lg:grid-cols-2">
      {/* Gallery */}
      <div className="product-gallery">
        <div className="product-main-image rounded-xl overflow-hidden relative">
          <Image
            src={images[selectedImage]}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        {images.length > 1 && (
          <div className="product-thumbnails flex gap-3 mt-4 overflow-x-auto pb-2 scrollbar-hide">
            {images.map((img, index) => (
              <button
                key={img}
                onClick={() => setSelectedImage(index)}
                className={`product-thumb flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                  index === selectedImage ? "border-ember-600" : "border-transparent hover:border-ember-300"
                }`}
                aria-label={`View image ${index + 1}`}
                aria-current={index === selectedImage ? "true" : "false"}
              >
                <Image
                  src={img}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="product-info">
        <p className="tagline-tag mb-2">{product.shortDescription}</p>
        <h1 className="font-display font-bold text-3xl md:text-4xl text-charcoal-950 mb-3">
          {product.name}
        </h1>
        <p className="product-price text-2xl font-bold text-ember-600 mb-6">
          {formatPrice(product.price)}
        </p>

        <div className="product-description text-charcoal-600 dark:text-charcoal-300 leading-relaxed mb-6">
          {product.description}
        </div>

        <div className="product-meta flex flex-wrap gap-4 mb-6 p-4 bg-ember-50 rounded-xl">
          <div className="meta-item flex items-center gap-2 text-sm text-charcoal-700">
            <span className="meta-icon" aria-hidden="true">
              {product.category === "breads" && (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 22v-8m0 0c0-4-3-6-7-6 0 4 3 6 7 6zm0 0c0-4 3-6 7-6 0 4-3 6-7 6zM12 14c0-3.5 0-6-2-9m2 9c0-3.5 0-6 2-9" />
                </svg>
              )}
              {product.category === "pastries" && (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" />
                  <path d="M12 6v6l4 2" />
                </svg>
              )}
              {product.category === "cakes" && (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" />
                  <path d="M12 6v6l4 2" />
                </svg>
              )}
              {product.category === "specials" && (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2z" />
                  <path d="M12 6v6l4 2" />
                </svg>
              )}
            </span>
            <span className="capitalize">{product.category}</span>
          </div>
          {product.tags.includes("vegan") && (
            <span className="meta-item flex items-center gap-2 text-sm text-charcoal-700 px-3 py-1 bg-cream-50 rounded-full">
              <svg className="w-4 h-4 text-ember-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                <path d="M8 12l2 2 4-4" />
              </svg>
              Vegan
            </span>
          )}
          {product.tags.includes("vegetarian") && (
            <span className="meta-item flex items-center gap-2 text-sm text-charcoal-700 px-3 py-1 bg-cream-50 rounded-full">
              <svg className="w-4 h-4 text-ember-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                <path d="M8 12l2 2 4-4" />
              </svg>
              Vegetarian
            </span>
          )}
          {product.tags.includes("nut-free") && (
            <span className="meta-item flex items-center gap-2 text-sm text-charcoal-700 px-3 py-1 bg-cream-50 rounded-full">
              <svg className="w-4 h-4 text-ember-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M10 12h4M12 10v4" />
              </svg>
              Nut-Free
            </span>
          )}
          {product.tags.includes("pre-order") && (
            <span className="meta-item flex items-center gap-2 text-sm text-charcoal-700 px-3 py-1 bg-cream-50 rounded-full">
              <svg className="w-4 h-4 text-ember-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              Pre-Order Only
            </span>
          )}
        </div>

        <div className="quantity-selector flex items-center gap-4 mb-6">
          <label htmlFor="quantity" className="font-medium text-charcoal-950">Quantity</label>
          <div className="quantity-input flex items-center border border-ember-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="quantity-btn w-12 h-12 flex items-center justify-center bg-ember-50 text-charcoal-950 hover:bg-ember-100 transition-colors text-xl"
              aria-label="Decrease quantity"
            >
              <Minus className="h-5 w-5" aria-hidden="true" />
            </button>
            <input
              type="number"
              id="quantity"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              min="1"
              max="50"
              className="w-16 h-12 text-center border-x border-ember-200 bg-cream-50 text-charcoal-950 focus:outline-none focus:ring-2 focus:ring-ember-500"
              inputMode="numeric"
            />
            <button
              onClick={() => setQuantity(Math.min(50, quantity + 1))}
              className="quantity-btn w-12 h-12 flex items-center justify-center bg-ember-50 text-charcoal-950 hover:bg-ember-100 transition-colors text-xl"
              aria-label="Increase quantity"
            >
              <Plus className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <Button
          onClick={handleAddToCart}
          disabled={!product.available}
          className="add-to-cart-btn w-full md:w-auto"
          size="lg"
        >
          {product.available ? "Add to Cart" : "Currently Unavailable"}
        </Button>

        {product.allergens && product.allergens.length > 0 && (
          <p className="mt-4 text-sm text-charcoal-500">
            <strong>Allergens:</strong> {product.allergens.join(", ")}
          </p>
        )}
      </div>
    </div>
  );
}