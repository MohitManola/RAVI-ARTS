"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  ChevronRight,
  X,
  ChevronLeft,
  Phone,
  MapPin,
} from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import OurWorkHero from "@/components/OurWorkHero";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  tag: string;
  location: string;
  specs: string;
  description: string;
  image: string;
  featured?: boolean;
  wide?: boolean;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "airtree-signage",
    title: "AirTree Electronics Backlit Fascia",
    category: "Signage & 3D Letters",
    tag: "3D Acrylic LED Board",
    location: "Greater Noida",
    specs: "ACP Cladding • Laser-Cut 3D Acrylic • Waterproof LEDs",
    description:
      "Full storefront elevation engineered with CNC-routed ACP panels and high-lumen 3D illuminated acrylic channel lettering built for 24/7 visibility.",
    image: "/images/work/airtree.jpeg",
    featured: true,
  },
  {
    id: "fitness-cafe-sign",
    title: "Fitness First Nutrition Cafe Frontage",
    category: "Signage & 3D Letters",
    tag: "Storefront Glow Signage",
    location: "Alpha Commercial Belt",
    specs: "Matte ACP Base • Edge-Lit Acrylic • Weatherproof Frame",
    description:
      "Crisp high-contrast storefront signage board with uniform internal LED illumination and precision vinyl brand accents.",
    image: "/images/work/fitness.jpeg",
    featured: true,
  },
  {
    id: "kitchen-branding",
    title: "Modular Kitchen Showroom Display",
    category: "Outdoor & Flex",
    tag: "Showroom Branding & Vinyl",
    location: "Kasna & Pari Chowk",
    specs: "Eco-Solvent Matte Vinyl • Sunboard Mounts • Fascia Board",
    description:
      "Complete interior and exterior display branding combining crisp large-format eco-solvent wall graphics and custom signage.",
    image: "/images/work/kitchen.jpeg",
    featured: true,
  },
  {
    id: "jym-fascia-wrap",
    title: "Fitness Club Full Panoramic Hoarding",
    category: "Outdoor & Flex",
    tag: "Wide-Format Fascia & Flex",
    location: "Greater Noida West",
    specs: "Heavy-Duty Star Flex • MS Box Truss • Custom LED Floods",
    description:
      "Extra-wide storefront banner and rigid steel framing built to withstand harsh NCR weather without color fade or sag.",
    image: "/images/work/jym.jpeg",
    featured: true,
    wide: true,
  },
  {
    id: "kakkar-chaap-board",
    title: "Restaurant Menu & Glow Sign Installation",
    category: "Signage & 3D Letters",
    tag: "Backlit Menu & Sign Board",
    location: "Gamma Sector, Greater Noida",
    specs: "Translit Backlit Flex • Heavy Aluminium Profile • LED Modules",
    description:
      "High-brightness backlit display and counter menu branding designed to attract evening footfall cleanly.",
    image: "/images/work/kakkar-chaap.png",
  },
  {
    id: "corporate-brochures",
    title: "Industrial Product Catalogues & Brochures",
    category: "Commercial Print",
    tag: "Multi-Color Offset Print",
    location: "Kasna Industrial Area",
    specs: "300 GSM Art Card Cover • 170 GSM Inside • Matte Lamination",
    description:
      "Sharp 4-color offset product catalogues printed and center-pinned in-house for Greater Noida manufacturing plants.",
    image: "/images/portfolio-brochure.webp",
  },
  {
    id: "premium-visiting-cards",
    title: "Spot UV & Velvet Laminated Business Cards",
    category: "Commercial Print",
    tag: "Executive Stationery",
    location: "Delhi NCR Corporates",
    specs: "350–400 GSM Stock • Velvet Soft-Touch • Raised Spot UV",
    description:
      "Executive visiting cards, matching letterheads, and carbonless bill books finished with crisp die-cut edges.",
    image: "/images/portfolio-cards.webp",
  },
  {
    id: "corporate-apparel-kits",
    title: "Custom Printed T-Shirts & Event Merchandise",
    category: "Commercial Print",
    tag: "Corporate Gifts & Apparel",
    location: "Educational & Factory Teams",
    specs: "DTF & Screen Printing • Ceramic Mugs • Custom Brand Kits",
    description:
      "Durable logo-printed polos, event T-shirts, mugs, and onboarding gift sets tailored for bulk staff orders.",
    image: "/images/portfolio-tshirt.webp",
  },
];

