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

const pending: { title: string; note: string; needed: string[] }[] = [
  {
    title: "مجلس الإدارة",
    note: "لم تُنشر أسماء مجلس الإدارة بعد. لن نكتب أسماء من عندنا.",
    needed: ["أسماء أعضاء مجلس الإدارة وصفة كل عضو (رئيس، أمين صندوق، عضو...)", "بداية ونهاية مدة المجلس الحالي", "صورة أو قرار الإشهار إن أردتم نشره"],
  },
  {
    title: "تقارير النشاط",
    note: "لا توجد تقارير نشاط منشورة على الموقع حتى الآن.",
    needed: ["تقرير النشاط السنوي بصيغة PDF (أو روابطه)", "تقارير الحملات المنتهية إن وُجدت", "أي تقرير مالي معتمد من الجمعية"],
  },
  {
    title: "ملخص التبرعات والمصروفات",
    note: "لم تُنشر أرقام التبرعات أو المصروفات بعد، ولا نضع أرقاماً تقديرية.",
    needed: ["إجمالي التبرعات عن الفترة المطلوبة", "إجمالي المصروفات وبنودها", "الفترة الزمنية التي تخص هذه الأرقام", "طريقة عرضها: إجمالي سنوي أم شهري"],
  },
  {
    title: "سجل الأنشطة المنفذة",
    note: "الموقع يعرض مجالات العمل والمبادرات المستهدفة، لكن تواريخ الأنشطة المنفذة وأعداد المستفيدين غير متوفرة.",
    needed: ["قائمة الأنشطة التي نُفذت فعلاً", "تاريخ كل نشاط", "عدد المستفيدين أو الأسر في كل نشاط"],
  },
];

function TransparencyPage() {
  return <>
    <PageHeading title="بيانات الجمعية والشفافية" description="ما يمكن التحقق منه عن الجمعية، وما لم يصلنا بعد من بيانات." />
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
        <h2 className="text-2xl font-extrabold">ما لم يتوفر بعد</h2>
        <p className="mt-3 leading-8 text-muted-foreground">
          هذه الأقسام موجودة في الصفحة لتُستكمل، لكنها فارغة عن قصد: لم نضع أي اسم أو رقم أو تقرير غير صادر عن الجمعية.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {pending.map((item) => (
            <article key={item.title} className="rounded-lg border bg-card p-6">
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="mt-3 leading-7 text-muted-foreground">{item.note}</p>
              <p className="mt-4 text-sm font-bold">المطلوب لتعبئته:</p>
              <ul className="mt-2 space-y-2 text-sm leading-7">
                {item.needed.map((n) => <li key={n} className="flex gap-2"><span aria-hidden="true" className="text-primary">●</span><span>{n}</span></li>)}
              </ul>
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
