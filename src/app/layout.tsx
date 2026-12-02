import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import FloatingCallButton from "@/components/FloatingCallButton";
import ScrollToTop from "@/components/ScrollToTop";
import { QuoteProvider } from "@/context/QuoteContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0b1329",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://raviartsenterprises.com"),
  title: {
    default: "Digital Printing Services in Greater Noida | Ravi Arts",
    template: "%s | Ravi Arts Enterprises",
  },
  description:
    "Looking for a printing shop near you? Ravi Arts Enterprises is a trusted printing company in Greater Noida for digital printing and signage. Call now!",
  keywords: [
    "Digital Printing Services",
    "best printing press in kasna",
    "best acrylic letters printing in kasna",
    "best flex printing in greater noida",
    "sign board manufacturer near me",
    "printing services near me",
    "glow sign board greater noida",
    "3d acrylic letters noida",
    "visiting card printing kasna",
    "offset printing delhi ncr",
    "Ravi Arts Enterprises",
    "commercial printing greater noida up",
  ],
  authors: [{ name: "Ravi Arts Enterprises", url: "https://raviartsenterprises.com" }],
  creator: "Ravi Arts Enterprises",
  publisher: "Ravi Arts Enterprises",
  category: "Printing & Signage Services",
  alternates: {
    canonical: "https://raviartsenterprises.com",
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
  verification: {
    google: "PX_2h_-h1jJF1YbMgeQFvpooHAdLcpQhu4u9y4ke_Ek",
  },
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Kasna, Greater Noida",
    "geo.position": "28.4355;77.5307",
    ICBM: "28.4355, 77.5307",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://raviartsenterprises.com",
    siteName: "Ravi Arts Enterprises",
    title: "Digital Printing Services in Greater Noida | Ravi Arts",
    description:
      "Looking for a printing shop near you? Ravi Arts Enterprises is a trusted printing company in Greater Noida for digital printing and signage. Call now!",
    images: [
      {
        url: "/images/hero-showcase.webp",
        width: 1200,
        height: 630,
        alt: "Digital Printing Services - Ravi Arts Enterprises Greater Noida",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Printing Services in Greater Noida | Ravi Arts",
    description:
      "Looking for a printing shop near you? Ravi Arts Enterprises is a trusted printing company in Greater Noida for digital printing and signage. Call now!",
    images: ["/images/hero-showcase.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://raviartsenterprises.com/#organization",
      name: "Ravi Arts Enterprises",
      alternateName: "Ravi Arts",
      image: "https://raviartsenterprises.com/images/newLOGO.jpeg",
      logo: "https://raviartsenterprises.com/images/newLOGO.jpeg",
      url: "https://raviartsenterprises.com",
      telephone: ["+91-9350036399", "+91-9971145089"],
      email: "raviarts29@gmail.com",
      priceRange: "₹₹",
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
        latitude: 28.4355,
        longitude: 77.5307,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "09:30",
          closes: "18:30",
        },
      ],
      areaServed: [
        "Kasna",
        "Greater Noida",
        "Noida",
        "Delhi",
        "Delhi NCR",
        "Uttar Pradesh",
        "UP",
        "Yamuna Expressway",
        "Surajpur",
        "Ecotech Greater Noida",
        "Pari Chowk",
      ],
      sameAs: [
        "https://maps.app.goo.gl/8XEp1SBYLcZUSDV47?g_st=iw",
        "https://www.instagram.com/raviarts.ent?lqvp=cjJhZzVkajZrdHlv&utm_source=qr",
        "https://www.facebook.com/share/1d34ZGEqGf/?mibextid=wwXIfr",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://raviartsenterprises.com/#website",
      url: "https://raviartsenterprises.com",
      name: "Ravi Arts Enterprises",
      publisher: { "@id": "https://raviartsenterprises.com/#organization" },
      potentialAction: {
        "@type": "SearchAction",
        target: "https://raviartsenterprises.com/services?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="Ravi Arts Enterprises LLMs Reference"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#eff7ff] text-slate-900 selection:bg-sky-500 selection:text-white">
        <QuoteProvider>
          <ScrollToTop />
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
          <FloatingCallButton />
          <FloatingWhatsApp />
        </QuoteProvider>
      </body>
    </html>
  );
}
