import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { products, WHATSAPP_NUMBER } from "@/data/products";
import { FiChevronRight, FiShield, FiClock, FiStar } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const CATEGORY_MAP = {
  "disposable-vapes": {
    name: "Disposable Vapes",
    title: "Disposable Vapes in Mumbai – 5,000 to 80,000 Puffs",
    description:
      "Buy 100% authentic disposable vapes in Mumbai with 30-45 min free express delivery. Shop ELFBAR, IGET, Geek Bar, Lost Mary & Yuoto with scratch QR verification.",
    filter: (p) => p.category === "disposable",
    intro:
      "Explore Mumbai's largest collection of factory-sealed disposable vapes from 5,000 up to 80,000 puffs. Delivered discreetly in 30–45 minutes across Bandra, Andheri, Juhu, Colaba, Powai, Thane & Navi Mumbai.",
  },
  "pod-kits": {
    name: "Pod Systems & Vape Kits",
    title: "Pod Systems, IQOS & Refillable Vape Kits in Mumbai",
    description:
      "Shop authentic refillable pod kits, SMOK Nord, Vaporesso XROS, Uwell Caliburn, Voopoo Drag & IQOS ILUMA kits in Mumbai with 30-45 min free express delivery.",
    filter: (p) => p.category === "pods",
    intro:
      "Premium refillable pod systems, vape pen kits, and heated tobacco devices (IQOS ILUMA) with verifiable anti-counterfeit codes and rapid doorstep delivery across Mumbai.",
  },
  "nic-salts": {
    name: "Nic Salts & E-Liquids",
    title: "Imported Nic Salts & E-Liquids in Mumbai",
    description:
      "Order original imported nicotine salt e-liquids (Elfliq, Nasty Juice) & replacement pods in Mumbai with 30-45 min free express delivery and Instant UPI.",
    filter: (p) =>
      p.category === "eliquids" ||
      p.category === "eliquid" ||
      p.category === "nic-salts",
    intro:
      "100% genuine 30ml imported nicotine salt e-liquids and replacement pod cartridges, delivered fast to your doorstep anywhere in Mumbai & MMR.",
  },
};

export function generateStaticParams() {
  return Object.keys(CATEGORY_MAP).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cat = CATEGORY_MAP[slug];

  if (!cat) {
    return {
      title: "Category Not Found",
      description: "Browse all authentic vape products in Mumbai.",
    };
  }

  const pageUrl = `https://vapeshopsinmumbai.com/category/${slug}`;

  return {
    title: cat.title,
    description: cat.description,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: `${cat.title} | Vape Shop Mumbai`,
      description: cat.description,
      url: pageUrl,
      siteName: "Vape Shop Mumbai",
      locale: "en_IN",
      type: "website",
    },
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const cat = CATEGORY_MAP[slug];

  if (!cat) {
    notFound();
  }

  const items = products.filter(cat.filter);
  const pageUrl = `https://vapeshopsinmumbai.com/category/${slug}`;

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${cat.name} – Vape Shop Mumbai`,
    url: pageUrl,
    description: cat.description,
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
      { "@type": "ListItem", position: 3, name: cat.name, item: pageUrl },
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
            <li className="text-gray-900 font-semibold">{cat.name}</li>
          </ol>
        </div>
      </nav>

      <div className="site-container pt-7 sm:pt-10">
        <div className="rounded-3xl bg-slate-50 border border-slate-200/80 p-6 sm:p-8 mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#000b42] text-white text-xs font-semibold">
              <FiShield className="w-3.5 h-3.5 text-emerald-400" />
              <span>100% Genuine Stock</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-medium">
              <FiClock className="w-3.5 h-3.5 text-[#000b42]" />
              <span>30–45 Min Mumbai Delivery</span>
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mb-3">
            {cat.name} in Mumbai
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
            {cat.intro}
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
