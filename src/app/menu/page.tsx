"use client";

import { useState, useMemo } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { FilterChips } from "@/components/product/FilterChips";
import { products, categories } from "@/lib/data";
import type { Product, ProductCategory } from "@/types";

export default function MenuPage() {
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products.filter((p) => p.available));

  const handleFilter = (products: Product[]) => {
    setFilteredProducts(products);
  };

  return (
    <>
      <section className="page-hero relative bg-charcoal-950 text-cream-50">
        <div className="container">
          <p className="eyebrow eyebrow-light mb-3">The menu</p>
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            Baked before sunrise,<br />sold until it's gone.
          </h1>
          <p className="text-lg text-charcoal-200 max-w-2xl">
            The counter changes daily with the oven's mood. These are the regulars — pre-order to guarantee yours.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="menu-heading">
        <div className="container">
          <FilterChips products={products.filter((p) => p.available)} onFilter={handleFilter} />

          <div className="card-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" role="list" aria-label="Menu items">
            {filteredProducts.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <p className="text-charcoal-500 text-lg">No items found in this category.</p>
              </div>
            ) : (
              filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} priority={index < 3} />
              ))
            )}
          </div>

          {filteredProducts.length > 0 && (
            <p className="text-center text-sm text-charcoal-500 mt-8">
              Showing {filteredProducts.length} of {products.filter((p) => p.available).length} items
            </p>
          )}
        </div>
      </section>
    </>
  );
}