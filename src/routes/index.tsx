import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AboutSection,
  ContactSection,
  HomeBanner,
  NewsSection,
  PortalsSection,
  ProgramsSection,
  VideosSection,
  VolunteerSection,
  WorkAreasSection,
} from "@/components/association/sections";
import { portals } from "@/lib/association";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => pageHead("/", "جمعية الخير للجميع بني سويف | كوم أبو خلاد - مركز ناصر", "جمعية الخير للجميع بكوم أبو خلاد، مركز ناصر، بني سويف، مشهرة برقم 2069 لسنة 2018. مساعدات خيرية وتبرعات وكفالة أسر وتطوع. للتواصل وواتساب: 01147270703."),
  component: Index,
});

function Index() {
  const casePortal = portals[0];
  return <>
    <HomeBanner />
    <section className="border-b bg-secondary">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-8 md:flex-row md:items-center">
        <div><h2 className="flex items-center gap-3 text-2xl font-extrabold"><ClipboardList aria-hidden="true" className="text-primary" />بوابة تسجيل الحالات</h2><p className="mt-3 leading-7 text-muted-foreground">تقديم طلب مساعدة وإرفاق المستندات ومتابعة الطلب.</p></div>
        {casePortal && <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal py-3 focus-visible:ring-4"><a href={casePortal.href} target="_blank" rel="noopener noreferrer" aria-label="فتح بوابة تسجيل الحالات (تفتح في نافذة جديدة)">فتح بوابة تسجيل الحالات<ExternalLink aria-hidden="true" /></a></Button>}
      </div>
    </section>
    <AboutSection />
    <PortalsSection />
    <WorkAreasSection />
    <ProgramsSection />
    <NewsSection />
    <VideosSection />
    <VolunteerSection />
    <ContactSection />
  </>;
}
