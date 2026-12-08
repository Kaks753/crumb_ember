import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Crumb & Ember's terms of service. Please read these terms carefully before using our website or placing orders.",
};

export default function TermsPage() {
  return (
    <>
      <section className="page-hero relative bg-charcoal-950 text-cream-50">
        <div className="container">
          <p className="eyebrow eyebrow-light mb-3">Legal</p>
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            Terms of Service
          </h1>
          <p className="text-lg text-charcoal-200 max-w-2xl">
            Last updated: December 2024
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="terms-content">
        <div className="container max-w-3xl">
          <div className="prose prose-charcoal max-w-none" id="terms-content">
            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">1. Agreement to Terms</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              By accessing and using the Crumb &amp; Ember website and placing orders, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.
            </p>

            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">2. Orders and Pricing</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              All orders are subject to availability. Prices are in USD and include applicable taxes. We reserve the right to correct pricing errors. Pre-orders close at 8 PM for next-day pickup. Custom cakes require 48 hours notice.
            </p>

            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">3. Payment</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              Payment is collected at pickup or delivery. We accept cash, major credit cards, and mobile payments. For large custom orders, a 50% deposit may be required.
            </p>

            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">4. Pickup and Delivery</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              Pickup is available during business hours at 12 Mill Lane, Old Town. Free delivery on orders over $50 within a 5-mile radius. Delivery times are estimates. Please notify us if you'll be late for pickup.
            </p>

            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">5. Cancellations and Refunds</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              Pre-orders can be cancelled up to 2 hours before pickup for a full refund. Custom cakes cancelled within 24 hours incur a 50% fee. No refunds for no-shows. Quality issues must be reported within 2 hours of pickup.
            </p>

            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">6. Allergens and Dietary Information</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              Our kitchen handles wheat, dairy, eggs, nuts, soy, and sesame. We cannot guarantee any product is completely free of allergens. Please inform us of any allergies when ordering. Nutritional information is approximate.
            </p>

            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">7. Intellectual Property</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              All content on this website — text, images, logos, recipes, branding — is the property of Crumb &amp; Ember or used with permission. You may not reproduce, distribute, or create derivative works without written permission.
            </p>

            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">8. Limitation of Liability</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              To the maximum extent permitted by law, Crumb &amp; Ember is not liable for indirect, incidental, or consequential damages. Our total liability shall not exceed the amount paid for the order in question.
            </p>

            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">9. Governing Law</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              These terms are governed by the laws of Tanzania. Any disputes shall be resolved in the courts of Dar es Salaam.
            </p>

            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">10. Contact Us</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              Questions about these Terms? Contact us at:
            </p>
            <address className="not-italic text-charcoal-600 dark:text-charcoal-300 leading-relaxed">
              Crumb &amp; Ember<br />
              12 Mill Lane, Old Town<br />
              Email: <a href="mailto:legal@crumbember.com" className="underline hover:text-ember-600">legal@crumbember.com</a>
            </address>
          </div>
        </div>
      </section>
    </>
  );
}