import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHeading } from "@/components/association/site-shell";
import { AboutSection } from "@/components/association/sections";
import { association } from "@/lib/association";

export const Route = createFileRoute("/about")({
  head: () => pageHead("/about", "من نحن | جمعية الخير للجميع في بني سويف", "من نحن: جمعية الخير للجميع في بني سويف، كوم أبو خلاد، مركز ناصر، رقم الإشهار 2069 لسنة 2018، والرؤية والرسالة وأهداف الجمعية ووسائل التواصل.", "AboutPage"),
  component: AboutPage,
});
function AboutPage() { return <><PageHeading title="من نحن — جمعية الخير للجميع في بني سويف" description="جمعية الخير للجميع — كوم أبو خلاد، مركز ناصر، محافظة بني سويف، مصر." /><AboutSection /><div className="mx-auto max-w-6xl px-5 pb-12"><p className="leading-8">الهاتف وواتساب ومحفظة الكاش: <a className="font-bold text-primary underline" href={`tel:${association.phone}`}><bdi>{association.phone}</bdi></a></p></div></>; }