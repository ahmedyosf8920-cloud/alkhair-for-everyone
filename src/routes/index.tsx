import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink, ClipboardList, Heart, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HomeBanner, PortalsSection } from "@/components/association/sections";
import { association, portals } from "@/lib/association";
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
    <section className="mx-auto max-w-6xl px-5 py-14">
      <h2 className="text-3xl font-extrabold">عن جمعية الخير للجميع</h2>
      <p className="mt-5 max-w-3xl text-lg leading-8">جمعية أهلية في كوم أبو خلاد، مركز ناصر، محافظة بني سويف، مصر. رقم الإشهار {association.registrationNumber} لسنة {association.registrationYear}، تعمل داخل {association.operatingCountry} فقط.</p>
      <Button asChild variant="link" className="mt-4 px-0"><Link to="/about">من نحن<RArrow /></Link></Button>
    </section>
    <PortalsSection />
    <section className="bg-secondary"><div className="mx-auto max-w-6xl px-5 py-14"><h2 className="text-3xl font-extrabold">مجالات العمل والعطاء</h2><div className="mt-8 grid gap-6 md:grid-cols-3">{[
      { to: "/activities" as const, title: "أنشطة الجمعية", text: "التنمية المجتمعية والمساعدات الاجتماعية والصحية ومجالات الدعم المستهدفة." },
      { to: "/news" as const, title: "الأخبار والمقالات", text: "موضوعات عن دعم الأيتام وتمكين ذوي الهمم والأسر الأكثر احتياجاً." },
      { to: "/contact" as const, title: "التواصل والتبرع", text: "الهاتف وواتساب ومحفظة الكاش وطلب مندوب لاستلام التبرعات من المنزل." },
    ].map((item) => <article key={item.to} className="rounded-lg border bg-card p-6"><Heart aria-hidden="true" className="mb-4 text-primary" /><h3 className="text-xl font-bold">{item.title}</h3><p className="mt-3 leading-7 text-muted-foreground">{item.text}</p><Button asChild variant="link" className="mt-4 px-0"><Link to={item.to}>{item.title}<RArrow /></Link></Button></article>)}</div></div></section>
  </>;
}
function RArrow() { return <ArrowLeft aria-hidden="true" />; }
