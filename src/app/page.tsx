import HomePageClient from "@/components/HomePageClient";
import { PAGE_HEADINGS } from "@/data/headingRotations";
import { getRotatedHeading } from "@/lib/headingRotation";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const heroHeading = getRotatedHeading(PAGE_HEADINGS.home, "home");
  return <HomePageClient heroHeading={heroHeading} />;
}

