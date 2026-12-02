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
import RotatingHeading from "@/components/RotatingHeading";
import { PAGE_HEADINGS, type PageHeadingKey } from "@/data/headingRotations";

export const dynamic = "force-dynamic";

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
          image: "https://raviartsenterprises.com/images/newLOGO.jpeg",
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
        <section className="bg-[#07172d] py-7 sm:py-12 lg:py-16 text-white border-b border-slate-800">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">

              {/* Left Column: Title, and Desktop Description / Meta / Actions */}
              <div className="lg:col-span-7 space-y-4">
                <div className="space-y-1.5">
                  <RotatingHeading
                    pageKey={service.slug}
                    headings={
                      PAGE_HEADINGS[service.slug as PageHeadingKey] ?? [
                        service.primaryKeyword,
                      ]
                    }
                    className="text-sm sm:text-base md:text-lg font-bold tracking-wide text-sky-400"
                  />
                  <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                    {service.title}
                  </h2>
                </div>

                {/* Hidden in Mobile View per clean layout preference, visible on Desktop */}
                <div className="hidden md:block space-y-4">
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                    {service.heroDescription}
                  </p>

                  {/* Practical Meta Strip */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-300 pt-1">
                    <span>Turnaround: <strong className="text-white">{service.turnaround}</strong></span>
                    <span className="text-slate-600">•</span>
                    <span>Workshop: <strong className="text-white">Kasna, Greater Noida</strong></span>
                  </div>

                  {/* Direct Action Buttons */}
                  <div className="pt-2">
                    <ServiceDetailActions serviceTitle={service.title} />
                  </div>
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
          <section className="py-8 sm:py-14 lg:py-16 bg-white border-b border-slate-200">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-5 sm:mb-8">
                <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Products &amp; Capabilities Included
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 sm:mt-2">
                  Fabricated in-house at our Kasna workshop. Tap any item to inquire directly on WhatsApp.
                </p>
              </div>

              <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs sm:overflow-visible sm:bg-transparent sm:border-0 sm:divide-y-0 sm:rounded-none sm:shadow-none sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-3.5">
                {service.offerings.map((item, idx) => (
                  <a
                    key={idx}
                    href={`https://wa.me/919350036399?text=Hello%20Ravi%20Arts%20Enterprises,%20I%20would%20like%20to%20inquire%20about%20${encodeURIComponent(item)}%20under%20${encodeURIComponent(service.title)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Inquire about ${item} on WhatsApp`}
                    aria-label={`Inquire about ${item} on WhatsApp`}
                    className="group flex items-center justify-between gap-3 px-4 py-3 sm:p-4 bg-white sm:rounded-xl sm:border sm:border-slate-200 hover:bg-slate-50/80 sm:hover:bg-white sm:hover:border-slate-300 sm:hover:shadow-xs transition-all"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-600 shrink-0 sm:hidden" />
                      <span className="text-[13px] sm:text-base font-bold text-slate-900 group-hover:text-sky-700 transition-colors truncate sm:whitespace-normal">
                        {item}
                      </span>
                    </div>
                    <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full sm:rounded-lg border border-emerald-200/80 bg-emerald-50 p-1.5 sm:px-3 sm:py-1.5 text-xs font-semibold text-emerald-800 group-hover:bg-emerald-100 transition-colors">
                      <WhatsAppIcon className="h-3.5 w-3.5 fill-[#25D366]" />
                      <span className="hidden sm:inline">Inquire</span>
                    </span>
                  </a>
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
