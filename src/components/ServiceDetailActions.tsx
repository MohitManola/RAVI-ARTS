"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Phone, MessageSquare } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { useQuote } from "@/context/QuoteContext";

interface ServiceDetailActionsProps {
  serviceTitle: string;
}

export default function ServiceDetailActions({ serviceTitle }: ServiceDetailActionsProps) {
  const { openQuoteModal } = useQuote();

  return (
    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-2">
      <button
        type="button"
        onClick={() => openQuoteModal(serviceTitle)}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white text-slate-900 px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold shadow-sm hover:bg-slate-100 active:scale-95 transition-all cursor-pointer"
      >
        <span>Request Instant Quote</span>
        <ArrowRight className="h-4 w-4 text-sky-600" />
      </button>

      <a
        href={`https://wa.me/919350036399?text=Hello%20Ravi%20Arts%20Enterprises,%20I%20would%20like%20to%20inquire%20about%20${encodeURIComponent(
          serviceTitle
        )}.`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#20ba59] active:scale-95 transition-all cursor-pointer"
      >
        <WhatsAppIcon className="h-4 w-4 fill-white" />
        <span>Chat on WhatsApp</span>
      </a>

      <a
        href="tel:+919350036399"
        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-slate-200 hover:bg-slate-800 hover:text-white active:scale-95 transition-all cursor-pointer"
      >
        <Phone className="h-4 w-4 text-sky-400" />
        <span>+91 93500 36399</span>
      </a>
    </div>
  );
}

