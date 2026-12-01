"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Bot,
  User,
  RefreshCw,
  Phone,
  Send,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { servicesData } from "@/data/servicesData";

interface ActionBtn {
  type: "whatsapp" | "call";
  label: string;
  href: string;
}

interface ReplyLink {
  label: string;
  href: string;
  external?: boolean;
}

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  details?: string[];
  link?: ReplyLink;
  actions?: ActionBtn[];
  time: string;
}

interface BotResponseData {
  text: string;
  details?: string[];
  link?: ReplyLink;
}

const GREETING_REPLY =
  "Hello! Welcome to Ravi Arts Enterprises (Kasna, Greater Noida). Ask me anything about Flex & Vinyl Printing, 3D LED Sign Boards, Visiting Cards & Brochures, Pricing, or our Workshop Location.";

const SUGGESTED_QUESTIONS = [
  "Flex & Vinyl Printing",
  "3D LED Sign Board",
  "Visiting Cards & Brochures",
  "Pricing & Rates",
  "Kasna Workshop Location",
];

function buildQuickActions(topic?: string): ActionBtn[] {
  const waText = topic
    ? `Hello Ravi Arts Enterprises, I would like to inquire about ${topic}.`
    : "Hello Ravi Arts Enterprises, I have a printing/signage inquiry.";

  return [
    {
      type: "whatsapp",
      label: "WhatsApp Us",
      href: `https://wa.me/919350036399?text=${encodeURIComponent(waText)}`,
    },
    {
      type: "call",
      label: "Call +91 93500 36399",
      href: "tel:+919350036399",
    },
    {
      type: "call",
      label: "+91 99711 45089",
      href: "tel:+919971145089",
    },
  ];
}

function createInitialMessage(): ChatMessage {
  return {
    id: "init-1",
    sender: "bot",
    text: GREETING_REPLY,
    actions: buildQuickActions(),
    time: "Online",
  };
}

