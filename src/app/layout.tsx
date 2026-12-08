import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartPopover } from "@/components/cart/CartPopover";
import { ToastContainer } from "@/components/ui/Toast";
import { bakeryInfo } from "@/lib/data";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  themeColor: "#241A14",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://Kaks753.github.io/crumb_ember"),
  title: {
    default: "Crumb & Ember — Wood-Fired Artisan Bakery",
    template: "%s | Crumb & Ember",
  },
  description: "Slow-fermented sourdough, laminated pastry and celebration cakes, baked daily in a wood-fired oven. Pre-orders close at 8 PM for next-day pickup.",
  keywords: ["bakery", "sourdough", "artisan bread", "croissants", "celebration cakes", "wood-fired oven", "pastry"],
  authors: [{ name: "Crumb & Ember" }],
  creator: "Crumb & Ember",
  publisher: "Crumb & Ember",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://Kaks753.github.io/crumb_ember",
    siteName: "Crumb & Ember",
    title: "Crumb & Ember — Wood-Fired Artisan Bakery",
    description: "Bread worth waking up for. Slow-fermented loaves and pastry, baked over embers before sunrise.",
    images: [
      {
        url: "https://Kaks753.github.io/crumb_ember/assets/img/hero-bread.webp",
        width: 1200,
        height: 630,
        alt: "Crumb & Ember artisan bread",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Crumb & Ember — Wood-Fired Artisan Bakery",
    description: "Bread worth waking up for. Slow-fermented loaves and pastry, baked over embers before sunrise.",
    images: ["https://Kaks753.github.io/crumb_ember/assets/img/hero-bread.webp"],
  },
  icons: {
    icon: "https://Kaks753.github.io/crumb_ember/assets/img/favicon.svg",
    shortcut: "https://Kaks753.github.io/crumb_ember/assets/img/favicon.svg",
    apple: "https://Kaks753.github.io/crumb_ember/assets/img/logo.svg",
  },
  manifest: "https://Kaks753.github.io/crumb_ember/site.webmanifest",
  verification: {
    google: "google-site-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: bakeryInfo.name,
    description: bakeryInfo.description,
    url: "https://Kaks753.github.io/crumb_ember",
    image: "https://Kaks753.github.io/crumb_ember/assets/img/hero-bread.webp",
    telephone: bakeryInfo.phone,
    email: bakeryInfo.email,
    priceRange: "$$",
    currenciesAccepted: "USD",
    address: {
      "@type": "PostalAddress",
      streetAddress: bakeryInfo.address.street,
      addressLocality: bakeryInfo.address.city,
      addressCountry: bakeryInfo.address.country,
    },
    openingHoursSpecification: bakeryInfo.hours
      .filter((h) => !h.closed)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.day,
        opens: h.open,
        closes: h.close,
      })),
    servesCuisine: "Bakery",
    paymentAccepted: "Cash, Credit Card, Mobile Payment",
  };

  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <CartPopover />
        <ToastContainer />
      </body>
    </html>
  );
}