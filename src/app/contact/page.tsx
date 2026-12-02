import ContactPageClient from "@/components/ContactPageClient";
import { PAGE_HEADINGS } from "@/data/headingRotations";
import { getRotatedHeading } from "@/lib/headingRotation";

export const dynamic = "force-dynamic";

export default function ContactPage() {
  const heroHeading = getRotatedHeading(PAGE_HEADINGS.contact, "contact");
  return <ContactPageClient heroHeading={heroHeading} />;
}

