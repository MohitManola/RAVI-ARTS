"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, PenTool, Truck } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import QualityFeaturesSlider, {
  printingServicesLine,
  signageServicesLine,
} from "@/components/QualityFeaturesSlider";
import { PAGE_HEADINGS } from "@/data/headingRotations";

const trustFeatures = [
  {
    title: "Quality Printing",
    subtitle: "Sharp. Vibrant. Lasting.",
    icon: ShieldCheck,
  },
  {
    title: "Custom Design",
    subtitle: "Your Vision, Our Creativity.",
    icon: PenTool,
  },
  {
    title: "Reliable Delivery",
    subtitle: "On Time, Every Time.",
    icon: Truck,
  },
];

export default function HomeHeroBanner({
  heroHeading = PAGE_HEADINGS.home[0],
}: {
  heroHeading?: string;
}) {
  return (
    <section
      className="relative w-full bg-white select-none overflow-hidden"
      aria-label="Home Hero Banner"
    >
      <div className="relative w-full bg-white min-h-[100vw] md:min-h-0">
        {/* Desktop / Tablet Background Banner (md and up) */}
        <div className="hidden md:block relative w-full aspect-[16/7] md:aspect-[1920/600] min-h-[480px] md:min-h-[540px] overflow-hidden bg-white touch-pan-y select-none [-webkit-touch-callout:none]">
          <Image
            src="/images/HomeHeroBanner_1.png"
            alt="Digital Printing Services - Wide-format printing and signage studio at Ravi Arts Enterprises Greater Noida"
            fill
            priority
            draggable={false}
            className="object-cover object-right pointer-events-none select-none"
            sizes="100vw"
            quality={95}
          />
        </div>

        {/* Single Hero Content Block (top ~60% on mobile over background image top fade, left overlay on desktop) */}
        <div className="relative z-10 px-4 pt-11 pb-[60vw] min-[390px]:pb-[62vw] sm:pb-[54vw] md:p-0 md:pb-0 md:absolute md:left-[6%] md:top-1/2 md:-translate-y-1/2 md:w-full md:max-w-[55%] lg:max-w-[50%] xl:max-w-[46%] flex flex-col justify-center">
          {/* Kicker */}
          <div className="flex items-center gap-1.5 sm:gap-2 mb-3 md:mb-3 whitespace-nowrap">
            <span className="text-[clamp(0.5rem,2.45vw,0.65rem)] md:text-xs font-bold tracking-[0.02em] min-[414px]:tracking-wider md:tracking-widest text-sky-600 uppercase">
              ALL TYPES PRINTING, SIGNAGE &amp; GRAPHIC SOLUTIONS
            </span>
            <span className="inline-flex h-1 w-8 min-[390px]:w-11 md:w-12 rounded-full cmyk-gradient-line shrink-0" />
          </div>

          {/* Primary SEO Keyword H1 (normal heading size, scales cleanly to avoid multi-line bloat on mobile) */}
          <h1 className="text-[clamp(0.8125rem,3.6vw,1rem)] md:text-xl font-extrabold text-slate-900 md:text-slate-800 tracking-tight leading-snug mb-2.5 md:mb-1">
            {heroHeading}
          </h1>

          {/* Brand Headline */}
          <h2 className="text-[clamp(1.28rem,5.5vw,1.56rem)] md:text-[26px] lg:text-[32px] xl:text-[38px] font-black text-slate-900 tracking-tight leading-[1.26] md:leading-[1.15]">
            <span className="block">Where Quality Printing,</span>
            <span className="block">Signage and Graphics Meet</span>
            <span className="block bg-gradient-to-r from-sky-600 via-purple-600 to-rose-600 md:from-sky-600 md:via-rose-600 md:to-amber-500 bg-clip-text text-transparent">
              Brand Visibility
            </span>
          </h2>

          {/* Action Buttons: Explore Services, Contact, WhatsApp */}
          <div className="mt-5 md:mt-6 flex items-center gap-1.5 min-[390px]:gap-2 sm:gap-3.5 md:flex-wrap">
            <Link
              href="/services"
              className="inline-flex items-center gap-1 sm:gap-2 rounded-full bg-sky-600 px-3 py-1.5 min-[390px]:px-4 min-[390px]:py-2 sm:px-5 sm:py-2.5 text-[11px] min-[390px]:text-xs sm:text-sm font-bold text-white shadow-md shadow-sky-600/30 hover:bg-sky-500 hover:shadow-lg hover:scale-105 active:scale-95 transition-all whitespace-nowrap cursor-pointer"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 md:border-slate-300 bg-white/95 backdrop-blur-md px-3 py-1.5 min-[390px]:px-4 min-[390px]:py-2 sm:px-5 sm:py-2.5 text-[11px] min-[390px]:text-xs sm:text-sm font-semibold text-slate-800 shadow-sm hover:bg-white hover:border-slate-400 hover:scale-105 active:scale-95 transition-all whitespace-nowrap"
            >
              Contact
            </Link>

            <a
              href="https://wa.me/919350036399?text=Hello%20Ravi%20Arts%20Enterprises%2C%20I%20would%20like%20to%20inquire%20about%20your%20printing%20and%20signage%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-[390px]:gap-1.5 sm:gap-2 rounded-full border border-emerald-500/30 bg-emerald-50 px-2.5 py-1.5 min-[390px]:px-3.5 min-[390px]:py-2 sm:px-4 sm:py-2.5 text-[11px] min-[390px]:text-xs sm:text-sm font-bold text-emerald-700 shadow-sm hover:bg-[#25D366] hover:text-white hover:border-[#25D366] hover:shadow-md hover:scale-105 active:scale-95 transition-all whitespace-nowrap group"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#25D366] group-hover:text-white transition-colors" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Desktop Core Trust Features */}
          <div className="hidden md:flex mt-6 pt-5 border-t border-slate-200/80 flex-wrap items-center gap-x-6 lg:gap-x-7 gap-y-3">
            {trustFeatures.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <React.Fragment key={feat.title}>
                  {idx > 0 && (
                    <div className="h-6 w-px bg-slate-300/80" aria-hidden="true" />
                  )}
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-slate-900 shrink-0 stroke-[1.8]" />
                    <div className="space-y-0.5">
                      <h3 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                        {feat.title}
                      </h3>
                      <p className="text-[10px] sm:text-xs text-slate-500 font-medium">
                        {feat.subtitle}
                      </p>
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Mobile Background Image (1:1 unzoomed, bottom-aligned under text fade) + Integrated Bottom Trust Strip (below md) */}
        <div className="block md:hidden pointer-events-none select-none touch-pan-y [-webkit-touch-callout:none]">
          <div className="absolute inset-x-0 bottom-0 w-full aspect-square overflow-hidden bg-white">
            <Image
              src="/images/mobileBNR.jpeg"
              alt="Digital Printing Services - Wide-format CMYK printer, brochures, packaging boxes, and color swatches"
              fill
              priority
              draggable={false}
              className="object-contain object-bottom pointer-events-none select-none"
              sizes="100vw"
              quality={95}
            />
            <div className="absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-white via-white/95 to-transparent pointer-events-none" />

            {/* Compact Trust Strip overlaid inside bottom of hero image */}
            <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-white via-white/90 to-transparent pt-5 pb-2.5 px-2 pointer-events-none">
              <div className="grid grid-cols-3 gap-1.5">
                {trustFeatures.map((feat, idx) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={feat.title}
                      className={`flex flex-col items-center text-center gap-1 ${
                        idx === 1 ? "border-x border-slate-300/80 px-1" : ""
                      }`}
                    >
                      <Icon className="h-4 w-4 text-slate-900 stroke-[1.8]" />
                      <span className="text-[10.5px] min-[375px]:text-[11px] font-bold text-slate-900 leading-tight whitespace-nowrap">
                        {feat.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dual Text Sliders below Hero Banner (End to End Full Width) */}
      <div className="border-y border-sky-100 bg-slate-50/40 py-2.5 sm:py-3.5 space-y-1.5 sm:space-y-2 w-full overflow-hidden">
        <QualityFeaturesSlider
          direction="ltr"
          textItems={printingServicesLine}
          sliderId="features-track-1"
        />
        <QualityFeaturesSlider
          direction="rtl"
          textItems={signageServicesLine}
          sliderId="features-track-2"
        />
      </div>
    </section>
  );
}
