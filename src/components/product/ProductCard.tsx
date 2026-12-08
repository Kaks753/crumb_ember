"use client";

import Image from "next/image";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/useToast";
import { ShoppingBag, Heart } from "lucide-react";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const [isWished, setIsWished] = useState(false);

  // Load wishlist status from localStorage on mount
  useEffect(() => {
    const raw = typeof window !== "undefined" ? window.localStorage.getItem("wishlist") : null;
    if (raw) {
      try {
        const items: string[] = JSON.parse(raw);
        setIsWished(items.includes(product.id));
      } catch {
        /* ignore corrupt data */
      }
    }
  }, [product.id]);

  // Toggle wishlist
  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    let items: string[] = [];
    try {
      items = JSON.parse(window.localStorage.getItem("wishlist") || "[]");
    } catch {
      items = [];
    }

    if (isWished) {
      items = items.filter((id) => id !== product.id);
      setIsWished(false);
      showToast(`${product.name} removed from wishlist`, "info");
    } else {
      items.push(product.id);
      setIsWished(true);
      showToast(`${product.name} saved to wishlist`, "success");
    }

    window.localStorage.setItem("wishlist", JSON.stringify(items));
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    showToast(`${product.name} added to cart`, "success");
  };

  return (
    <article className={cn("product-card reveal group", product.featured && "featured")}>
      <div className="product-media relative image-zoom-container">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
          priority={priority}
          loading={priority ? "eager" : "lazy"}
        />
        <span className="price-pill">{product.price.toFixed(2)}</span>
        <button
          className={cn(
            "absolute top-3 right-3 z-10 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-md",
            "transition-transform hover:scale-110 active:scale-95",
            "wishlist-heart",
            isWished && "active"
          )}
          onClick={handleWishlistToggle}
          aria-pressed={isWished}
          aria-label={isWished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        >
          <Heart
            className={cn(
              "h-5 w-5 transition-all duration-300",
              isWished ? "fill-red-500 text-red-500" : "text-charcoal-900"
            )}
            aria-hidden="true"
          />
        </button>
        <button
          className={cn(
            "add-to-cart absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 delay-100",
            "bg-charcoal-950 text-cream-50 px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-ember-700 shadow-lg"
          )}
          onClick={handleAddToCart}
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          Add to Cart
        </button>
      </div>
      <div className="product-body">
        <p className="tagline-tag">{product.shortDescription}</p>
        <h3 className="font-display font-semibold text-lg text-charcoal-950">{product.name}</h3>
        <p className="text-charcoal-600 dark:text-charcoal-300 text-sm mt-1 line-clamp-2">{product.description}</p>
      </div>
    </article>
  );
}