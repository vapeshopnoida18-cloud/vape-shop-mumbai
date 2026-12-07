import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { products, WHATSAPP_NUMBER } from "@/data/products";
import { FiChevronRight, FiShield, FiClock, FiStar } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

function toBrandSlug(brand) {
  return brand.toLowerCase().trim().replace(/\s+/g, "-");
}

function getAllBrandEntries() {
  const map = new Map();
  for (const p of products) {
    const slug = toBrandSlug(p.brand);
    if (!map.has(slug)) {
      map.set(slug, p.brand);
    }
  }
  return Array.from(map.entries()).map(([slug, brand]) => ({ slug, brand }));
}

export function generateStaticParams() {
  return getAllBrandEntries().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = getAllBrandEntries().find((b) => b.slug === slug);

  if (!entry) {
    return {
      title: "Brand Not Found",
      description: "Browse all authentic vape brands in Mumbai.",
    };
  }

  const pageUrl = `https://vapeshopsinmumbai.com/brand/${slug}`;
  const title = `Buy Original ${entry.brand} Vapes in Mumbai`;
  const description = `Shop 100% authentic ${entry.brand} vapes & devices in Mumbai with 30-45 min free express delivery, scratch QR verification & Instant UPI payment.`;

  return {
    title,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: `${title} | Vape Shop Mumbai`,
      description,
      url: pageUrl,
      siteName: "Vape Shop Mumbai",
      locale: "en_IN",
      type: "website",
    },
  };
}

export default async function BrandPage({ params }) {
  const { slug } = await params;
  const entry = getAllBrandEntries().find((b) => b.slug === slug);

  if (!entry) {
    notFound();
  }

  const items = products.filter((p) => toBrandSlug(p.brand) === slug);
  const pageUrl = `https://vapeshopsinmumbai.com/brand/${slug}`;

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${entry.brand} Vapes – Vape Shop Mumbai`,
    url: pageUrl,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `https://vapeshopsinmumbai.com/products/${product.slug}`,
        name: product.name,
        image: `https://vapeshopsinmumbai.com${product.image}`,
      })),
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://vapeshopsinmumbai.com" },
      { "@type": "ListItem", position: 2, name: "Products", item: "https://vapeshopsinmumbai.com/products" },
      { "@type": "ListItem", position: 3, name: entry.brand, item: pageUrl },
    ],
  };

  return (
    <div className="bg-white min-h-screen pb-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <nav aria-label="Breadcrumb" className="border-b border-gray-100 bg-gray-50/60">
        <div className="site-container py-3">
          <ol className="flex items-center flex-wrap gap-1.5 text-xs sm:text-sm text-gray-500">
            <li>
              <Link href="/" className="hover:text-[#000b42] transition-colors">
                Home
              </Link>
            </li>
            <FiChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <li>
              <Link href="/products" className="hover:text-[#000b42] transition-colors">
                Products
              </Link>
            </li>
            <FiChevronRight className="w-3.5 h-3.5 text-gray-400" />
            <li className="text-gray-900 font-semibold">{entry.brand}</li>
          </ol>
        </div>
      </nav>

      <div className="site-container pt-7 sm:pt-10">
        <div className="rounded-3xl bg-slate-50 border border-slate-200/80 p-6 sm:p-8 mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#000b42] text-white text-xs font-semibold">
              <FiShield className="w-3.5 h-3.5 text-emerald-400" />
              <span>Official QR Verified</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-medium">
              <FiClock className="w-3.5 h-3.5 text-[#000b42]" />
              <span>30–45 Min Mumbai Delivery</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mb-3">
            {entry.brand} Vapes in Mumbai
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            Shop 100% genuine, factory-sealed {entry.brand} devices at Vape Shop Mumbai with free 30–45 minute doorstep delivery across Bandra, Andheri, Juhu, Colaba, Powai, Thane &amp; Navi Mumbai.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
          {items.map((product) => {
            const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              `Hi Vape Shop Mumbai, I want to order ${product.name} (₹${product.price.toLocaleString("en-IN")}).`
            )}`;
            return (
              <article
                key={product.id}
                className="bg-white rounded-2xl border border-slate-200/80 hover:border-[#000b42]/30 shadow-2xs hover:shadow-md transition-all flex flex-col overflow-hidden"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="relative w-full aspect-[4/3] bg-slate-50 p-2 block"
                >
                  <Image
                    src={product.image}
                    alt={product.alt || `${product.name} - Vape Shop Mumbai`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-contain p-2"
                  />
                </Link>
                <div className="p-3.5 flex flex-col flex-1 justify-between gap-2">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
                      <span className="font-bold text-[#000b42] uppercase">{product.brand}</span>
                      <span className="inline-flex items-center gap-0.5 text-amber-500 font-semibold">
                        <FiStar className="w-3 h-3 fill-current" />
                        {product.rating}
                      </span>
                    </div>
                    <Link href={`/products/${product.slug}`}>
                      <h2 className="text-xs sm:text-sm font-bold text-slate-900 line-clamp-2 hover:text-[#000b42]">
                        {product.name}
                      </h2>
                    </Link>
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2 mb-2.5">
                      <span className="text-sm sm:text-base font-black text-slate-900">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                      {product.mrp && (
                        <span className="text-xs text-slate-400 line-through">
                          ₹{product.mrp.toLocaleString("en-IN")}
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <Link
                        href={`/products/${product.slug}`}
                        className="text-center py-2 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold transition-colors"
                      >
                        View
                      </Link>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                      >
                        <FaWhatsapp className="w-3.5 h-3.5" />
                        <span>Order</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