export default function PortfolioPage() {
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  const previewProject = previewIndex !== null ? PROJECTS[previewIndex] ?? null : null;

  const handleNext = useCallback(() => {
    if (previewIndex === null || PROJECTS.length === 0) return;
    setPreviewIndex((previewIndex + 1) % PROJECTS.length);
  }, [previewIndex]);

  const handlePrev = useCallback(() => {
    if (previewIndex === null || PROJECTS.length === 0) return;
    setPreviewIndex((previewIndex - 1 + PROJECTS.length) % PROJECTS.length);
  }, [previewIndex]);

  useEffect(() => {
    if (previewIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewIndex, handleNext, handlePrev]);

  return (
    <div className="flex flex-col w-full bg-[#f8fafc]">
      {/* Top Hero Section: Our Work with Cinematic Dual-Image Cross-Dissolve */}
      <OurWorkHero
        onInspectCaseStudy={(slide) => {
          const idx = PROJECTS.findIndex(
            (p) => p.image === slide.mockupImage || p.id === slide.id
          );
          if (idx !== -1) {
            setPreviewIndex(idx);
          }
        }}
      />

      {/* Bottom Consultation CTA */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#071328] text-white p-8 sm:p-12 shadow-2xl border border-sky-900/50 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-400">
                <MapPin className="h-3.5 w-3.5" />
                Kasna, Greater Noida/Delhi NCR, Uttar Pradesh - 201310
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Want Similar Branding for Your Shop or{" "}
                <span className="bg-gradient-to-r from-sky-400 via-rose-500 to-amber-400 bg-clip-text text-transparent">
                  Factory?
                </span>
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Share your board dimensions or print quantity with Ravi Arts Enterprises for a direct factory estimate and layout mockup.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="https://wa.me/919350036399?text=Hello%20Ravi%20Arts%20Enterprises,%20I%20saw%20your%20portfolio%20and%20need%20a%20quote."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white px-5 py-3 text-xs sm:text-sm font-bold shadow-lg transition-all"
              >
                <WhatsAppIcon className="h-4 w-4 fill-white" />
                <span>WhatsApp Inquiry</span>
              </a>

              <a
                href="tel:+919350036399"
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-slate-100 text-slate-900 px-5 py-3 text-xs sm:text-sm font-bold shadow-md transition-all"
              >
                <Phone className="h-4 w-4 text-sky-600" />
                <span>+91 93500 36399</span>
              </a>

              <a
                href="tel:+919971145089"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 hover:bg-slate-800 text-white px-5 py-3 text-xs sm:text-sm font-bold transition-all"
              >
                <Phone className="h-4 w-4 text-sky-400" />
                <span>+91 99711 45089</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Lightbox Modal */}
      {previewProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-sm p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={previewProject.title}
          onClick={() => setPreviewIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl bg-white shadow-2xl overflow-hidden border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewIndex(null)}
              aria-label="Close project preview"
              className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/80 text-white hover:bg-red-600 transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/9] w-full bg-slate-950">
              <Image
                src={previewProject.image}
                alt={previewProject.title}
                fill
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-contain"
              />

              {PROJECTS.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/75 text-white hover:bg-sky-600 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/75 text-white hover:bg-sky-600 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-sky-700">
                  <span>{previewProject.tag}</span>
                  <span>&bull;</span>
                  <span className="text-slate-500">{previewProject.location}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  {previewProject.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-2xl">
                  {previewProject.description}
                </p>
                <p className="text-[11px] font-semibold text-slate-500 pt-1">
                  Specs: {previewProject.specs}
                </p>
              </div>

              <a
                href={`https://wa.me/919350036399?text=${encodeURIComponent(
                  `Hello Ravi Arts Enterprises, I would like a quote similar to "${previewProject.title}".`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 hover:bg-sky-600 text-white px-5 py-2.5 text-xs font-bold shrink-0 transition-colors"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 fill-white" />
                <span>Request Quote</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
