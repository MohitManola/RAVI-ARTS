import { servicesData } from "@/data/servicesData";
import { SITE_URL } from "@/lib/siteConfig";

export const dynamic = "force-static";

export function GET() {
  const baseUrl = SITE_URL;

  const header = [
    "# Ravi Arts Enterprises — Complete Service & Workshop Reference",
    "",
    "> Ravi Arts Enterprises is a full-service in-house printing, architectural signage, 3D acrylic fabrication, offset printing, and corporate gifting workshop located in Kasna, Greater Noida, Delhi NCR (UP - 201310).",
    "",
    "## Contact & Location",
    "- **Workshop Address**: Kasna, Greater Noida/Delhi NCR, Uttar Pradesh - 201310",
    "- **Service Coverage**: Kasna, Greater Noida, Pari Chowk, Ecotech, Surajpur, Knowledge Park, Noida, Yamuna Expressway, Delhi, and Delhi NCR",
    "- **Business Hours**: Monday to Saturday, 9:30 AM – 6:30 PM",
    "- **Phone / WhatsApp**: +91 93500 36399 | +91 99711 45089",
    "- **Email**: raviarts29@gmail.com",
    "- **Google Maps**: https://maps.app.goo.gl/8XEp1SBYLcZUSDV47?g_st=iw",
    "- **Instagram**: https://www.instagram.com/raviarts.ent?lqvp=cjJhZzVkajZrdHlv&utm_source=qr",
    "- **Facebook**: https://www.facebook.com/share/1d34ZGEqGf/?mibextid=wwXIfr",
    "",
    "## File Requirements & Support",
    "- Accepted print files: High-resolution PDF, CDR (CorelDraw with curves), AI (Adobe Illustrator), EPS, uncompressed TIFF or PNG in CMYK color mode.",
    "- Urgent turnaround: Same-day expedited printing available for conferences and exhibitions at India Expo Mart, Greater Noida.",
    "- On-site support: Site measurements, truss framing, and signboard installation available across Greater Noida, Noida, and Delhi NCR.",
    "",
    "---",
    "",
    "## Detailed Services Catalog",
    "",
  ];

  const serviceBlocks = servicesData.flatMap((svc) => [
    `### ${svc.title}`,
    `- **URL**: ${baseUrl}/services/${svc.slug}`,
    `- **Category Summary**: ${svc.subtitle}`,
    `- **Turnaround Time**: ${svc.turnaround}`,
    `- **Overview**: ${svc.heroDescription}`,
    "- **Products & Capabilities**:",
    ...svc.offerings.map((item) => `  - ${item}`),
    "- **Specifications**:",
    ...svc.specifications.map((spec) => `  - ${spec.label}: ${spec.value}`),
    "- **Frequently Asked Questions**:",
    ...svc.faqs.flatMap((faq) => [`  - **Q: ${faq.q}**`, `    A: ${faq.a}`]),
    "",
  ]);

  const body = [...header, ...serviceBlocks].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
