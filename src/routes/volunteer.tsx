import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { PageHero, PortalCards } from "@/components/site/parts";

export const Route = createFileRoute("/volunteer")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead({ path: "/volunteer", title: "التطوع | انضم لفريق جمعية الخير للجميع", description: "انضم إلى متطوعي جمعية الخير للجميع ببني سويف في التطوع الميداني أو الإداري أو الطبي أو الإعلامي." }),
    scripts: [breadcrumbLd([{ name: "الرئيسية", path: "/" }, { name: "التطوع", path: "/volunteer" }])],
  }),
  component: Volunteer,
});

function Volunteer() {
  return (
    <>
      <PageHero title="التطوع مع جمعية الخير للجميع" intro="سجّل الآن كمتطوع وشارك في خدمة المجتمع ونشر الخير." />
      <section aria-labelledby="vol-heading" className="mx-auto max-w-6xl px-5 py-16">
        <h2 id="vol-heading" className="mb-8 text-center text-3xl font-extrabold">بوابة تسجيل المتطوعين</h2>
        <PortalCards only={[2]} />
      </section>
      <section aria-labelledby="case-heading" className="border-t">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 id="case-heading" className="mb-8 text-center text-3xl font-extrabold">تعرف أسرة تحتاج المساعدة؟</h2>
          <PortalCards only={[0]} />
        </div>
      </section>
    </>
  );
}
