import { createFileRoute } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { association } from "@/lib/association";
import { images, workAreas } from "@/lib/site-content";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { AssociationImage, PageHero } from "@/components/site/parts";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead({ path: "/about", title: "من نحن | جمعية الخير للجميع ببني سويف", description: "تعرف على جمعية الخير للجميع: جمعية أهلية ببني سويف مشهرة برقم 2069 لسنة 2018، رؤيتها ورسالتها ومجالات العمل العشرة." }),
    scripts: [breadcrumbLd([{ name: "الرئيسية", path: "/" }, { name: "من نحن", path: "/about" }])],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero title="من نحن" intro="جمعية الخير للجميع.. معاً لنشر الأمل والعطاء" />
      <section aria-labelledby="profile-heading" className="mx-auto max-w-6xl px-5 py-16">
        <h2 id="profile-heading" className="text-3xl font-extrabold">الملف التعريفي</h2>
        <p className="mt-5 max-w-3xl text-lg leading-8">جمعية أهلية في {association.location}، رقم الإشهار {association.registrationNumber} لسنة {association.registrationYear}، تعمل داخل {association.operatingCountry} فقط.</p>
        <dl className="mt-8 grid gap-6 border-y py-6 sm:grid-cols-3">
          <div><dt className="text-sm text-muted-foreground">رقم الإشهار</dt><dd className="mt-2 text-xl font-bold">{association.registrationNumber} لسنة {association.registrationYear}</dd></div>
          <div><dt className="text-sm text-muted-foreground">التأسيس والإشهار</dt><dd className="mt-2 text-xl font-bold">{association.foundedYear}</dd></div>
          <div><dt className="text-sm text-muted-foreground">نطاق العمل</dt><dd className="mt-2 text-xl font-bold">داخل مصر فقط</dd></div>
        </dl>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div><h3 className="text-xl font-bold text-primary">رؤيتنا</h3><p className="mt-3 leading-8">تحقيق التكافل الاجتماعي والتنمية المستدامة للأسر الأكثر احتياجاً في بني سويف وكافة محافظات مصر.</p></div>
          <div><h3 className="text-xl font-bold text-primary">رسالتنا</h3><p className="mt-3 leading-8">تقديم خدمات تنموية ورعاية اجتماعية وصحية متميزة ومباشرة بشفافية ومصداقية.</p></div>
        </div>
        <div className="mt-10 grid items-start gap-8 md:grid-cols-2">
          <figure>
            <AssociationImage {...images.overview} />
            <figcaption className="mt-3 text-sm leading-7 text-muted-foreground">تنبيه: رقم الهاتف ورمز الاستجابة السريعة داخل هذا التصميم غير معتمدين للتواصل أو التبرع. الرقم المعتمد هو <bdi>{association.phone}</bdi>.</figcaption>
          </figure>
          <figure>
            <AssociationImage {...images.sign} />
            <figcaption className="mt-3 text-sm leading-7 text-muted-foreground">تنبيه: بيانات الإشهار المطبوعة على اللافتة تختلف عن البيانات المعتمدة: رقم الإشهار {association.registrationNumber} لسنة {association.registrationYear}.</figcaption>
          </figure>
        </div>
      </section>
      <section aria-labelledby="work-heading" className="bg-secondary">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 id="work-heading" className="text-3xl font-extrabold">مجالات العمل</h2>
          <div className="mt-8"><AssociationImage {...images.work} /></div>
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {workAreas.map((area) => <li key={area} className="flex items-start gap-3 border-b border-primary/20 py-4 font-bold leading-7"><Heart aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" /><span>{area}</span></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
