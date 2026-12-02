import type { Metadata } from "next";
import { SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Ravi Arts | Printing Company in Greater Noida",
  },
  description:
    "Book professional printing services near you. Contact Ravi Arts Enterprises, a trusted printing company in Greater Noida, for a free quote. Call today!",
  keywords: [
    "Book Professional Printing Services Near Me",
    "contact ravi arts enterprises",
    "ravi arts enterprises phone number",
    "printing press kasna address",
    "sign board maker near me contact",
    "greater noida printing workshop",
    "9350036399",
    "9971145089",
  ],
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "Contact Ravi Arts | Printing Company in Greater Noida",
    description:
      "Book professional printing services near you. Contact Ravi Arts Enterprises, a trusted printing company in Greater Noida, for a free quote. Call today!",
    url: `${SITE_URL}/contact`,
    siteName: "Ravi Arts Enterprises",
    images: [
      {
        url: "/images/hero-showcase.webp",
        width: 1200,
        height: 630,
        alt: "Book Professional Printing Services Near Me - Contact Ravi Arts Enterprises",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Ravi Arts | Printing Company in Greater Noida",
    description:
      "Book professional printing services near you. Contact Ravi Arts Enterprises, a trusted printing company in Greater Noida, for a free quote. Call today!",
    images: ["/images/hero-showcase.webp"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
