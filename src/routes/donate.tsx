import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { ContactActions, PageHero, PortalCards } from "@/components/site/parts";

export const Route = createFileRoute("/donate")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead({ path: "/donate", title: "التبرعات | تبرع لجمعية الخير للجميع", description: "طرق التبرع لجمعية الخير للجميع: محفظة الكاش على 01147270703، متجر التبرعات، وطلب مندوب لاستلام التبرعات من المنزل." }),
    scripts: [breadcrumbLd([{ name: "الرئيسية", path: "/" }, { name: "التبرعات", path: "/donate" }])],
  }),
  component: Donate,
});

function Donate() {
  return (
    <>
      <PageHero title="التبرع لجمعية الخير للجميع" intro="عطاؤكم يصنع فرقاً ويزرع الأمل في قلوب المحتاجين." />
      <section aria-labelledby="ways-heading" className="bg-secondary">
        <div className="mx-auto max-w-4xl px-5 py-16">
          <h2 id="ways-heading" className="mb-8 text-center text-3xl font-extrabold">آليات التواصل والتبرع</h2>
          <ContactActions />
          <p className="mt-8 text-center text-sm text-muted-foreground">مجتمع الجمعية على فيسبوك: أكثر من 12 ألف متابع، وفقاً للمحتوى التعريفي.</p>
        </div>
      </section>
      <section aria-labelledby="store-heading" className="mx-auto max-w-6xl px-5 py-16">
        <h2 id="store-heading" className="mb-8 text-center text-3xl font-extrabold">متجر التبرعات الإلكتروني</h2>
        <PortalCards only={[1]} />
      </section>
    </>
  );
}
