import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { bakeryInfo } from "@/lib/data";
import { cn } from "@/lib/utils";

const InstagramIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const XIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

export function Footer() {
  const currentYear = new Date().getFullYear();

  const formatHours = (hours: typeof bakeryInfo.hours) => {
    return hours.map((h) => {
      if (h.closed) return <li key={h.day}><span>{h.day}</span><span>Closed</span></li>;
      return (
        <li key={h.day}>
          <span>{h.day}</span>
          <span>{h.open} – {h.close}</span>
        </li>
      );
    });
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <svg className="site-logo" viewBox="0 0 120 40" fill="none" aria-hidden="true">
              <text x="0" y="28" fontFamily="Fraunces, serif" fontSize="28" fontWeight="600" fill="#FDF8F5">Crumb &amp; Ember</text>
            </svg>
            <p>{bakeryInfo.tagline} Slow-fermented loaves, laminated pastry and celebration cakes — mixed by hand, baked over embers.</p>
          </div>

          <div>
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><Link href="/menu" className="hover:text-cream-400 transition-colors">Our Menu</Link></li>
              <li><Link href="/about" className="hover:text-cream-400 transition-colors">Our Story</Link></li>
              <li><Link href="/contact" className="hover:text-cream-400 transition-colors">Contact & Orders</Link></li>
              <li><Link href="/privacy" className="hover:text-cream-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-cream-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Visit Us</h3>
            <ul className="footer-links space-y-3">
              <li className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-cream-400" aria-hidden="true" />
                <address className="not-italic text-charcoal-300">
                  {bakeryInfo.address.street}<br />
                  {bakeryInfo.address.city}, {bakeryInfo.address.country}
                </address>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-cream-400" aria-hidden="true" />
                <a href={`tel:${bakeryInfo.phone.replace(/\s/g, "")}`} className="text-charcoal-300 hover:text-cream-400 transition-colors">
                  {bakeryInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-cream-400" aria-hidden="true" />
                <a href={`mailto:${bakeryInfo.email}`} className="text-charcoal-300 hover:text-cream-400 transition-colors">
                  {bakeryInfo.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Hours</h3>
            <ul className="footer-hours space-y-2">
              {formatHours(bakeryInfo.hours)}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Crumb &amp; Ember. All rights reserved.</p>
          <div className="footer-social" role="list" aria-label="Social media links">
            {bakeryInfo.social.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.platform.charAt(0).toUpperCase() + social.platform.slice(1)}
              >
                {social.platform === "instagram" && <InstagramIcon />}
                {social.platform === "facebook" && <FacebookIcon />}
                {social.platform === "twitter" && <XIcon />}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}