/** Searches website servicesData and FAQs to produce an accurate reply for any keyword. */
function getBotResponse(rawQuery: string): BotResponseData {
  const q = rawQuery.toLowerCase().trim();

  // 1. Greetings
  if (/^(hi|hii|hello|hey|namaste|good morning|good afternoon|good evening|hlo)\b[!.?]*$/.test(q)) {
    return {
      text: "Hello! How can we help you today? Type any keyword like Flex, 3D LED, Visiting Cards, Brochures, Corporate Gifts, Pricing, or Kasna Location.",
    };
  }

  // 2. Polite closings
  if (/^(thanks|thank you|thx|ok|okay|great|nice|cool|bye)\b[!.?]*$/.test(q)) {
    return {
      text: "You're welcome! Whenever you are ready with your dimensions or artwork, reach us on WhatsApp or call +91 93500 36399 / +91 99711 45089.",
    };
  }

  // Detect explicit service intent so queries like "flex printing in kasna" answer about Flex first
  const hasProductKeyword =
    /\b(flex|star flex|blackout|frontlit|backlit|hoarding|hoardings|banner|banners|standee|standees|backdrop|sunboard|foam board|vinyl|sticker|stickers|one way|frosted|wrap|wraps|decal|decals|acrylic|3d|led|sign|signs|signboard|signboards|signage|board|boards|glow|acp|neon|fascia|elevation|cladding|storefront|nameplate|nameplates|letter|letters|visiting|card|cards|letterhead|letterheads|envelope|envelopes|bill book|invoice|id card|lanyard|stationery|brochure|brochures|catalogue|catalogues|catalog|pamphlet|pamphlets|flyer|flyers|leaflet|booklet|booklets|menu|menus|offset|magazine|folder|folders|calendar|calendars|gift|gifts|mug|mugs|tshirt|tshirts|t-shirt|t-shirts|polo|pen|pens|diary|diaries|bottle|bottles|trophy|trophies|kit|kits|merchandise|sublimation|engraving|embroidery|graphic|design|logo|artwork|branding)\b/.test(
      q
    );

  // 3. Kasna Workshop Location, Address, Timings, Phone, Map
  const asksLocationExplicitly =
    /\b(location|address|where|map|maps|direction|directions|visit|timing|timings|hours|open|close|sunday|saturday|phone|number|contact|email|mail|workshop|factory|office)\b/.test(
      q
    );

  if (asksLocationExplicitly || (/\bkasna\b/.test(q) && !hasProductKeyword)) {
    return {
      text: "Our workshop and customer desk is located in Kasna, Greater Noida — you are welcome to visit to check paper samples, acrylic letters, and LED boards in person.",
      details: [
        "Address: Kasna, Greater Noida/Delhi NCR, Uttar Pradesh - 201310",
        "Business Hours: Mon – Sat, 9:30 AM to 6:30 PM",
        "Phone: +91 93500 36399 / +91 99711 45089",
        "Email: raviarts29@gmail.com",
      ],
      link: {
        label: "Open Workshop on Google Maps",
        href: "https://maps.app.goo.gl/8XEp1SBYLcZUSDV47?g_st=iw",
        external: true,
      },
    };
  }

  // 4. Pricing & Rates
  if (
    /\b(price|prices|pricing|rate|rates|cost|costs|quote|quotes|estimate|budget|cheap|charge|charges|how much|rupee|rupees|rs|inr|kitna|kya rate|wholesale|discount|amount)\b/.test(
      q
    )
  ) {
    return {
      text: "All printing and signage fabrication is done in-house at our Kasna workshop, so you get direct factory rates without middlemen.",
      details: [
        "Flex, Vinyl & Sign Boards: Priced per sq. ft. based on media/material & installation height",
        "Visiting Cards & Brochures: Based on paper GSM, lamination (Matte/Velvet/Spot UV) & quantity",
        "Corporate Gifts & Bulk Orders: Special wholesale slab pricing on 50+ to 10,000+ units",
      ],
      link: {
        label: "Explore All Services",
        href: "/services",
      },
    };
  }

  // 5. Combined "Flex & Vinyl Printing" chip or Flex queries
  if (
    q.includes("flex & vinyl") ||
    /\b(flex|star flex|blackout|frontlit|backlit|hoarding|hoardings|banner|banners|standee|standees|backdrop|backdrops|sunboard|foam board)\b/.test(
      q
    )
  ) {
    const flexSvc = servicesData.find((s) => s.slug === "flex-printing");
    return {
      text:
        flexSvc?.heroDescription ||
        "We print high-resolution Star Flex, Blackout Flex, Backlit Banners, Eco-Solvent Vinyl, Sunboard Mounts, and Roll-Up Standees in-house at Kasna.",
      details: [
        "Capabilities: Star Flex, Backlit Hoardings, Roll-Up Standees, Eco-Solvent Vinyl, One-Way Vision & Sunboard Mounts",
        `Turnaround: ${flexSvc?.turnaround || "Same Day / 24 Hours"}`,
        "Installation: Site measurement & fitting across Greater Noida, Noida & Delhi NCR",
      ],
      link: {
        label: "View Flex & Large Format Printing",
        href: "/services/flex-printing",
      },
    };
  }

  // 6. Specific Vinyl / Stickers / Wraps / Frosted Glass
  if (/\b(vinyl|sticker|stickers|one way|frosted|wrap|wraps|decal|decals|wall graphic|glass film)\b/.test(q)) {
    const vinylSvc = servicesData.find((s) => s.slug === "vinyl-printing");
    return {
      text:
        vinylSvc?.heroDescription ||
        "We print high-resolution Eco-Solvent Vinyl stickers, die-cut decals, frosted office glass films, one-way vision window graphics, and vehicle wraps.",
      details: [
        `Includes: ${vinylSvc?.offerings.slice(0, 4).join(", ") || "Eco-Solvent Vinyl, Frosted Glass, Die-Cut Stickers, Vehicle Wraps"}`,
        `Turnaround: ${vinylSvc?.turnaround || "24 - 48 Hours"}`,
      ],
      link: {
        label: "View Eco-Solvent & Vinyl Printing",
        href: "/services/vinyl-printing",
      },
    };
  }

  // 7. 3D LED Sign Board / Signage / ACP / Acrylic Letters
  if (/\b(acrylic|3d letter|3d letters|channel letter|channel letters|reception logo|laser cut)\b/.test(q) && !q.includes("led sign board")) {
    const acrylicSvc = servicesData.find((s) => s.slug === "acrylic-letters");
    return {
      text:
        acrylicSvc?.heroDescription ||
        "We fabricate precision laser-cut 3D Acrylic Letters, golden/silver mirror logos, backlit reception signs, and metal SS/brass letters.",
      details: [
        `Includes: ${acrylicSvc?.offerings.slice(0, 4).join(", ") || "3D Acrylic Letters, Reception Logos, Halo Backlit Letters, Stainless Steel Letters"}`,
        `Turnaround: ${acrylicSvc?.turnaround || "3 - 4 Business Days"}`,
      ],
      link: {
        label: "View Acrylic & 3D Letter Boards",
        href: "/services/acrylic-letters",
      },
    };
  }

  if (/\b(3d|led|sign|signs|signboard|signboards|signage|board|boards|glow|acp|neon|fascia|elevation|cladding|storefront|nameplate|nameplates|metal|brass|steel)\b/.test(q)) {
    const signSvc = servicesData.find((s) => s.slug === "sign-boards");
    return {
      text:
        signSvc?.heroDescription ||
        "We build durable outdoor & indoor signage — 3D Acrylic LED Channel Letters, ACP Cladding Fascia Boards, Glow Sign Boards, and Neon LED signs.",
      details: [
        `Includes: ${signSvc?.offerings.slice(0, 4).join(", ") || "3D Acrylic LED Letters, ACP Frontage, Backlit Glow Signs, Outdoor Pylon & Pole Boards"}`,
        `Turnaround: ${signSvc?.turnaround || "3 - 5 Business Days"}`,
        "Service: Waterproof LEDs with full site measurement & fitting in Greater Noida & NCR",
      ],
      link: {
        label: "View Sign Boards & 3D LED Signage",
        href: "/services/sign-boards",
      },
    };
  }

  // 8. Visiting Cards & Brochures (Combined chip or Stationery / Offset)
  if (q.includes("visiting cards & brochures")) {
    return {
      text: "We handle both executive business stationery and sharp multi-color offset printing on our in-house presses in Kasna, Greater Noida.",
      details: [
        "Visiting Cards & Stationery (24 - 48 Hours): 350–400 GSM Matte, Velvet Soft-Touch, Spot UV cards, Letterheads, Envelopes, Bill Books & ID Cards",
        "Brochures & Catalogues (2 - 3 Business Days): Multi-page Product Catalogues, Tri-Fold Brochures, Pamphlets, Flyers & Restaurant Menus",
      ],
      link: {
        label: "View Visiting Cards & Stationery",
        href: "/services/stationery",
      },
    };
  }

  if (/\b(visiting|card|cards|business card|business cards|letterhead|letterheads|envelope|envelopes|bill book|bill books|invoice|id card|id cards|lanyard|lanyards|stationery)\b/.test(q)) {
    const stationerySvc = servicesData.find((s) => s.slug === "stationery");
    return {
      text:
        stationerySvc?.heroDescription ||
        "We print premium Matte, Velvet Soft-Touch & Spot UV Visiting Cards, matching Letterheads, Envelopes, Bill Books, and Employee ID Cards.",
      details: [
        `Includes: ${stationerySvc?.offerings.slice(0, 4).join(", ") || "Spot UV & Velvet Cards, Letterheads, Carbonless Bill Books, Staff ID Cards"}`,
        `Turnaround: ${stationerySvc?.turnaround || "24 - 48 Hours"}`,
      ],
      link: {
        label: "View Visiting Cards & Stationery",
        href: "/services/stationery",
      },
    };
  }

  if (/\b(brochure|brochures|catalogue|catalogues|catalog|pamphlet|pamphlets|flyer|flyers|leaflet|booklet|booklets|menu|menus|offset|magazine|folder|folders|calendar|calendars)\b/.test(q)) {
    const offsetSvc = servicesData.find((s) => s.slug === "offset-printing");
    return {
      text:
        offsetSvc?.heroDescription ||
        "Sharp 4-color offset and digital printing for product catalogues, company brochures, flyers, pamphlets, and menus at wholesale rates.",
      details: [
        `Includes: ${offsetSvc?.offerings.slice(0, 4).join(", ") || "Product Catalogues, Bi/Tri-Fold Brochures, Pamphlets & Flyers, Booklets"}`,
        `Turnaround: ${offsetSvc?.turnaround || "2 - 3 Business Days"}`,
      ],
      link: {
        label: "View Offset & Digital Printing",
        href: "/services/offset-printing",
      },
    };
  }

  // 9. Corporate Gifts & Merchandise
  if (/\b(gift|gifts|mug|mugs|tshirt|tshirts|t-shirt|t-shirts|polo|pen|pens|diary|diaries|bottle|bottles|trophy|trophies|kit|kits|onboarding|diwali|merchandise|sublimation|engraving|embroidery|corporate)\b/.test(q)) {
    const giftSvc = servicesData.find((s) => s.slug === "corporate-gifts");
    return {
      text:
        giftSvc?.heroDescription ||
        "We customize branded corporate gift kits, engraved metal pens & insulated bottles, printed mugs, logo T-shirts, diaries, and awards.",
      details: [
        `Includes: ${giftSvc?.offerings.slice(0, 4).join(", ") || "Custom T-Shirts, Ceramic Mugs, Engraved Pens & Bottles, Employee Welcome Kits"}`,
        `Turnaround: ${giftSvc?.turnaround || "3 - 5 Business Days"}`,
      ],
      link: {
        label: "View Corporate Gifts & Merchandise",
        href: "/services/corporate-gifts",
      },
    };
  }

  // 10. Graphic Design & Branding
  if (/\b(graphic|design|designer|logo|logos|artwork|branding|layout|layouts|poster|posters|social media|creative)\b/.test(q)) {
    const designSvc = servicesData.find((s) => s.slug === "graphic-design");
    return {
      text:
        designSvc?.heroDescription ||
        "Our in-house graphic designers create original logos, print-ready packaging, catalogue layouts, signage mockups, and social media graphics.",
      details: [
        `Includes: ${designSvc?.offerings.slice(0, 4).join(", ") || "Logo Design, Print Layouts, Packaging Design, Signage Mockups"}`,
        `Turnaround: ${designSvc?.turnaround || "1 - 3 Business Days"}`,
      ],
      link: {
        label: "View Branding & Graphic Design",
        href: "/services/graphic-design",
      },
    };
  }

  // 11. Print File Formats & Artwork FAQs
  if (/\b(file|files|format|formats|pdf|cdr|corel|coreldraw|ai|illustrator|eps|tiff|png|cmyk|dpi|resolution|artwork check)\b/.test(q)) {
    return {
      text: "We accept print-ready high-resolution PDF, CDR (CorelDraw), AI (Adobe Illustrator), EPS, and uncompressed TIFF or PNG files in CMYK color mode for accurate print colors.",
      details: [
        "Tip: Convert fonts to curves/outlines before sending CDR or AI files",
        "Don't have a print-ready file? Our in-house design desk can prepare or adjust it for you",
      ],
    };
  }

  // 12. Turnaround, Urgent / Expo Mart Support, Installation & Delivery
  if (/\b(turnaround|delivery|deliver|urgent|same day|emergency|expo|expo mart|fast|install|installation|fitting|mounting|measurement|how long|days|noida|greater noida|delhi)\b/.test(q)) {
    return {
      text: "We deliver fast turnaround across Greater Noida, Noida, Yamuna Expressway, and Delhi NCR — including same-day expedited print support for India Expo Mart events.",
      details: [
        "Flex Banners & Standees: Same Day / 24 Hours",
        "Visiting Cards & Stationery: 24 – 48 Hours",
        "Brochures & Catalogues: 2 – 3 Business Days",
        "3D LED & Acrylic Signage: 3 – 5 Business Days (includes on-site measurement & fitting)",
      ],
    };
  }

  // 13. General Services Inquiry
  if (/\b(service|services|what do you do|all services|list|work|offer|print|printing)\b/.test(q)) {
    return {
      text: "Ravi Arts Enterprises handles complete printing, signage, and graphic design in-house at our Kasna workshop:",
      details: [
        "Flex & Large Format Printing (Star Flex, Hoardings, Standees)",
        "3D LED Sign Boards, ACP Cladding & Acrylic Letters",
        "Visiting Cards, Letterheads, Bill Books, Brochures & Catalogues",
        "Eco-Solvent Vinyl, Die-Cut Stickers & Corporate Gift Kits",
      ],
      link: {
        label: "Browse All Services",
        href: "/services",
      },
    };
  }

  // 14. Dynamic keyword search across servicesData for ANY word from the website
  const tokens = q
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length >= 3);

  if (tokens.length > 0) {
    let bestMatch: { service: (typeof servicesData)[number]; score: number } | null = null;

    for (const svc of servicesData) {
      const searchable = [
        svc.title,
        svc.subtitle,
        svc.heroDescription,
        ...(svc.offerings || []),
        ...(svc.keywords || []),
        ...(svc.applications || []),
      ]
        .join(" ")
        .toLowerCase();

      let score = 0;
      for (const word of tokens) {
        if (searchable.includes(word)) {
          score += svc.title.toLowerCase().includes(word) ? 3 : 1;
        }
      }

      if (score > 0 && (!bestMatch || score > bestMatch.score)) {
        bestMatch = { service: svc, score };
      }
    }

    if (bestMatch) {
      const svc = bestMatch.service;
      return {
        text: `${svc.title}: ${svc.heroDescription}`,
        details: [
          `Popular Items: ${svc.offerings.slice(0, 4).join(", ")}`,
          `Turnaround: ${svc.turnaround}`,
        ],
        link: {
          label: `View ${svc.title}`,
          href: `/services/${svc.slug}`,
        },
      };
    }
  }

  // 15. Clean helpful fallback
  return {
    text: `We can definitely help with "${rawQuery}" at Ravi Arts Enterprises (Kasna, Greater Noida). Type a keyword like Flex, 3D LED, Visiting Cards, Brochures, Gifts, Pricing, or Location — or message us directly on WhatsApp for a quick reply.`,
    link: {
      label: "Explore All Services",
      href: "/services",
    },
  };
}

