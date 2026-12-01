"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  PenTool,
  Truck,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Award,
  Zap,
  Users,
  Headphones,
  CheckCircle2,
  Settings,
  Maximize2,
  Clock,
  Star,
  FolderCheck,
  Sparkles,
  MapPin,
} from "lucide-react";
import { useQuote } from "@/context/QuoteContext";
import HomeHeroBanner from "@/components/HomeHeroBanner";
import ServicesInfiniteSlider from "@/components/ServicesInfiniteSlider";
import MissionVisionSection from "@/components/MissionVisionSection";
import TrustedClientsSlider from "@/components/TrustedClientsSlider";
import WorkProcessSection from "@/components/WorkProcessSection";
import { GoogleIcon } from "@/components/SocialIcons";
import AnimatedCounter from "@/components/AnimatedCounter";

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

export default function HomePage() {
  const { openQuoteModal } = useQuote();

  // Authentic Google Reviews for slider (synchronized with /testimonials)
  const testimonials = [
    {
      id: 1,
      quote:
        "Excellent quality, professional service and reasonable prices. Very satisfied with the work. Highly recommended for all types of printing, signage & graphic solutions",
      author: "Mohit Manola",
      role: "Google Review • 40 minutes ago",
      avatarBg: "bg-indigo-600 text-white",
      rating: 5,
    },
    {
      id: 2,
      quote: "Best Quality Printing.",
      author: "Sacchin Kushwaha",
      role: "Google Review • 2 days ago",
      avatarBg: "bg-teal-600 text-white",
      rating: 5,
    },
    {
      id: 3,
      quote: "Best printing services in greater noida",
      author: "Harshikha Tiwari",
      role: "Google Review • 3 reviews • 4 months ago",
      avatarBg: "bg-purple-600 text-white",
      rating: 5,
    },
    {
      id: 4,
      quote: "Best printing & signage services",
      author: "Sunil Rajak",
      role: "Google Review • 1 review • 4 months ago",
      avatarBg: "bg-blue-600 text-white",
      rating: 5,
    },
    {
      id: 5,
      quote: "Good signage services in greater noida",
      author: "Sunil Rajak",
      role: "Google Review • 1 review • 4 months ago",
      avatarBg: "bg-sky-600 text-white",
      rating: 5,
    },
    {
      id: 6,
      quote: "Best work in greater noida",
      author: "Manoj Kumar",
      role: "Google Review • 1 review • 3 months ago",
      avatarBg: "bg-emerald-600 text-white",
      rating: 5,
    },
    {
      id: 7,
      quote: "The owner is so good and well behavior..",
      author: "Jyoti Enterprises",
      role: "Google Review • 2 reviews • 7 years ago",
      avatarBg: "bg-amber-600 text-white",
      rating: 5,
    },
    {
      id: 8,
      quote: "Superb finishing and reliable service.",
      author: "Ved Sharma",
      role: "Google Review • 7 photos • 4 months ago",
      avatarBg: "bg-rose-600 text-white",
      rating: 5,
    },
    {
      id: 9,
      quote:
        "Outstanding printing, glow signs, and branding solutions in Kasna & Greater Noida.",
      author: "Gagan Tyagi",
      role: "Local Guide • 15 reviews • 12 photos • 5 years ago",
      avatarBg: "bg-orange-500 text-white",
      rating: 5,
    },
  ];

  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [isTestimonialHovered, setIsTestimonialHovered] = useState(false);

  const prevTestimonial = () => {
    setCurrentTestimonialIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const nextTestimonial = () => {
    setCurrentTestimonialIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  // Auto-scrolling reviews every 4.5 seconds (pauses on mouse hover)
  useEffect(() => {
    if (isTestimonialHovered) return;
    const interval = setInterval(() => {
      setCurrentTestimonialIndex((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    }, 4500);
    return () => clearInterval(interval);
  }, [isTestimonialHovered, testimonials.length]);

  // Service Cards Data (Using new high-res images from /images/services)
  const services = [
    {
      title: "Flex & Large Format Printing",
      category: "PRINTING",
      desc: "Banners, frontlit, backlit, star flex & hoardings.",
      image: "/images/services/flex&LargeFormatePrinting.PNG",
      link: "/services/flex-printing",
    },
    {
      title: "Sign Boards & Signage",
      category: "SIGNAGE",
      desc: "Glow sign, LED, ACP panels, shop & office signage.",
      image: "/images/services/SignBoards&Signage.PNG",
      link: "/services/sign-boards",
    },
    {
      title: "Visiting Cards & Business Stationery",
      category: "PRINTING",
      desc: "Business cards, letterheads, bill books & ID cards.",
      image: "/images/services/VisitingCards&BusinessStationary.PNG",
      link: "/services/stationery",
    },
    {
      title: "Offset & Digital Printing",
      category: "PRINTING",
      desc: "Brochures, flyers, catalogues, posters & booklets.",
      image: "/images/services/Offset&DigitalPrinting.PNG",
      link: "/services/offset-printing",
    },
    {
      title: "Acrylic & 3D Letter Boards",
      category: "SIGNAGE",
      desc: "Acrylic name plates, 3D letters & LED reception signs.",
      image: "/images/services/Acrylic&3dLetterBoards.PNG",
      link: "/services/acrylic-letters",
    },
    {
      title: "Eco-Solvent & Vinyl Printing",
      category: "PRINTING",
      desc: "Stickers, vehicle wraps, frosted film & one-way vision.",
      image: "/images/services/Eco-Solvent&VinalPrinting.PNG",
      link: "/services/vinyl-printing",
    },
    {
      title: "Branding & Graphic Design",
      category: "DESIGN",
      desc: "Logo design, packaging, identity & print-ready artwork.",
      image: "/images/services/branding&GraphicDesign.PNG",
      link: "/services/graphic-design",
    },
    {
      title: "Corporate Gifts & Promotional Products",
      category: "GIFTS",
      desc: "Customised t-shirts, mugs, diaries, pens & keychains.",
      image: "/images/services/CorporateGifts&PromotionalProducts.PNG",
      link: "/services/corporate-gifts",
    },
  ];

  // Portfolio items using real project photos from /images/work
  const portfolioProjects: ProjectItem[] = [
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

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* =========================================================================
          SECTION 1: HERO BANNER (HomeHeroBanner Single Image)
         ========================================================================= */}
      <HomeHeroBanner />

      {/* =========================================================================
          SECTION 2: OUR SERVICES (Directly matching Image 2 mockup)
         ========================================================================= */}
      <section className="py-16 sm:py-20 bg-[#eff7ff] border-t border-sky-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Infinite Services Slider with integrated top header, View All link & navigation controls */}
          <ServicesInfiniteSlider services={services} />
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: ABOUT SECTION (Directly matching Image 1 mockup, Mobile Optimized)
         ========================================================================= */}
      <section className="py-10 sm:py-16 lg:py-24 bg-white border-t border-sky-100/60 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 mb-2">
                  <span className="text-[11px] sm:text-xs font-bold tracking-widest text-slate-700 uppercase">
                    ABOUT RAVI ARTS ENTERPRISES
                  </span>
                  <span className="cmyk-gradient-bar" />
                </div>

                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                  Turning Your Ideas into{" "}
                  <span className="bg-gradient-to-r from-sky-600 via-rose-600 to-amber-500 bg-clip-text text-transparent font-black">
                    Impressions
                  </span>
                </h2>

                <div className="mt-2.5 sm:mt-3 space-y-2.5 sm:space-y-3 text-xs sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  <p>
                    <strong className="text-slate-900 font-bold">Ravi Arts Enterprises</strong> is a trusted printing and signage company in Kasna, Greater Noida, established in 2005. With over 20 years of experience, we provide high-quality, cost-effective solutions for businesses of all sizes.
                  </p>
                  <p>
                    Our reliable service, quality workmanship and attention to detail help your brand get noticed. We believe in delivering practical, creative work that meets your needs and helps your business stand out.
                  </p>
                </div>
              </div>

              {/* 4 Feature Badges: Compact 2x2 grid on mobile & tablet */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-4 pt-1 sm:pt-2">
                <div className="flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3.5 rounded-xl sm:rounded-2xl bg-slate-50/70 sm:bg-white border border-slate-200/80 p-3 sm:p-3.5 shadow-2xs sm:shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300">
                  <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-sky-50 text-sky-600">
                    <Award className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                      Quality Assurance
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug">
                      Premium materials &amp; perfect finish.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3.5 rounded-xl sm:rounded-2xl bg-slate-50/70 sm:bg-white border border-slate-200/80 p-3 sm:p-3.5 shadow-2xs sm:shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300">
                  <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <Zap className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                      On-Time Delivery
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug">
                      Because your time matters.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3.5 rounded-xl sm:rounded-2xl bg-slate-50/70 sm:bg-white border border-slate-200/80 p-3 sm:p-3.5 shadow-2xs sm:shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300">
                  <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                    <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                      Experienced Team
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug">
                      Skilled professionals at your service.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3.5 rounded-xl sm:rounded-2xl bg-slate-50/70 sm:bg-white border border-slate-200/80 p-3 sm:p-3.5 shadow-2xs sm:shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300">
                  <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Headphones className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                      Dedicated Support
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug">
                      Always here to help you.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Button: Full width on mobile, auto on sm+ */}
              <div className="pt-2 sm:pt-3">
                <Link
                  href="/about"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-md hover:bg-slate-800 transition-all active:scale-95"
                >
                  <span>Know More About Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Visual with Official Ravi Arts Logo (Balanced for mobile & desktop) */}
            <div className="lg:col-span-5 pt-2 sm:pt-0">
              <div className="relative mx-auto max-w-[260px] sm:max-w-md">
                {/* Yellow and Pink graphic decor accents matching branding */}
                <div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 h-12 w-12 sm:h-16 sm:w-16 rounded-2xl bg-amber-400/90 -z-10" />
                <div className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 h-12 w-12 sm:h-16 sm:w-16 rounded-2xl bg-rose-500/90 -z-10" />

                <div className="group overflow-hidden rounded-2xl sm:rounded-3xl bg-white hover:bg-slate-950 border border-slate-200/80 hover:border-slate-300 p-6 sm:p-10 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col items-center justify-center cursor-pointer">
                  <div className="relative aspect-square w-full max-w-[200px] sm:max-w-[300px] transition-transform duration-500 group-hover:scale-105">
                    <Image
                      src="/images/logo_1.png"
                      alt="Ravi Arts Enterprises Official Logo"
                      fill
                      className="object-contain transition-opacity duration-500 group-hover:opacity-0"
                      priority
                    />
                    <Image
                      src="/images/logo_2.png"
                      alt="Ravi Arts Enterprises Official Logo Hover"
                      fill
                      className="object-contain opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: OUR MISSION & OUR VISION (Matching Mockup)
         ========================================================================= */}
      <MissionVisionSection />

      {/* =========================================================================
          SECTION 6: TRUSTED BY BUSINESSES ACROSS INDUSTRIES (Clients Logo Slider)
         ========================================================================= */}
      <TrustedClientsSlider />

      {/* =========================================================================
          SECTION 7: FROM IDEA TO IMPACT - OUR WORK PROCESS (Matching Mockup)
         ========================================================================= */}
      <WorkProcessSection />

      {/* =========================================================================
          SECTION 5: OUR PORTFOLIO / RECENT WORK (Matching Image 1 mockup)
         ========================================================================= */}
      <section className="py-16 sm:py-24 bg-white border-t border-sky-100/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="text-xs font-bold tracking-widest text-slate-700 uppercase">
                  OUR PORTFOLIO
                </span>
                <span className="cmyk-gradient-bar" />
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
                <span className="bg-gradient-to-r from-sky-600 via-rose-600 to-amber-500 bg-clip-text text-transparent">
                  Recent Work
                </span>
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                A glimpse of some of the projects we&apos;ve delivered for our happy clients.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-800 shadow-sm hover:bg-slate-50 transition-colors"
              >
                View Full Portfolio →
              </Link>
            </div>
          </div>

          {/* Simple Clean Responsive Project Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioProjects.slice(0, 4).map((project) => (
              <div
                key={project.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-sky-300"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <span className="rounded-full bg-slate-900/80 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-bold text-white border border-white/15">
                      {project.tag}
                    </span>
                  </div>
                </div>

                <div className="p-4 flex flex-col flex-1 justify-between space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-500">
                      <MapPin className="h-3 w-3 text-amber-500 shrink-0" />
                      <span className="truncate">{project.location}</span>
                    </div>
                    <h3 className="font-extrabold text-slate-900 text-sm leading-snug group-hover:text-sky-600 transition-colors line-clamp-2">
                      {project.title}
                    </h3>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-slate-500 truncate">
                      {project.specs.split("•")[0]}
                    </span>
                    <button
                      type="button"
                      onClick={() => openQuoteModal(project.title)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-700 cursor-pointer shrink-0"
                    >
                      <span>Order Similar</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: TESTIMONIALS & STATS (Matching Image 1 mockup)
         ========================================================================= */}
      <section className="py-16 sm:py-24 bg-[#eff7ff] border-t border-sky-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left side: Testimonials */}
            <div className="lg:col-span-8 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold tracking-widest text-slate-700 uppercase">
                    100% GENUINE GOOGLE REVIEWS
                  </span>
                  <span className="cmyk-gradient-bar" />
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
                  What Our{" "}
                  <span className="bg-gradient-to-r from-sky-600 via-rose-600 to-amber-500 bg-clip-text text-transparent">
                    Clients Say
                  </span>
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Read authentic Google reviews from real customers who trusted Ravi Arts Enterprises for flex banners, glow signs, 3D acrylic letters, and business printing in Kasna, Greater Noida. <Link href="/testimonials" className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-700 ml-2 underline">View all Google reviews →</Link>
                </p>
              </div>

              {/* Single Active Testimonial Card */}
              <div onMouseEnter={() => setIsTestimonialHovered(true)} onMouseLeave={() => setIsTestimonialHovered(false)} className="relative rounded-3xl bg-white border border-sky-100 p-6 sm:p-8 shadow-sm transition-all hover:border-sky-300 hover:shadow-md">
                {/* Large Decorative Quote Icon */}
                <div className="text-sky-500 font-serif text-5xl leading-none select-none mb-2">
                  “
                </div>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic">
                  {testimonials[currentTestimonialIndex].quote}
                </p>

                <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-200/60 pt-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-11 w-11 shrink-0 rounded-full flex items-center justify-center font-bold text-base shadow-sm ring-2 ring-sky-500/20 ${testimonials[currentTestimonialIndex].avatarBg}`}
                    >
                      {testimonials[currentTestimonialIndex].author.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-bold text-slate-900">
                          {testimonials[currentTestimonialIndex].author}
                        </h4>
                        <span
                          title="Verified Google Review"
                          className="inline-flex items-center text-[10px] text-emerald-600 bg-emerald-50 px-1 rounded font-semibold"
                        >
                          ✓
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <GoogleIcon className="h-3 w-3 inline shrink-0" />
                        <span>{testimonials[currentTestimonialIndex].role}</span>
                      </p>
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-1.5">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentTestimonialIndex(idx)}
                      aria-label={`Go to testimonial ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        idx === currentTestimonialIndex
                          ? "w-8 bg-sky-600"
                          : "w-2.5 bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevTestimonial}
                    aria-label="Previous testimonial"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextTestimonial}
                    aria-label="Next testimonial"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right side: Stats */}
            <div className="lg:col-span-4 space-y-4">
              <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-3xl font-extrabold text-slate-900"><AnimatedCounter target={25} suffix="k+" /></div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Happy Clients
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                    <FolderCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-3xl font-extrabold text-slate-900"><AnimatedCounter target={40} suffix="k+" /></div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Projects Completed
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <Star className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-3xl font-extrabold text-slate-900"><AnimatedCounter target={20} suffix="+" /></div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Years of Experience
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
