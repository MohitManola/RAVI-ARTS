import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import FloatingCallButton from "@/components/FloatingCallButton";
import ScrollToTop from "@/components/ScrollToTop";
import { QuoteProvider } from "@/context/QuoteContext";
import { SITE_URL } from "@/lib/siteConfig";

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
  metadataBase: new URL(SITE_URL),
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
  authors: [{ name: "Ravi Arts Enterprises", url: SITE_URL }],
  creator: "Ravi Arts Enterprises",
  publisher: "Ravi Arts Enterprises",
  category: "Printing & Signage Services",
  alternates: {
    canonical: SITE_URL,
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
    url: SITE_URL,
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
      "@type": ["Organization", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: "Ravi Arts Enterprises",
      alternateName: "Ravi Arts",
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: `${SITE_URL}/_next/image?url=%2Fimages%2FnewLOGO.jpeg&w=64&q=75`,
        contentUrl: `${SITE_URL}/_next/image?url=%2Fimages%2FnewLOGO.jpeg&w=64&q=75`,
        caption: "Ravi Arts Enterprises",
      },
      image: `${SITE_URL}/images/hero-showcase.webp`,
      description:
        "Ravi Arts Enterprises is a trusted printing and signage company in Kasna, Greater Noida, established in 2005, offering flex printing, sign boards, acrylic and 3D letters, offset and digital printing, vinyl printing, graphic design and corporate gifts.",
      slogan: "All Types Printing, Signage & Graphic Solutions",
      foundingDate: "2005",
      email: "raviarts29@gmail.com",
      telephone: "+91-9350036399",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kasna, Greater Noida",
        addressRegion: "Uttar Pradesh",
        postalCode: "201310",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 28.4355,
        longitude: 77.5307,
      },
      hasMap: "https://maps.app.goo.gl/8XEp1SBYLcZUSDV47",
      areaServed: [
        { "@type": "City", name: "Greater Noida" },
        { "@type": "City", name: "Noida" },
        { "@type": "AdministrativeArea", name: "Delhi NCR" },
      ],
      openingHoursSpecification: {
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
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+91-9350036399",
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
        {
          "@type": "ContactPoint",
          telephone: "+91-9971145089",
          contactType: "sales",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
      ],
      knowsAbout: [
        "Flex printing",
        "Sign boards and signage",
        "Acrylic and 3D letter boards",
        "Offset printing",
        "Digital printing",
        "Eco-solvent and vinyl printing",
        "Visiting cards and stationery",
        "Graphic design and branding",
        "Corporate gifts",
      ],
      sameAs: [
        "https://www.instagram.com/raviarts.ent",
        "https://www.facebook.com/share/1d34ZGEqGf/",
        "https://maps.app.goo.gl/8XEp1SBYLcZUSDV47",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Ravi Arts Enterprises",
      description:
        "Printing, signage and graphic solutions in Kasna, Greater Noida.",
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#organization` },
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
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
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
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TF5MR64B"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </body>
    </html>
  );
}
