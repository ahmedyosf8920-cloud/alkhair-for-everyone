import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHeading } from "@/components/association/site-shell";
import { WorkAreasSection, ProgramsSection } from "@/components/association/sections";

export const Route = createFileRoute("/activities")({
  head: () => pageHead("/activities", "أنشطة ومشروعات الجمعية | جمعية الخير للجميع بني سويف", "ما أنجزته جمعية الخير للجميع في بني سويف وما هو قيد التوثيق، ثم مجالات العمل والمبادرات المستهدفة: مساعدات، كفالة أسر وأيتام، رعاية صحية، بطاطين الشتاء، ودعم ذوي الهمم.", "CollectionPage"),
  component: ActivitiesPage,
});

const done = [
  {
    title: "إطلاق الموقع الرسمي وبوابات الجمعية",
    when: "ديسمبر ٢٠٢٦",
    text: "الموقع الرسمي يعمل على الإنترنت، ومعه بوابة تسجيل الحالات ومتجر التبرعات وبوابة التطوع.",
  },
  {
    title: "قناة الجمعية على يوتيوب",
    when: "نوفمبر – ديسمبر ٢٠٢٦",
    text: "قناة @alkhair-lilgamee منشورة عليها خمسة فيديوهات تعريفية بالجمعية وبأعمالها وبالتطوع معها.",
  },
];

const awaitingEvidence = [
  "زيارات دار الأيتام والدعم النفسي والمعنوي للأطفال.",
  "دعم أطفال مستشفى 57357 بالهدايا والأنشطة.",
  "توزيع كراتين المواد الغذائية على الأسر.",
  "حملة البطاطين وكسوة الشتاء.",
];

function ActivitiesPage() {
  return <>
    <PageHeading title="أنشطة ومشروعات جمعية الخير للجميع في بني سويف" description="ما تم إنجازه فعلاً، وما هو قيد التوثيق، ثم مجالات العمل والمبادرات المستهدفة." />

    <section className="mx-auto max-w-6xl px-5 py-14">
      <h2 className="text-3xl font-extrabold">ما تم إنجازه وتوثيقه</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {done.map((item) => (
          <article key={item.title} className="rounded-lg border bg-card p-6">
            <p className="text-sm font-bold text-primary">{item.when}</p>
            <h3 className="mt-2 text-xl font-bold">{item.title}</h3>
            <p className="mt-3 leading-7 text-muted-foreground">{item.text}</p>
          </article>
        ))}
      </div>

      <div className="mt-10 rounded-lg border bg-secondary p-6">
        <h3 className="text-xl font-bold">أنشطة ميدانية قيد التوثيق</h3>
        <p className="mt-3 leading-7 text-muted-foreground">
          الجمعية تعمل في هذه الأنشطة، لكن الموقع لا ينشرها كأنشطة منفذة حتى تصلنا تواريخها وأعداد المستفيدين منها. لا نضع تواريخ أو أرقاماً من عندنا.
        </p>
        <ul className="mt-4 space-y-2 leading-7">
          {awaitingEvidence.map((item) => <li key={item} className="flex gap-3"><span aria-hidden="true" className="text-primary">●</span><span>{item}</span></li>)}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">المطلوب: تاريخ كل نشاط، وعدد المستفيدين أو الأسر، وصورة حقيقية من النشاط إن وُجدت.</p>
      </div>
    </section>

    <WorkAreasSection />
    <ProgramsSection />
  </>;
}
