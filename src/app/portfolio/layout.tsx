import type { Metadata } from "next";
import { SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: {
    absolute: "Our Work | Business Printing & Signage Portfolio | Ravi Arts",
  },
  description:
    "Explore Ravi Arts Enterprises' portfolio of commercial printing projects in Greater Noida: LED sign boards, vinyl printing and custom signage.",
  keywords: [
    "Explore Business Printing Portfolio",
    "signage portfolio greater noida",
    "printing work samples kasna",
    "led sign board projects noida",
    "acrylic 3d letter work photos",
    "flex banner portfolio ncr",
    "ravi arts enterprises work",
  ],
  alternates: {
    canonical: `${SITE_URL}/portfolio`,
  },
  openGraph: {
    title: "Our Work | Business Printing & Signage Portfolio | Ravi Arts",
    description:
      "Explore Ravi Arts Enterprises' portfolio of commercial printing projects in Greater Noida: LED sign boards, vinyl printing and custom signage.",
    url: `${SITE_URL}/portfolio`,
    siteName: "Ravi Arts Enterprises",
    images: [
      {
        url: "/images/hero-showcase.webp",
        width: 1200,
        height: 630,
        alt: "Explore Business Printing Portfolio - Ravi Arts Enterprises",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Work | Business Printing & Signage Portfolio | Ravi Arts",
    description:
      "Explore Ravi Arts Enterprises' portfolio of commercial printing projects in Greater Noida: LED sign boards, vinyl printing and custom signage.",
    images: ["/images/hero-showcase.webp"],
  },
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
