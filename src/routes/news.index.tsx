import { createFileRoute, Link } from "@tanstack/react-router";
import { Newspaper } from "lucide-react";
import { articles } from "@/lib/site-content";
import { breadcrumbLd, pageHead } from "@/lib/seo";
import { AssociationImage, PageHero } from "@/components/site/parts";

export const Route = createFileRoute("/news/")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead({ path: "/news", title: "أخبار ومقالات جمعية الخير للجميع", description: "أخبار ومقالات جمعية الخير للجميع ببني سويف: زيارة دار الأيتام وتمكين ذوي الهمم والأسر الأكثر احتياجاً." }),
    scripts: [breadcrumbLd([{ name: "الرئيسية", path: "/" }, { name: "أخبار الجمعية", path: "/news" }])],
  }),
  component: News,
});

function News() {
  return (
    <>
      <PageHero title="أخبار الجمعية ومقالاتها" />
      <section aria-label="قائمة المقالات" className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {articles.map((a) => (
            <article key={a.slug} className="rounded-lg border bg-card p-7">
              {a.image && <div className="mb-5"><AssociationImage {...a.image} /></div>}
              <Newspaper aria-hidden="true" className="mb-4 text-primary" />
              <h2 className="text-xl font-bold leading-8">{a.title}</h2>
              <p className="mt-3 leading-8 text-muted-foreground">{a.summary}</p>
              <Link to="/news/$slug" params={{ slug: a.slug }} className="mt-4 inline-block font-bold text-primary underline-offset-4 hover:underline">اقرأ المقال<span className="sr-only">: {a.title}</span></Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
