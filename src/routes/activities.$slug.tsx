import { createFileRoute, notFound } from "@tanstack/react-router";
import { activities } from "@/lib/site-content";
import { SITE_URL } from "@/lib/association";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { ActivityCard, AssociationImage, PageHero, PortalCards } from "@/components/site/parts";
import { ShareButton } from "@/components/site/ShareButton";

export const Route = createFileRoute("/activities/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const activity = activities.find((a) => a.slug === params.slug);
    if (!activity) throw notFound();
    return { activity };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "النشاط غير موجود | جمعية الخير للجميع" }, { name: "robots", content: "noindex" }] };
    const a = loaderData.activity;
    const path = `/activities/${params.slug}`;
    return {
      ...pageHead({ path, title: a.seoTitle, description: a.seoDescription, type: "article" }),
      scripts: [
        breadcrumbLd([{ name: "الرئيسية", path: "/" }, { name: "أنشطتنا", path: "/activities" }, { name: a.title, path }]),
        { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.seoDescription, inLanguage: "ar", mainEntityOfPage: SITE_URL + path, publisher: { "@type": "NGO", name: "جمعية الخير للجميع", url: SITE_URL + "/" } }) },
      ],
    };
  },
  component: ActivityPage,
});

function ActivityPage() {
  const { activity: a } = Route.useLoaderData();
  const related = activities.filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <>
      <PageHero title={a.title} />
      <article className="mx-auto max-w-3xl px-5 py-14">
        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">مجال عمل</span>
        <p className="mt-6 text-lg leading-9">{a.summary}</p>
        <h2 className="mt-8 text-2xl font-extrabold">كيف نعمل</h2>
        <ul className="mt-4 space-y-3">
          {a.points.map((x) => <li key={x} className="flex gap-2 leading-8"><span aria-hidden="true" className="text-primary">●</span>{x}</li>)}
        </ul>
        {a.images.length > 0 && <div className="mt-10 space-y-6">{a.images.map((img, i) => <AssociationImage key={img.src} {...img} eager={i === 0} />)}</div>}
        <div className="mt-8"><ShareButton title={a.title} /></div>
      </article>
      <section aria-labelledby="help-heading" className="border-t">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 id="help-heading" className="mb-8 text-2xl font-extrabold">ساهم في هذا الباب</h2>
          <PortalCards only={[1]} />
        </div>
      </section>
      <section aria-labelledby="related-heading" className="bg-secondary">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 id="related-heading" className="mb-8 text-2xl font-extrabold">أنشطة ذات صلة</h2>
          <div className="grid gap-6 md:grid-cols-3">{related.map((r) => <ActivityCard key={r.slug} a={r} />)}</div>
        </div>
      </section>
    </>
  );
}
