import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHeading } from "@/components/association/site-shell";
import { association } from "@/lib/association";

export const Route = createFileRoute("/transparency")({
  head: () => pageHead("/transparency", "بيانات الجمعية والشفافية | جمعية الخير للجميع بني سويف", "رقم الإشهار 2069 لسنة 2018، عنوان الجمعية في كوم أبو خلاد مركز ناصر بني سويف، مجلس الإدارة، تقارير النشاط، وملخص التبرعات والمصروفات — وما لم يتوفر من هذه البيانات بعد.", "AboutPage"),
  component: TransparencyPage,
});

type Row = { label: string; value: string; missing?: boolean };

const associationFacts: Row[] = [
  { label: "اسم الجمعية", value: "جمعية الخير للجميع" },
  { label: "رقم الإشهار", value: `${association.registrationNumber} لسنة ${association.registrationYear}` },
  { label: "العنوان", value: "كوم أبو خلاد، مركز ناصر، محافظة بني سويف، جمهورية مصر العربية" },
  { label: "الهاتف والواتساب", value: association.phone },
  { label: "نطاق العمل", value: "داخل جمهورية مصر العربية فقط" },
];

const comingSoon: { title: string; note: string }[] = [
  {
    title: "مجلس الإدارة",
    note: "هننشر أسماء أعضاء مجلس الإدارة وصفة كل عضو ومدة الدورة الحالية هنا أول ما تصلنا من الجمعية.",
  },
  {
    title: "تقارير النشاط والتقارير المالية",
    note: "التقرير السنوي وتقارير الحملات هتنزل هنا كملفات PDF أول ما تعتمدها الجمعية.",
  },
  {
    title: "ملخص التبرعات والمصروفات",
    note: "هنعرض إجمالي التبرعات والمصروفات وبنودها عن فترة زمنية محددة، ومن غير أي أرقام تقديرية.",
  },
  {
    title: "سجل الأنشطة المنفذة",
    note: "تواريخ الأنشطة وأعداد المستفيدين هتتضاف لصفحة الأنشطة أول ما تتأكد من الجمعية.",
  },
];

function TransparencyPage() {
  return <>
    <PageHeading title="بيانات الجمعية والشفافية" description="ما يمكن التحقق منه عن الجمعية، وما سيُضاف إليها من بيانات." />
    <div className="mx-auto max-w-4xl px-5 py-14">
      <section>
        <h2 className="text-2xl font-extrabold">بيانات الجمعية</h2>
        <dl className="mt-5 divide-y rounded-lg border">
          {associationFacts.map((row) => (
            <div key={row.label} className="flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:justify-between">
              <dt className="font-bold">{row.label}</dt>
              <dd className="text-muted-foreground"><bdi>{row.value}</bdi></dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold">بيانات ستُضاف قريباً</h2>
        <p className="mt-3 leading-8 text-muted-foreground">
          مفيش أسماء ولا أرقام ولا تقارير غير صادرة عن الجمعية على الصفحة. الأقسام دي هتتكمل أول ما البيانات الرسمية توصل.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {comingSoon.map((item) => (
            <article key={item.title} className="rounded-lg border bg-card p-6">
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="mt-3 leading-7 text-muted-foreground">{item.note}</p>
            </article>
          ))}
        </div>
      </section>

      <p className="mt-12 rounded-lg border bg-secondary p-5 leading-8">
        للاستفسار عن أي بند هنا أو لطلب مستند: <a className="font-bold text-primary underline" href={`tel:${association.phone}`}><bdi>{association.phone}</bdi></a>.
      </p>
    </div>
  </>;
}
