import { createFileRoute } from "@tanstack/react-router";
import { association } from "@/lib/association";
import { images } from "@/lib/site-content";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { AssociationImage, ContactActions, PageHero } from "@/components/site/parts";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead({ path: "/contact", title: "تواصل معنا | جمعية الخير للجميع", description: "تواصل مع جمعية الخير للجميع ببني سويف، مركز ناصر، كوم أبو خلاد: هاتف وواتساب 01147270703. استقبال الزوار من السبت إلى الخميس 9 صباحاً حتى 5 مساءً." }),
    scripts: [breadcrumbLd([{ name: "الرئيسية", path: "/" }, { name: "تواصل معنا", path: "/contact" }])],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHero title="تواصل مع جمعية الخير للجميع" />
      <section aria-labelledby="info-heading" className="mx-auto max-w-4xl px-5 py-16">
        <h2 id="info-heading" className="text-3xl font-extrabold">بيانات التواصل</h2>
        <dl className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border bg-card p-6"><dt className="text-sm text-muted-foreground">الموقع</dt><dd className="mt-2 font-bold leading-8">قرية {association.village}، مركز {association.center}، محافظة {association.location}، مصر</dd></div>
          <div className="rounded-2xl border bg-card p-6"><dt className="text-sm text-muted-foreground">مواعيد استقبال الزوار</dt><dd className="mt-2 font-bold leading-8">{association.visitingHours}</dd></div>
        </dl>
      </section>
      <section aria-labelledby="reach-heading" className="bg-secondary">
        <div className="mx-auto max-w-4xl px-5 py-16">
          <h2 id="reach-heading" className="mb-8 text-center text-3xl font-extrabold">اتصل بنا أو راسلنا</h2>
          <div className="mx-auto mb-8 max-w-md"><AssociationImage {...images.contact} /></div>
          <ContactActions />
        </div>
      </section>
    </>
  );
}
