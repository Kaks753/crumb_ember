import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/product/ProductCard";
import { getFeaturedProducts, values, testimonials, bakeryInfo } from "@/lib/data";
import { cn } from "@/lib/utils";
import { BASE_PATH } from "@/lib/constants";

export default function HomePage() {
  const featuredProducts = getFeaturedProducts().slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="hero relative min-h-[70vh] flex items-center bg-charcoal-950 text-cream-50 overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true" style={{ backgroundImage: `url(${BASE_PATH}/assets/img/hero-bread.webp)`, backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", opacity: 0.15 }} />
        <div className="container relative z-10 hero-inner max-w-2xl">
          <p className="eyebrow eyebrow-light mb-3">Artisan bakery · Fired daily since 2019</p>
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
            Bread worth<br />waking up for.
          </h1>
          <p className="lead text-lg md:text-xl text-charcoal-200 mb-8 max-w-2xl">
            Slow-fermented loaves, laminated pastry and honey-glazed cakes — mixed by hand, baked over embers, gone by noon.
          </p>
          <div className="hero-actions flex flex-wrap gap-4 mb-10">
            <Link
              href="/menu"
              className={cn(
                "inline-flex items-center justify-center gap-2 px-7 py-3 text-lg font-medium rounded-lg transition-all duration-200 whitespace-nowrap",
                "bg-charcoal-950 text-cream-50 hover:bg-ember-700"
              )}
            >
              Browse the menu
            </Link>
            <Link
              href="/contact#order"
              className={cn(
                "inline-flex items-center justify-center gap-2 px-7 py-3 text-lg font-medium rounded-lg transition-all duration-200 whitespace-nowrap",
                "text-charcoal-950 hover:bg-ember-100"
              )}
            >
              Order ahead
            </Link>
          </div>
          <ul className="hero-meta flex flex-wrap gap-6 text-sm text-charcoal-300 list-none" role="list">
            <li className="flex items-center gap-2">Open Tue–Sun from 7 AM</li>
            <li className="flex items-center gap-2">Pre-orders close 8 PM</li>
            <li className="flex items-center gap-2">12 Mill Lane, Old Town</li>
          </ul>
        </div>
      </section>

      {/* Values Section */}
      <section className="section values" aria-label="What makes us different">
        <div className="container">
          <ul className="values-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" role="list">
            {values.map((value) => (
              <li key={value.id} className="value-card reveal p-6 rounded-xl bg-cream-50 text-center transition-transform hover:-translate-y-1">
                <div className="w-12 h-12 mx-auto mb-4 text-ember-600" aria-hidden="true">
                  {value.icon === "fire" && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
                      <path d="M12 2c1 4-5 6.5-5 11a5 5 0 0 0 10 0c0-2.2-1.2-3.8-2.4-5.4-.3 1.7-1.1 2.6-2 3C13.3 8 13 4.8 12 2z" />
                    </svg>
                  )}
                  {value.icon === "wheat" && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
                      <path d="M12 22v-8m0 0c0-4-3-6-7-6 0 4 3 6 7 6zm0 0c0-4 3-6 7-6 0 4-3 6-7 6zM12 14c0-3.5 0-6-2-9m2 9c0-3.5 0-6 2-9" />
                    </svg>
                  )}
                  {value.icon === "clock" && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3.5 2" />
                    </svg>
                  )}
                  {value.icon === "leaf" && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
                      <path d="M20 4C11 4 5 9 5 16v4m0-4c0-3 2-5 6-5m-6 9c8 1 15-4 15-16z" />
                    </svg>
                  )}
                </div>
                <h3 className="font-display font-semibold text-lg text-charcoal-950 mb-2">{value.title}</h3>
                <p className="text-sm text-charcoal-600 dark:text-charcoal-300">{value.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured Bakes */}
      <section className="section section-alt" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-head flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <p className="eyebrow">Today's featured bakes</p>
              <h2 id="featured-heading" className="font-display font-bold text-3xl md:text-4xl text-charcoal-950">
                Pulled from the oven this morning
              </h2>
            </div>
            <Link href="/menu" className="text-link mt-4 md:mt-0">
              See the full menu
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="card-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index < 2} />
            ))}
          </div>
        </div>
      </section>

      {/* Story Teaser */}
      <section className="section" aria-labelledby="story-heading">
        <div className="container">
          <div className="split grid gap-8 md:grid-cols-2 items-center">
            <figure className="split-media reveal rounded-xl overflow-hidden">
              <Image
                src={`${BASE_PATH}/assets/img/kneading.webp`}
                alt="Baker shaping dough by hand on a floured wooden bench"
                width={1200}
                height={800}
                className="w-full h-full object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </figure>
            <div className="split-body">
              <p className="eyebrow">Our story</p>
              <h2 id="story-heading" className="font-display font-bold text-3xl md:text-4xl text-charcoal-950 mb-4">
                One oven, lit every morning at four.
              </h2>
              <p className="text-charcoal-600 dark:text-charcoal-300 mb-4 leading-relaxed">
                Crumb &amp; Ember began with a secondhand mixer, a brick oven we built ourselves, and a stubborn belief that neighborhood bread should be extraordinary.
              </p>
              <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
                Nine years on, we still shape every loaf by hand — and the first bake still goes to whoever's queued outside.
              </p>
              <Link
                href="/about"
                className={cn(
                  "inline-flex items-center justify-center gap-2 px-5 py-2.5 text-base font-medium rounded-lg transition-all duration-200 whitespace-nowrap",
                  "border-2 border-charcoal-950 text-charcoal-950 hover:bg-charcoal-950 hover:text-cream-50"
                )}
              >
                Read our story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section-dark" aria-labelledby="testimonials-heading">
        <div className="container">
          <div className="section-head section-head-center mb-12">
            <p className="eyebrow eyebrow-light">Word of mouth</p>
            <h2 id="testimonials-heading" className="font-display font-bold text-3xl md:text-4xl text-cream-50">
              The queue says it first
            </h2>
          </div>
          <div className="quote-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.id} className="quote-card reveal p-8 rounded-xl bg-charcoal-950 text-cream-50">
                <p className="text-lg md:text-xl leading-relaxed mb-5 italic">"{testimonial.quote}"</p>
                <footer className="text-sm text-cream-400">— {testimonial.author}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="cta-band py-12 md:py-16" aria-labelledby="visit-heading">
        <div className="container">
          <div className="cta-inner flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-center md:text-left">
            <div>
              <h2 id="visit-heading" className="font-display font-bold text-3xl md:text-4xl text-cream-50 mb-2">
                Smell it before you see us.
              </h2>
              <p className="text-charcoal-300">
                Tue–Fri 7–18 · Sat 8–17 · Sun 8–14 · Closed Mondays
              </p>
            </div>
            <Link
              href="/contact"
              className={cn(
                "inline-flex items-center justify-center gap-2 px-7 py-3 text-lg font-medium rounded-lg transition-all duration-200 whitespace-nowrap",
                "bg-cream-50 text-charcoal-950 hover:bg-ember-100"
              )}
            >
              Plan your visit
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}