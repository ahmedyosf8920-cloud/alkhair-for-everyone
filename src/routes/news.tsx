import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHeading } from "@/components/association/site-shell";

export const Route = createFileRoute("/news")({
  head: () => pageHead("/news", "الأخبار | جمعية الخير للجميع بني سويف", "أخبار ومقالات جمعية الخير للجميع في بني سويف: دعم الأيتام وذوي الهمم، كفالة الأسر الأكثر احتياجاً، الدعم الطبي، وحملات الشتاء والتكافل.", "CollectionPage"),
  component: NewsPage,
});

const items = [
  {
    title: "زيارة دار الأيتام.. رحلة أمل تسعد قلوبهم وترسم البسمة",
    date: "التاريخ غير محدد — بانتظار تأكيد الجمعية",
    summary: "يتناول هذا المقال أهمية الزيارات الدورية لدار الأيتام وتقديم الدعم النفسي والمعنوي للأطفال، وتوفير احتياجاتهم الأساسية. وتمنح الأنشطة التفاعلية والمشاركة الأطفال لحظات من الفرح والأمل وترسم البسمة على وجوههم.",
  },
  {
    title: "تمكين ذوي الهمم والأسر الأكثر احتياجاً ببني سويف",
    date: "التاريخ غير محدد — بانتظار تأكيد الجمعية",
    summary: "تسعى الجمعية إلى تمكين ذوي الهمم والأسر الأكثر احتياجاً في بني سويف عبر كفالة الأسرة، والمساهمة في توفير الأجهزة التعويضية والدعم الطبي، بما يخفف الأعباء ويعزز الرعاية والحياة الكريمة.",
  },
];

function NewsPage() {
  return <>
    <PageHeading title="الأخبار والمقالات — جمعية الخير للجميع بني سويف" description="موضوعات عن أعمال الجمعية وأثرها، مع تاريخ كل موضوع." />
    <section className="mx-auto max-w-6xl px-5 py-14">
      <div className="grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <article key={item.title} className="rounded-lg border bg-card p-7">
            <p className="text-sm font-bold text-primary">{item.date}</p>
            <h2 className="mt-2 text-xl font-bold leading-8">{item.title}</h2>
            <p className="mt-4 leading-8 text-muted-foreground">{item.summary}</p>
          </article>
        ))}
      </div>
      <p className="mt-8 rounded-lg border bg-secondary p-5 leading-8 text-muted-foreground">
        المقالات هنا تعريفية بطبيعة عمل الجمعية. لم نضع تواريخ نشر أو أرقاماً غير مؤكدة، وكل موضوع يُضاف بتاريخه الحقيقي عند وصوله من الجمعية.
      </p>
    </section>
  </>;
}
