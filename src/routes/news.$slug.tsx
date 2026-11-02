import { createFileRoute, notFound } from "@tanstack/react-router";
import { activities, articles } from "@/lib/site-content";
import { SITE_URL } from "@/lib/association";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { ActivityCard, AssociationImage, PageHero } from "@/components/site/parts";
import { ShareButton } from "@/components/site/ShareButton";

export const Route = createFileRoute("/news/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const article = articles.find((a) => a.slug === params.slug);
    if (!article) throw notFound();
    return { article };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "المقال غير موجود | جمعية الخير للجميع" }, { name: "robots", content: "noindex" }] };
    const a = loaderData.article;
    const path = `/news/${params.slug}`;
    const description = a.summary.slice(0, 155);
    return {
      ...pageHead({ path, title: `${a.title} | جمعية الخير للجميع`, description, type: "article" }),
      scripts: [
        breadcrumbLd([{ name: "الرئيسية", path: "/" }, { name: "أخبار الجمعية", path: "/news" }, { name: a.title, path }]),
        { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Article", headline: a.title, description, inLanguage: "ar", mainEntityOfPage: SITE_URL + path, publisher: { "@type": "NGO", name: "جمعية الخير للجميع", url: SITE_URL + "/" } }) },
      ],
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { article: a } = Route.useLoaderData();
  const related = activities.filter((x) => a.related.includes(x.slug));
  return (
    <>
      <PageHero title={a.title} />
      <article className="mx-auto max-w-3xl px-5 py-14">
        {a.image && <div className="mb-8"><AssociationImage {...a.image} eager /></div>}
        <p className="text-lg leading-9">{a.summary}</p>
        <div className="mt-8"><ShareButton title={a.title} /></div>
      </article>
      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="bg-secondary">
          <div className="mx-auto max-w-6xl px-5 py-14">
            <h2 id="related-heading" className="mb-8 text-2xl font-extrabold">أنشطة ذات صلة</h2>
            <div className="grid gap-6 md:grid-cols-3">{related.map((r) => <ActivityCard key={r.slug} a={r} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
