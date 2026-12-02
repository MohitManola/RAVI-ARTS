"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PAGE_HEADINGS } from "@/data/headingRotations";

export interface WorkSlide {
  id: string;
  title: string;
  category: string;
  accentColor: string;
  mockupImage: string;
  location?: string;
  specs?: string;
}

// REAL COMPLETED WORK PHOTOS (Kasna, Greater Noida & Delhi NCR)
export const SAMPLE_WORK_SLIDES: WorkSlide[] = [
  {
    id: "airtree-signage",
    title: "AirTree Electronics Backlit Fascia",
    category: "3D Acrylic LED Board",
    accentColor: "#0284c7", // Sky Blue
    mockupImage: "/images/work/airtree.jpeg",
    location: "Greater Noida",
    specs: "ACP Cladding • Laser-Cut 3D Acrylic • Waterproof LEDs",
  },
  {
    id: "fitness-cafe-sign",
    title: "Fitness First Nutrition Cafe Frontage",
    category: "Storefront Glow Signage",
    accentColor: "#f59e0b", // Amber Gold
    mockupImage: "/images/work/fitness.jpeg",
    location: "Alpha Commercial Belt",
    specs: "Matte ACP Base • Edge-Lit Acrylic • Weatherproof Frame",
  },
  {
    id: "kitchen-branding",
    title: "Modular Kitchen Showroom Display",
    category: "Showroom Branding & Vinyl",
    accentColor: "#10b981", // Emerald Green
    mockupImage: "/images/work/kitchen.jpeg",
    location: "Kasna & Pari Chowk",
    specs: "Eco-Solvent Matte Vinyl • Sunboard Mounts • Fascia Board",
  },
  {
    id: "jym-fascia-wrap",
    title: "Fitness Club Full Panoramic Hoarding",
    category: "Wide-Format Fascia & Flex",
    accentColor: "#e11d48", // Rose Red
    mockupImage: "/images/work/jym.jpeg",
    location: "Greater Noida West",
    specs: "Heavy-Duty Star Flex • MS Box Truss • Custom LED Floods",
  },
  {
    id: "kakkar-chaap-board",
    title: "Restaurant Menu & Glow Sign Installation",
    category: "Backlit Menu & Sign Board",
    accentColor: "#8b5cf6", // Royal Violet
    mockupImage: "/images/work/kakkar-chaap.png",
    location: "Gamma Sector, Greater Noida",
    specs: "Translit Backlit Flex • Heavy Aluminium Profile • LED Modules",
  },
  {
    id: "corporate-brochures",
    title: "Industrial Product Catalogues & Brochures",
    category: "Multi-Color Offset Print",
    accentColor: "#06b6d4", // Cyan
    mockupImage: "/images/portfolio-brochure.webp",
    location: "Kasna Industrial Area",
    specs: "300 GSM Art Card Cover • 170 GSM Inside • Matte Lamination",
  },
];

interface OurWorkHeroProps {
  slides?: WorkSlide[];
  onInspectCaseStudy?: (slide: WorkSlide) => void;
  heroHeading?: string;
}

