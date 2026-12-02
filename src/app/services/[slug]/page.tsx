import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
} from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { servicesData, getServiceBySlug } from "@/data/servicesData";
import ServiceDetailActions from "@/components/ServiceDetailActions";
import OtherServicesSlider from "@/components/OtherServicesSlider";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | Ravi Arts Enterprises",
    };
  }

  return {
    title: {
      absolute: service.metaTitle,
    },
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: {
      canonical: `https://raviartsenterprises.com/services/${service.slug}`,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `https://raviartsenterprises.com/services/${service.slug}`,
      siteName: "Ravi Arts Enterprises",
      images: [
        {
          url: service.image,
          width: 1200,
          height: 630,
          alt: `${service.primaryKeyword} - ${service.title}`,
        },
      ],
      locale: "en_IN",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [service.image],
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = servicesData.filter((s) => s.slug !== service.slug);

  // Structured Data Schema for LocalBusiness + Service + FAQ for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://raviartsenterprises.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: "https://raviartsenterprises.com/services",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: `https://raviartsenterprises.com/services/${service.slug}`,
          },
        ],
      },
      {
        "@type": "Service",
        serviceType: service.title,
        provider: {
          "@type": "LocalBusiness",
          name: "Ravi Arts Enterprises",
          image: "https://raviartsenterprises.com/images/logo_1.png",
          telephone: ["+91-9350036399", "+91-9971145089"],
          address: {
            "@type": "PostalAddress",
            streetAddress: "Kasna",
            addressLocality: "Greater Noida/Delhi NCR",
            addressRegion: "Uttar Pradesh",
            postalCode: "201310",
            addressCountry: "IN",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: "28.435",
            longitude: "77.533",
          },
        },
        areaServed: [
          "Kasna",
          "Greater Noida",
          "Noida",
          "Delhi",
          "Delhi NCR",
          "Uttar Pradesh",
          "Yamuna Expressway",
          "Pari Chowk",
        ],
        description: service.metaDescription,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${service.title} Solutions`,
          itemListElement: (service.offerings || []).map((item, idx) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: item,
            },
            position: idx + 1,
          })),
        },
      },
    ],
  };

  return (
    <>
      {/* Inject Structured Data Schema for Search Engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="flex flex-col w-full bg-white text-slate-800">
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="bg-[#050f1e] border-b border-slate-800 text-slate-400 py-2.5 px-4 sm:px-6 lg:px-8 text-xs"
        >
          <div className="mx-auto max-w-7xl flex items-center gap-2 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-slate-600" />
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <ChevronRight className="h-3 w-3 text-slate-600" />
            <span className="text-sky-400 font-semibold truncate max-w-[200px] sm:max-w-none">
              {service.title}
            </span>
          </div>
        </nav>

        {/* =========================================================================
            HERO SECTION: Clean, High-Contrast & Authentic
           ========================================================================= */}
        <section className="bg-[#07172d] py-10 sm:py-14 lg:py-16 text-white border-b border-slate-800">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Title, Description, Meta & Direct Actions */}
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-1.5">
                  <h1 className="text-base sm:text-lg font-bold tracking-wide text-sky-400">
                    {service.primaryKeyword}
                  </h1>
                  <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                    {service.title}
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                  {service.heroDescription}
                </p>

                {/* Practical Meta Strip */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-300 pt-1">
                  <span>Turnaround: <strong className="text-white">{service.turnaround}</strong></span>
                  <span className="text-slate-600">•</span>
                  <span>Workshop: <strong className="text-white">Kasna, Greater Noida</strong></span>
                  <span className="text-slate-600">•</span>
                  <span>Fitting: <strong className="text-white">Delhi NCR</strong></span>
                </div>

                {/* Direct Action Buttons */}
                <div className="pt-2">
                  <ServiceDetailActions serviceTitle={service.title} />
                </div>
              </div>

              {/* Right Column: Clean Showcase Photo */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 shadow-lg">
                  <Image
                    src={service.image}
                    alt={`${service.primaryKeyword} - ${service.title} by Ravi Arts Enterprises`}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =========================================================================
            PRODUCTS & CAPABILITIES CATALOG
           ========================================================================= */}
        {service.offerings && service.offerings.length > 0 && (
          <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-8">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Products &amp; Capabilities Included
                </h2>
                <p className="text-sm text-slate-600 mt-2">
                  Fabricated in-house at our Kasna workshop. Inquire directly for custom dimensions, materials, and bulk rates.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {service.offerings.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 hover:border-slate-300 hover:shadow-xs transition-all"
                  >
                    <span className="text-sm sm:text-base font-bold text-slate-900">
                      {item}
                    </span>
                    <a
                      href={`https://wa.me/919350036399?text=Hello%20Ravi%20Arts%20Enterprises,%20I%20would%20like%20to%20inquire%20about%20${encodeURIComponent(item)}%20under%20${encodeURIComponent(service.title)}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Inquire about ${item} on WhatsApp`}
                      aria-label={`Inquire about ${item} on WhatsApp`}
                      className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 fill-[#25D366]" />
                      <span>Inquire</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* =========================================================================
            EXPLORE OTHER SERVICES (Slider: 4 in row with Prev/Next buttons)
           ========================================================================= */}
        <OtherServicesSlider services={otherServices} />
      </div>
    </>
  );
}
