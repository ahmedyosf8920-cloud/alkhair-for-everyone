import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHeading } from "@/components/association/site-shell";
import { ContactSection, PortalsSection } from "@/components/association/sections";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("/contact", "تواصل معنا وتبرع وتطوع | جمعية الخير للجميع بني سويف", "تواصل مع جمعية الخير للجميع في كوم أبو خلاد، مركز ناصر، بني سويف على 01147270703 هاتف وواتساب، وتبرع عبر متجر التبرعات أو تطوع معنا أو سجّل حالة.", "ContactPage"),
  component: ContactPage,
});
function ContactPage() { return <><PageHeading title="تواصل معنا وتبرع وتطوع — جمعية الخير للجميع بني سويف" description="كوم أبو خلاد، مركز ناصر، محافظة بني سويف، مصر. للتواصل والتبرع: 01147270703." /><ContactSection /><PortalsSection /></>; }