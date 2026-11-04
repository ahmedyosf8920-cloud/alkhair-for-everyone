import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHeading } from "@/components/association/site-shell";
import { ContactSection, PortalsSection } from "@/components/association/sections";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("/contact", "التواصل والتبرع | جمعية الخير للجميع — 01147270703", "تواصل مع جمعية الخير للجميع بكوم أبو خلاد، مركز ناصر، بني سويف على 01147270703 عبر الهاتف وواتساب، أو بوابات الحالات والتبرعات والتطوع.", "ContactPage"),
  component: ContactPage,
});
function ContactPage() { return <><PageHeading title="التواصل والتبرع" description="كوم أبو خلاد، مركز ناصر، محافظة بني سويف، مصر. للتواصل والتبرع: 01147270703." /><ContactSection /><PortalsSection /></>; }