export default function ContactAiBot() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createInitialMessage()]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const msgCounterRef = useRef(0);
  const isInitialMount = useRef(true);

  const nextId = (prefix: string) => {
    msgCounterRef.current += 1;
    return `${prefix}-${msgCounterRef.current}`;
  };

  // Scroll ONLY the internal chatbot stream, never jumping the window
  const scrollChatContainer = () => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    scrollChatContainer();
  }, [messages, isTyping]);

  const handleRestart = () => {
    setMessages([createInitialMessage()]);
    setIsTyping(false);
    setInputValue("");
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text) return;

    const currentTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    // Add user message
    const userMsg: ChatMessage = {
      id: nextId("user"),
      sender: "user",
      text,
      time: currentTime,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");

    // Simulate short responsive typing delay
    setIsTyping(true);
    setTimeout(() => {
      const response = getBotResponse(text);
      const replyTime = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      const botMsg: ChatMessage = {
        id: nextId("bot"),
        sender: "bot",
        text: response.text,
        details: response.details,
        link: response.link,
        actions: buildQuickActions(text),
        time: replyTime,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 300);
  };

  return (
    <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xl overflow-hidden flex flex-col h-[560px] sm:h-[620px] transition-all">
      {/* Header */}
      <div className="bg-[#071328] text-white px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between border-b border-sky-950/60 select-none">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 shadow-md">
            <Bot className="h-5 w-5 text-white" />
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#071328]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-extrabold text-sm sm:text-base leading-tight text-white tracking-tight">
                Ravi Arts Assistant
              </h3>
              <span className="inline-flex items-center rounded-full bg-emerald-500/20 text-emerald-300 px-2 py-0.5 text-[10px] font-semibold border border-emerald-400/30">
                Online
              </span>
            </div>
            <p className="text-[11px] text-slate-300 flex items-center gap-1.5 mt-0.5">
              <span>Instant Answers &bull; Kasna Workshop</span>
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRestart}
          title="Restart Conversation"
          aria-label="Restart Conversation"
          className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      {/* Internal Chat Stream */}
      <div
        ref={chatScrollRef}
        className="flex-1 overflow-y-auto p-3.5 sm:p-5 space-y-4 bg-[#f8fafc]"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${msg.sender === "user" ? "flex-row-reverse" : ""}`}
          >
            {/* Avatar */}
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold shadow-2xs ${
                msg.sender === "user"
                  ? "bg-slate-900 text-white"
                  : "bg-sky-600 text-white"
              }`}
            >
              {msg.sender === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
            </div>

            {/* Bubble */}
            <div
              className={`max-w-[85%] sm:max-w-[82%] rounded-2xl p-3.5 sm:p-4 text-xs sm:text-sm leading-relaxed ${
                msg.sender === "user"
                  ? "bg-slate-900 text-white rounded-tr-xs shadow-xs font-medium"
                  : "bg-white text-slate-800 border border-slate-200/80 rounded-tl-xs shadow-xs space-y-2.5"
              }`}
            >
              <p className={msg.sender === "bot" ? "font-semibold text-slate-900" : ""}>
                {msg.text}
              </p>

              {/* Website Details List */}
              {msg.details && msg.details.length > 0 && (
                <ul className="space-y-1 text-xs text-slate-700 bg-slate-50 rounded-xl p-2.5 border border-slate-100">
                  {msg.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-500 mt-1.5 shrink-0" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Service / Map Direct Link */}
              {msg.link && (
                <div>
                  {msg.link.external ? (
                    <a
                      href={msg.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-600 hover:text-sky-700 hover:underline"
                    >
                      <span>{msg.link.label}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <Link
                      href={msg.link.href}
                      className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-700 hover:underline"
                    >
                      <span>{msg.link.label}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              )}

              {/* Action Buttons (WhatsApp / Call) */}
              {msg.actions && msg.actions.length > 0 && (
                <div className="pt-2 flex flex-wrap items-center gap-1.5 border-t border-slate-100">
                  {msg.actions.map((act, i) => (
                    <a
                      key={i}
                      href={act.href}
                      target={act.type === "whatsapp" ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold transition-all cursor-pointer shadow-2xs ${
                        act.type === "whatsapp"
                          ? "bg-[#25D366] text-white hover:bg-[#20ba59]"
                          : "bg-slate-900 text-white hover:bg-slate-800"
                      }`}
                    >
                      {act.type === "whatsapp" ? (
                        <WhatsAppIcon className="h-3 w-3 fill-white" />
                      ) : (
                        <Phone className="h-3 w-3" />
                      )}
                      <span>{act.label}</span>
                    </a>
                  ))}
                </div>
              )}

              <span className="block text-[10px] pt-0.5 font-normal text-slate-400">
                {msg.time}
              </span>
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex items-center gap-2 pl-10">
            <div className="flex items-center gap-1.5 rounded-2xl bg-white border border-slate-200/80 px-3.5 py-2.5 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-sky-500 animate-bounce [animation-delay:-0.3s]" />
              <span className="h-2 w-2 rounded-full bg-sky-500 animate-bounce [animation-delay:-0.15s]" />
              <span className="h-2 w-2 rounded-full bg-sky-500 animate-bounce" />
            </div>
            <span className="text-[11px] font-medium text-slate-400">
              Typing...
            </span>
          </div>
        )}
      </div>

      {/* Suggested Quick Question Chips */}
      <div className="bg-white border-t border-slate-200/80 px-3 py-2 flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden select-none">
        {SUGGESTED_QUESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => handleSendMessage(q)}
            className="whitespace-nowrap rounded-full bg-slate-100 hover:bg-sky-50 hover:text-sky-600 hover:border-sky-300 border border-slate-200 px-3 py-1 text-xs font-bold text-slate-700 transition-all shrink-0 cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Interactive Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="p-3 bg-white border-t border-slate-100 flex items-center gap-2"
      >
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type any word (e.g. Flex, LED, Visiting Cards, Rates)..."
          className="flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-100 transition-all"
        />
        <button
          type="submit"
          disabled={!inputValue.trim()}
          aria-label="Send message"
          title="Send message"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white shadow-xs hover:bg-sky-600 disabled:opacity-40 disabled:hover:bg-slate-900 transition-all cursor-pointer shrink-0"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
