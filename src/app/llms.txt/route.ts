import { servicesData } from "@/data/servicesData";
import { SITE_URL } from "@/lib/siteConfig";

export const dynamic = "force-static";

export function GET() {

  const baseUrl = SITE_URL;

  const lines = [
    "# Ravi Arts Enterprises",
    "",
    "> In-house printing, LED signage, 3D acrylic letters, offset printing, and corporate branding workshop in Kasna, Greater Noida, Uttar Pradesh, serving Greater Noida, Noida, Yamuna Expressway, and Delhi NCR.",
    "",
    "## Business Details",
    "- **Name**: Ravi Arts Enterprises",
    "- **Location**: Kasna, Greater Noida / Delhi NCR, Uttar Pradesh - 201310, India",
    "- **Hours**: Monday to Saturday, 9:30 AM – 6:30 PM",
    "- **Phone**: +91 93500 36399, +91 99711 45089",
    "- **Email**: raviarts29@gmail.com",
    `- **Website**: ${baseUrl}`,
    "- **Google Maps**: https://maps.app.goo.gl/8XEp1SBYLcZUSDV47?g_st=iw",
    "- **Instagram**: https://www.instagram.com/raviarts.ent?lqvp=cjJhZzVkajZrdHlv&utm_source=qr",
    "- **Facebook**: https://www.facebook.com/share/1d34ZGEqGf/?mibextid=wwXIfr",
    "",
    "## Main Pages",
    `- [Home](${baseUrl}): Overview of printing & signage services, recent work, client trust, and direct quote requests.`,
    `- [All Services](${baseUrl}/services): Complete service directory with search and turnaround times.`,
    `- [Our Work / Portfolio](${baseUrl}/portfolio): Showcase of completed LED boards, storefront signage, flex, and offset projects.`,
    `- [About Us](${baseUrl}/about): Company background, Kasna workshop infrastructure, CNC/laser & eco-solvent machinery.`,
    `- [Testimonials](${baseUrl}/testimonials): Verified Google client reviews and feedback.`,
    `- [Contact & Workshop Location](${baseUrl}/contact): Phone numbers, interactive assistant, inquiry form, and driving directions.`,
    `- [Privacy Policy](${baseUrl}/privacy-policy): Data handling and customer artwork confidentiality.`,
    `- [Terms & Conditions](${baseUrl}/terms-and-conditions): Estimates, proof approval, timelines, and delivery terms.`,
    "",
    "## Printing & Signage Services",
    ...servicesData.map(
      (svc) =>
        `- [${svc.title}](${baseUrl}/services/${svc.slug}): ${svc.subtitle} (Turnaround: ${svc.turnaround})`
    ),
    "",
    "## Extended Information",
    `- [Full Service Catalog & FAQs for LLMs](${baseUrl}/llms-full.txt)`,
    `- [Sitemap](${baseUrl}/sitemap.xml)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