export default function OurWorkHero({
  slides = SAMPLE_WORK_SLIDES,
  onInspectCaseStudy,
  heroHeading = PAGE_HEADINGS.portfolio[0],
}: OurWorkHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Touch gesture tracking for mobile swipe
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const total = slides.length;
  const activeSlide = slides[activeIndex];
  const prevSlide = slides[(activeIndex - 1 + total) % total];
  const nextSlide = slides[(activeIndex + 1) % total];

  // Manual navigation handlers
  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Continuous Auto-Advance: 2-second slide cadence matching the 0.65s transition
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 2000);

    return () => clearInterval(timer);
  }, [slides.length]);

  // Touch handlers for mobile swipe (threshold 45px)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") goPrev();
    if (e.key === "ArrowRight") goNext();
  };

  return (
    <section
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden bg-white py-4 sm:py-8 md:py-10 select-none border-b border-slate-100 focus:outline-none"
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        {/* Top Center Heading: Our Work */}
        <div className="flex flex-col items-center text-center mb-4 sm:mb-8">
          <div className="inline-flex items-center gap-2 mb-1.5 sm:mb-2">
            <h1 className="text-sm sm:text-base font-bold tracking-wide text-sky-600">
              {heroHeading}
            </h1>
            <span className="cmyk-gradient-bar" />
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our{" "}
            <span className="bg-gradient-to-r from-sky-600 via-rose-600 to-amber-500 bg-clip-text text-transparent">
              Work
            </span>
          </h2>
        </div>

        {/* =========================================================================
            CINEMATIC DUAL-IMAGE CROSS-DISSOLVE SHOWCASE (ZERO OVERLAP)
           ========================================================================= */}
        <div className="relative w-full flex items-center justify-center">
          {/* Flex Row with Guaranteed Zero Overlap */}
          <div className="flex items-center justify-center gap-4 lg:gap-6 w-full max-w-6xl mx-auto">
            {/* Left Preview Card */}
            <div
              onClick={goPrev}
              title={`Previous: ${prevSlide.title}`}
              className="hidden lg:block w-[180px] xl:w-[230px] aspect-[16/10] shrink-0 rounded-2xl overflow-hidden border border-slate-200/80 shadow-md cursor-pointer bg-white opacity-60 hover:opacity-90 hover:scale-[1.02] transition-all duration-300"
            >
              <div className="relative w-full h-full overflow-hidden bg-white">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={`left-${prevSlide.id}`}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={prevSlide.mockupImage}
                      alt={`${prevSlide.title} - Explore Business Printing Portfolio`}
                      fill
                      sizes="230px"
                      className="w-full h-full object-cover object-top select-none pointer-events-none"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Center Main Featured Card */}
            <div
              onClick={() => onInspectCaseStudy?.(activeSlide)}
              title="Click to view full project details"
              style={{
                boxShadow: `0 20px 50px -15px ${activeSlide.accentColor}40, 0 10px 25px -10px rgba(0,0,0,0.08)`,
              }}
              className="relative z-10 w-full max-w-[94%] sm:max-w-[480px] md:max-w-[580px] lg:max-w-[640px] xl:max-w-[720px] aspect-[16/10] shrink-0 rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-2xl cursor-pointer transition-all duration-500"
            >
              <div className="relative w-full h-full overflow-hidden bg-white">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={`mockup-${activeSlide.id}`}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeSlide.mockupImage}
                      alt={`${activeSlide.title} - Explore Business Printing Portfolio`}
                      fill
                      priority
                      sizes="(max-width: 768px) 94vw, (max-width: 1280px) 640px, 720px"
                      className="w-full h-full object-cover object-top select-none pointer-events-none"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right Preview Card */}
            <div
              onClick={goNext}
              title={`Next: ${nextSlide.title}`}
              className="hidden lg:block w-[180px] xl:w-[230px] aspect-[16/10] shrink-0 rounded-2xl overflow-hidden border border-slate-200/80 shadow-md cursor-pointer bg-white opacity-60 hover:opacity-90 hover:scale-[1.02] transition-all duration-300"
            >
              <div className="relative w-full h-full overflow-hidden bg-white">
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={`right-${nextSlide.id}`}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={nextSlide.mockupImage}
                      alt={`${nextSlide.title} - Explore Business Printing Portfolio`}
                      fill
                      sizes="230px"
                      className="w-full h-full object-cover object-top select-none pointer-events-none"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous work photo"
            className="absolute left-1 sm:left-4 lg:left-6 z-20 flex h-8 w-8 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/90 sm:bg-white/95 hover:bg-slate-900 text-slate-700 hover:text-white border border-slate-200 shadow-md sm:shadow-xl transition-all hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-xs"
          >
            <ChevronLeft className="h-4 w-4 sm:h-6 sm:w-6" />
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Next work photo"
            className="absolute right-1 sm:right-4 lg:right-6 z-20 flex h-8 w-8 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/90 sm:bg-white/95 hover:bg-slate-900 text-slate-700 hover:text-white border border-slate-200 shadow-md sm:shadow-xl transition-all hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-xs"
          >
            <ChevronRight className="h-4 w-4 sm:h-6 sm:w-6" />
          </button>
        </div>

        {/* Active Project Info Pill (Mobile-Safe with Truncation) */}
        <div className="mt-3.5 sm:mt-5 flex flex-col items-center justify-center text-center px-3 max-w-full">
          <div className="inline-flex max-w-full items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-slate-50 border border-slate-200/90 text-[11px] sm:text-xs text-slate-700 shadow-2xs">
            <span
              className="h-2 w-2 rounded-full transition-colors duration-500 shrink-0"
              style={{ backgroundColor: activeSlide.accentColor }}
            />
            <span className="font-extrabold text-slate-900 truncate max-w-[220px] sm:max-w-none">
              {activeSlide.title}
            </span>
            <span className="text-slate-300 hidden sm:inline">•</span>
            <span className="text-slate-500 font-medium hidden sm:inline">
              {activeSlide.category}
            </span>
          </div>
        </div>

        {/* Dots Indicator with Active Slide Brand Accent Highlight (Touch-Friendly) */}
        <div className="mt-3 sm:mt-5 flex items-center justify-center gap-1 sm:gap-2">
          {slides.map((slide, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-label={`Go to project ${i + 1}`}
                className="py-1 px-0.5 cursor-pointer"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-500 ${isActive
                    ? "w-7 sm:w-8 shadow-xs"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                  style={{
                    backgroundColor: isActive ? slide.accentColor : undefined,
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
