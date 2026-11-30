"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export interface OtherServiceItem {
  slug: string;
  title: string;
  heroDescription: string;
  image: string;
}

interface OtherServicesSliderProps {
  services: OtherServiceItem[];
}

export default function OtherServicesSlider({ services }: OtherServicesSliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "prev" | "next") => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    const firstCard = container.firstElementChild as HTMLElement | null;
    const cardStep = firstCard ? firstCard.offsetWidth + 16 : 300;

    if (direction === "next") {
      // If at or near the end, wrap to start
      if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 10) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        container.scrollBy({ left: cardStep, behavior: "smooth" });
      }
    } else {
      // If at or near the start, wrap to end
      if (container.scrollLeft <= 10) {
        container.scrollTo({ left: container.scrollWidth, behavior: "smooth" });
      } else {
        container.scrollBy({ left: -cardStep, behavior: "smooth" });
      }
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header with Title on Left, View All & Navigation Arrows on Right */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
              Explore Other Printing &amp; Signage Services
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Complete print solutions manufactured under one roof in Kasna.
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 w-full sm:w-auto">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-700 transition-colors mr-1"
            >
              <span>View All Services</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            {/* Previous & Next Navigation Buttons */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scroll("prev")}
                aria-label="Previous services"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-xs hover:border-sky-500 hover:bg-sky-50 hover:text-sky-600 active:scale-95 transition-all cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll("next")}
                aria-label="Next services"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 shadow-xs hover:border-sky-500 hover:bg-sky-50 hover:text-sky-600 active:scale-95 transition-all cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 4 Services in a Row Slider Track */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth pb-3 pt-1 touch-pan-x [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {services.map((other) => (
            <Link
              key={other.slug}
              href={`/services/${other.slug}`}
              className="w-[260px] xs:w-[280px] sm:w-[calc((100%-16px)/2)] md:w-[calc((100%-32px)/3)] lg:w-[calc((100%-48px)/4)] shrink-0 flex flex-col justify-between rounded-2xl bg-white border border-slate-200 p-3.5 hover:border-slate-300 hover:shadow-md transition-all group"
            >
              <div className="space-y-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src={other.image}
                    alt={other.title}
                    fill
                    className="object-cover group-hover:scale-103 transition-transform duration-300"
                    sizes="(max-width: 640px) 280px, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-sky-600 transition-colors line-clamp-1">
                    {other.title}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                    {other.heroDescription}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 mt-3 flex items-center justify-between text-xs font-semibold text-sky-600">
                <span>Explore Service</span>
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-50 border border-slate-200 text-slate-600 group-hover:bg-sky-600 group-hover:border-sky-600 group-hover:text-white transition-colors">
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
