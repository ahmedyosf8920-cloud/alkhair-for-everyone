import { createFileRoute, Link } from "@tanstack/react-router";
import { Newspaper } from "lucide-react";
import { association } from "@/lib/association";
import { activities, articles, images } from "@/lib/site-content";
import { pageHead } from "@/lib/seo";
import { ActivityCard, AssociationImage, PortalCards } from "@/components/site/parts";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () =>
    pageHead({
      path: "/",
      title: "جمعية الخير للجميع | العمل الخيري والتبرعات في بني سويف",
      description: "جمعية الخير للجميع جمعية أهلية ببني سويف مشهرة برقم 2069 لسنة 2018. تعرف على أنشطة الجمعية وطرق التبرع والتطوع وطلب المساعدة. للتواصل 01147270703.",
    }),
  component: Index,
});

const btn = "rounded-full px-7 py-3 font-bold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-2";

function Index() {
  return (
    <>
      <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-20 text-center md:py-24">
          <div className="mx-auto mb-8 max-w-md rounded-2xl bg-card p-6 shadow-lg">
            <img src={images.logo} alt="شعار جمعية الخير للجميع: لهب أخضر وذهبي داخل ورقة" fetchPriority="high" className="block h-auto w-full" />
          </div>
          <p className="mb-4 font-bold text-accent">الخير يجمعنا</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">جمعية الخير للجميع.. معاً لنشر الأمل والعطاء</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg opacity-90">معاً لدعم صحة أطفالنا وإعمار بيوتنا ورسم الأمل للجميع.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/donate" className={`${btn} bg-accent text-accent-foreground`}>تبرع الآن</Link>
            <Link to="/activities" className={`${btn} border border-primary-foreground/40`}>تعرف على أنشطتنا</Link>
            <Link to="/volunteer" className={`${btn} border border-primary-foreground/40`}>انضم إلى فريق المتطوعين</Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="about-heading" className="mx-auto max-w-6xl px-5 py-16">
        <h2 id="about-heading" className="text-3xl font-extrabold">نبذة عن جمعية الخير للجميع</h2>
        <p className="mt-5 max-w-3xl text-lg leading-8">جمعية أهلية في {association.location}، رقم الإشهار {association.registrationNumber} لسنة {association.registrationYear}، تعمل داخل {association.operatingCountry} فقط، لتحقيق التكافل الاجتماعي والتنمية المستدامة للأسر الأكثر احتياجاً.</p>
        <Link to="/about" className="mt-5 inline-block font-bold text-primary underline-offset-4 hover:underline">اعرف المزيد عن الجمعية</Link>
      </section>

      <section aria-labelledby="activities-heading" className="bg-secondary">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 id="activities-heading" className="mb-10 text-3xl font-extrabold">أنشطة الجمعية ومجالات الخير</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {activities.map((a) => <ActivityCard key={a.slug} a={a} />)}
          </div>
        </div>
      </section>

      <section aria-labelledby="news-heading" className="mx-auto max-w-6xl px-5 py-16">
        <h2 id="news-heading" className="text-3xl font-extrabold">أحدث الأخبار والمقالات</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {articles.map((a) => (
            <article key={a.slug} className="rounded-lg border bg-card p-7">
              <Newspaper aria-hidden="true" className="mb-4 text-primary" />
              <h3 className="text-xl font-bold leading-8">{a.title}</h3>
              <p className="mt-3 line-clamp-3 leading-8 text-muted-foreground">{a.summary}</p>
              <Link to="/news/$slug" params={{ slug: a.slug }} className="mt-4 inline-block font-bold text-primary underline-offset-4 hover:underline">اقرأ المقال<span className="sr-only">: {a.title}</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="portals-heading" className="border-t">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 id="portals-heading" className="mb-8 text-3xl font-extrabold">طلب مساعدة وتبرع وتطوع</h2>
          <PortalCards />
        </div>
      </section>

      <section aria-labelledby="cta-heading" className="bg-secondary">
        <div className="mx-auto max-w-3xl px-5 py-16 text-center">
          <h2 id="cta-heading" className="text-3xl font-extrabold">شاركنا في الخير</h2>
          <div className="mx-auto mt-6 max-w-md"><AssociationImage {...images.contact} /></div>
          <Link to="/contact" className={`${btn} mt-8 inline-block bg-primary text-primary-foreground`}>تواصل معنا</Link>
        </div>
      </section>
    </>
  );
}
