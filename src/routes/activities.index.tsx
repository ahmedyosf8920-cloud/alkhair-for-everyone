import { createFileRoute } from "@tanstack/react-router";
import { activities } from "@/lib/site-content";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { ActivityCard, PageHero } from "@/components/site/parts";

export const Route = createFileRoute("/activities/")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead({ path: "/activities", title: "أنشطة الجمعية | جمعية الخير للجميع", description: "أنشطة جمعية الخير للجميع: زيارة دور الأيتام، زيارة مستشفى 57357، توصيل مياه الشرب، توزيع الكراتين والبطاطين ولحوم الأضاحي، والتبرعات العينية والنقدية." }),
    scripts: [breadcrumbLd([{ name: "الرئيسية", path: "/" }, { name: "أنشطتنا", path: "/activities" }])],
  }),
  component: Activities,
});

function Activities() {
  return (
    <>
      <PageHero title="أنشطة الجمعية ومبادراتها" intro="مجالات الخير التي تعمل فيها جمعية الخير للجميع لخدمة الأسر الأولى بالرعاية." />
      <section aria-label="قائمة الأنشطة" className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {activities.map((a) => <ActivityCard key={a.slug} a={a} />)}
        </div>
      </section>
    </>
  );
}
