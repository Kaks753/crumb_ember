import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Crumb & Ember's privacy policy. How we collect, use, and protect your personal information.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero relative bg-charcoal-950 text-cream-50">
        <div className="container">
          <p className="eyebrow eyebrow-light mb-3">Legal</p>
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg text-charcoal-200 max-w-2xl">
            Last updated: December 2024
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="privacy-content">
        <div className="container max-w-3xl">
          <div className="prose prose-charcoal max-w-none" id="privacy-content">
            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">1. Information We Collect</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              We collect information you provide directly to us, such as when you place an order, subscribe to our newsletter, or contact us. This may include your name, email address, phone number, delivery address, payment information, and order history.
            </p>

            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">2. How We Use Your Information</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              We use the information we collect to process and fulfill your orders, communicate with you about your orders, send promotional emails (with your consent), improve our website and services, and comply with legal obligations.
            </p>

            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">3. Information Sharing</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              We do not sell your personal information. We may share your information with service providers who help us operate our business (e.g., payment processors, email services, delivery partners), and when required by law or to protect our rights.
            </p>

            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">4. Data Security</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              We implement reasonable security measures to protect your information. However, no method of transmission over the Internet or electronic storage is 100% secure.
            </p>

            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">5. Your Rights</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              You have the right to access, update, or delete your personal information. You can opt out of marketing emails at any time by clicking the unsubscribe link. Contact us at <a href="mailto:privacy@crumbember.com" className="underline hover:text-ember-600">privacy@crumbember.com</a> to exercise your rights.
            </p>

            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">6. Cookies</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              Our website uses cookies to enhance your experience, remember your cart, and analyze traffic. You can disable cookies in your browser settings, but some features may not work properly.
            </p>

            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">7. Changes to This Policy</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              We may update this policy from time to time. We will notify you of any changes by posting the new policy on this page with an updated effective date.
            </p>

            <h2 className="font-display font-bold text-2xl text-charcoal-950 mb-4 mt-8">8. Contact Us</h2>
            <p className="text-charcoal-600 dark:text-charcoal-300 mb-6 leading-relaxed">
              If you have questions about this Privacy Policy, please contact us at:
            </p>
            <address className="not-italic text-charcoal-600 dark:text-charcoal-300 leading-relaxed">
              Crumb &amp; Ember<br />
              12 Mill Lane, Old Town<br />
              Email: <a href="mailto:privacy@crumbember.com" className="underline hover:text-ember-600">privacy@crumbember.com</a>
            </address>
          </div>
        </div>
      </section>
    </>
  );
}