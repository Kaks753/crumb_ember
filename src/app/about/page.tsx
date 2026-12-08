import Image from "next/image";
import Link from "next/link";
import { bakeryInfo, values } from "@/lib/data";

export default function AboutPage() {
  return (
    <>
      <section className="page-hero relative bg-charcoal-950 text-cream-50">
        <div className="container">
          <p className="eyebrow eyebrow-light mb-3">Our story</p>
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            One oven, lit every morning at four.
          </h1>
        </div>
      </section>

      <section className="section" aria-labelledby="story-heading">
        <div className="container max-w-4xl">
          <div className="prose prose-charcoal max-w-none">
            <p className="lead text-xl text-charcoal-600 dark:text-charcoal-300 mb-8">
              Crumb &amp; Ember began with a secondhand mixer, a brick oven we built ourselves, and a stubborn belief that neighborhood bread should be extraordinary.
            </p>

            <h2 id="story-heading" className="font-display font-bold text-3xl text-charcoal-950 mb-4 mt-12">The Beginning</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              In 2015, founder Mara Kiln took over a shuttered corner bakery on Mill Lane. The equipment was ancient, the lease was month-to-month, and the neighborhood had forgotten what real bread tasted like. She started with three loaves a day — a country sourdough, a whole wheat boule, and a rye. She mixed by hand, fermented overnight in a repurposed wine cooler, and baked in a wood-fired oven she and her brother built from reclaimed brick.
            </p>

            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              The first customers were skeptical. "Why is the crust so dark?" "Why does it cost more?" But the ones who tasted it came back. Then they brought friends. By the end of the first month, the line stretched around the block before dawn.
            </p>

            <h2 className="font-display font-bold text-3xl text-charcoal-950 mb-4 mt-12">The Process</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              Nothing has changed. We still mill our flour weekly from regional grain. We still ferment every dough for 24 to 48 hours. We still laminate our croissants by hand over three days. We still fire the oven at 4 AM, and the first bake still goes to whoever's waiting outside.
            </p>

            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              Our team has grown to eight bakers, but the philosophy hasn't: ingredient integrity, time, and fire. No shortcuts. No preservatives. No compromises.
            </p>

            <h2 className="font-display font-bold text-3xl text-charcoal-950 mb-4 mt-12">The Oven</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              The heart of Crumb &amp; Ember is our wood-fired oven — a 4-ton brick dome that holds 450°F with a consistency no gas oven can match. It gives every loaf its signature blistered crust, every pastry its caramelized layers, every cake its subtle smoky depth. We feed it oak and fruitwood from a sustainable local forestry, and the ash goes back to the farm as fertilizer.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-labelledby="values-heading">
        <div className="container">
          <div className="section-head section-head-center mb-12">
            <p className="eyebrow">What makes us different</p>
            <h2 id="values-heading" className="font-display font-bold text-3xl md:text-4xl text-charcoal-950">
              Four principles, zero compromises
            </h2>
          </div>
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

      <section className="section" aria-labelledby="team-heading">
        <div className="container max-w-4xl">
          <div className="section-head section-head-center mb-12">
            <p className="eyebrow">Meet the bakers</p>
            <h2 id="team-heading" className="font-display font-bold text-3xl md:text-4xl text-charcoal-950">
              Hands that know the dough
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Mara Kiln", role: "Founder & Head Baker", bio: "Started Crumb & Ember in 2015. Believes the best ingredient is patience." },
              { name: "Jonas Webb", role: "Pastry Chef", bio: "Trained in Lyon. Makes croissants that shatter like glass." },
              { name: "Aisha Chen", role: "Bread Baker", bio: "Manages our starter library — 12 cultures, some over 100 years old." },
              { name: "Tomás Ruiz", role: "Oven Master", bio: "Knows the oven's mood better than anyone. Hasn't taken a sick day in 6 years." },
            ].map((baker) => (
              <div key={baker.name} className="text-center reveal">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-ember-100 flex items-center justify-center overflow-hidden">
                  <svg className="w-16 h-16 text-ember-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <h3 className="font-display font-semibold text-lg text-charcoal-950 mb-1">{baker.name}</h3>
                <p className="text-sm text-ember-600 font-medium mb-2">{baker.role}</p>
                <p className="text-sm text-charcoal-600 dark:text-charcoal-300">{baker.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band py-12 md:py-16" aria-labelledby="visit-heading">
        <div className="container">
          <div className="cta-inner flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-center md:text-left">
            <div>
              <h2 id="visit-heading" className="font-display font-bold text-3xl md:text-4xl text-cream-50 mb-2">
                Come say hello.
              </h2>
              <p className="text-charcoal-300">
                We're at 12 Mill Lane, Old Town. Tue–Sun, from 7 AM.
              </p>
            </div>
            <Link href="/contact" className="btn btn-light btn-lg">Plan your visit</Link>
          </div>
        </div>
      </section>
    </>
  );
}