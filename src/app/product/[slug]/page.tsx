import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts, products } from "@/lib/data";
import { ProductDetail } from "@/components/product/ProductDetail";
import type { Product } from "@/types";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: [product.image],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.shortDescription,
      images: [product.image],
    },
  };
}

export async function generateStaticParams() {
  return products
    .filter((p) => p.available)
    .map((product) => ({
      slug: product.slug,
    }));
}

function ProductSchema({ product }: { product: Product }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.image,
    brand: {
      "@type": "Brand",
      name: "Crumb & Ember",
    },
    offers: {
      "@type": "Offer",
      url: `https://crumb-ember.com/product/${product.slug}`,
      priceCurrency: "USD",
      price: product.price,
      availability: product.available ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "Crumb & Ember",
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product);

  return (
    <>
      <ProductSchema product={product} />
      <section className="page-hero relative bg-charcoal-950 text-cream-50">
        <div className="container">
          <nav className="flex items-center gap-2 text-sm text-charcoal-300 mb-4" aria-label="Breadcrumb">
            <a href="/" className="hover:text-cream-400 transition-colors">Home</a>
            <span aria-hidden="true">/</span>
            <a href="/menu" className="hover:text-cream-400 transition-colors">Menu</a>
            <span aria-hidden="true">/</span>
            <span className="text-cream-50" aria-current="page">{product.name}</span>
          </nav>
          <p className="eyebrow eyebrow-light mb-3 capitalize">{product.category}</p>
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
            {product.name}
          </h1>
        </div>
      </section>

      <section className="section" aria-labelledby="product-details">
        <div className="container">
          <ProductDetail product={product} />
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="section section-alt" aria-labelledby="related-heading">
          <div className="container">
            <div className="section-head mb-8">
              <p className="eyebrow">You might also like</p>
              <h2 id="related-heading" className="font-display font-bold text-3xl md:text-4xl text-charcoal-950">
                More from the oven
              </h2>
            </div>
            <div className="card-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <ProductDetail key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}