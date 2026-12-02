import type { MetadataRoute } from "next";
import { servicesData } from "@/data/servicesData";
import { SITE_URL } from "@/lib/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
      images: [`${baseUrl}/images/hero-showcase.webp`],
    },
    {
      url: `${baseUrl}/services`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.95,
      images: [`${baseUrl}/images/hero-showcase.webp`],
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
      images: [
        `${baseUrl}/images/work/airtree.jpeg`,
        `${baseUrl}/images/work/fitness.jpeg`,
        `${baseUrl}/images/work/kitchen.jpeg`,
        `${baseUrl}/images/work/jym.jpeg`,
      ],
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${baseUrl}/images/newIMG.PNG`],
    },
    {
      url: `${baseUrl}/testimonials`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms-and-conditions`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = servicesData.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority:
      service.slug === "acrylic-letters" ||
      service.slug === "flex-printing" ||
      service.slug === "sign-boards"
        ? 0.95
        : 0.9,
    images: [`${baseUrl}${encodeURI(service.image).replace(/&/g, "&amp;")}`],
  }));

  return [...staticRoutes, ...serviceRoutes];
}
