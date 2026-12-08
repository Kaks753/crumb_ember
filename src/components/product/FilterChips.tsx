"use client";

import { useState, useMemo } from "react";
import type { Product, ProductCategory } from "@/types";
import { categories } from "@/lib/data";
import { cn } from "@/lib/utils";

type FilterCategory = ProductCategory | "all";

interface FilterChipsProps {
  products: Product[];
  onFilter: (filtered: Product[]) => void;
}

export function FilterChips({ products, onFilter }: FilterChipsProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

  const filteredProducts = useMemo(() => {
    if (activeFilter === "all") return products;
    return products.filter((p) => p.category === activeFilter);
  }, [products, activeFilter]);

  const handleFilterChange = (category: FilterCategory) => {
    setActiveFilter(category);
    onFilter(category === "all" ? products : products.filter((p) => p.category === category));
  };

  return (
    <>
      <div className="filter-bar flex flex-wrap gap-2 justify-center mb-8" role="group" aria-label="Filter menu by category">
        <button
          type="button"
          className={cn("chip px-4 py-2 rounded-full text-sm font-medium transition-all", activeFilter === "all" ? "bg-charcoal-950 text-cream-50" : "bg-ember-100 text-charcoal-950 hover:bg-ember-200")}
          onClick={() => handleFilterChange("all")}
          aria-pressed={activeFilter === "all"}
        >
          All Bakes
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={cn("chip px-4 py-2 rounded-full text-sm font-medium transition-all", activeFilter === cat.id ? "bg-charcoal-950 text-cream-50" : "bg-ember-100 text-charcoal-950 hover:bg-ember-200")}
            onClick={() => handleFilterChange(cat.id)}
            aria-pressed={activeFilter === cat.id}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </>
  );
}