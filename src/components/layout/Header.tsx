"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { Menu, X, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getTotalItems, openCart } = useCart();
  const cartCount = getTotalItems();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={cn("site-header sticky top-0 z-100 transition-all duration-200", isScrolled && "shadow-sm")}>
      <div className="container site-header-inner">
        <Link href="/" className="site-logo-wrapper" aria-label="Crumb & Ember - Home">
          <svg className="site-logo" viewBox="0 0 220 40" fill="none" aria-hidden="true">
            <text x="0" y="28" fontFamily="Fraunces, serif" fontSize="28" fontWeight="600" fill="#241A14">Crumb &amp; Ember</text>
          </svg>
        </Link>

        <nav className="nav-menu" role="navigation" aria-label="Main navigation">
          <ul className="flex items-center gap-10 list-none">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="nav-link"
                  aria-current={item.href === "/" ? "page" : undefined}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            className="cart-icon relative"
            onClick={openCart}
            aria-label={`View cart${cartCount > 0 ? ` with ${cartCount} items` : ""}`}
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {cartCount > 0 && (
              <span className="cart-count" aria-hidden="true">{cartCount}</span>
            )}
          </button>

          <button
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div id="mobile-menu" className="border-t border-ember-200 bg-cream-50 py-4 md:hidden">
          <nav className="container" aria-label="Mobile navigation">
            <ul className="flex flex-col gap-2">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="block px-3 py-2 text-base font-medium text-charcoal-700 rounded-lg hover:bg-ember-100 hover:text-ember-600"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}