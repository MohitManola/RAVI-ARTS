import PortfolioPageClient from "@/components/PortfolioPageClient";
import { PAGE_HEADINGS } from "@/data/headingRotations";
import { getRotatedHeading } from "@/lib/headingRotation";

export const dynamic = "force-dynamic";

export default function PortfolioPage() {
  const heroHeading = getRotatedHeading(PAGE_HEADINGS.portfolio, "portfolio");
  return <PortfolioPageClient heroHeading={heroHeading} />;
}

