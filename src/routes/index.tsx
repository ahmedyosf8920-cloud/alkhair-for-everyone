import { createFileRoute } from "@tanstack/react-router";
import { Heart, Droplets, Package, ShoppingBasket, Gift, HandCoins, Phone, Truck, Smartphone } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "جمعية الخير للجميع | معاً لنشر الأمل والعطاء" },
      { name: "description", content: "جمعية الخير للجميع: دعم أطفال 57357، وصلات مياه، كراتين الخير، الأضاحي والتبرعات العينية والنقدية." },
      { property: "og:title", content: "جمعية الخير للجميع" },
      { property: "og:description", content: "معاً لنشر الأمل والعطاء. تواصل وتبرع: 01147270703" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PHONE = "01147270703";

const programs = [
  { icon: Heart, title: "زيارة مستشفى 57357.. الأمل يستحق الدعم", text: "وراء كل طفل حكاية صبر وبطولة. نظّمت الجمعية زيارة ميدانية لمستشفى 57357 للوقوف بجانب أبطال الأمل ومشاركتهم لحظات الدعم النفسي والمعنوي.", points: ["تقديم الدعم المعنوي بإهداء الألعاب والهدايا الرمزية للأطفال.", "تعزيز التكافل المجتمعي خلف أبطالنا الصغار وعائلاتهم.", "صنع الفارق: كل مساهمة رسالة حب وأمل."] },
  { icon: Droplets, title: "إعمار ووصلات مياه.. قطرة حياة", text: "نساهم في توصيل المياه وإعمار احتياجات الأسر الأكثر احتياجاً لتصل المياه النظيفة إلى كل بيت محتاج.", points: ["توفير مياه نظيفة وصحية للأسر المحتاجة.", "دعم المجتمعات المستحقة وتخفيف المعاناة.", "إحداث أثر مستدام وتحسين جودة الحياة."] },
  { icon: Package, title: "التبرعات العينية.. خير يصل إلى البيوت", text: "نستقبل التبرعات العينية ونوصلها لمستحقيها بكل شفافية وأمانة. فالعطاء ليس بحجمه ولكن بأثره.", points: ["الملابس والأغطية.", "المواد الغذائية والمؤونة.", "المستلزمات والأدوات المنزلية."] },
  { icon: ShoppingBasket, title: "توزيع كراتين الخير.. الخير في كل بيت", text: "نوفّر ونوزّع كراتين المواد الغذائية على الأسر الأولى بالرعاية لتخفيف الأعباء وإدخال الطمأنينة إلى بيوتهم.", points: ["كن شريكاً في الخير وساهم في تجهيز كرتونة لأسرة محتاجة."] },
  { icon: Gift, title: "ذبح الأضحية وتوزيع اللحوم.. أضحيتك فرحة لغيرك", text: "شارك في مشروع الأضاحي وساهم في إيصال اللحوم إلى الأسر المستحقة حتى تعم فرحة العيد.", points: ["اجعل لأضحيتك أثراً طيباً في حياة الآخرين."] },
  { icon: HandCoins, title: "التبرعات النقدية.. ساهم بما تستطيع", text: "بمساهمتك تكون سبباً في مساعدة أسرة أو تفريج كرب محتاج. مهما كان مبلغ تبرعك، له أثر طيب.", points: ["يداً بيد نصنع فرقاً."] },
];

function Index() {
  return (
    <div dir="rtl" lang="ar" className="min-h-screen bg-background font-[Tajawal] text-foreground">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">تخطَّ إلى المحتوى</a>
      <header className="sticky top-0 z-10 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <span className="text-xl font-extrabold text-primary">جمعية الخير للجميع</span>
          <a href={`tel:${PHONE}`} className="rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary px-5 py-2 text-sm font-bold text-primary-foreground">تبرّع الآن</a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
      <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-24 text-center">
          <p className="mb-4 font-bold text-accent">الخير يجمعنا</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">معاً لنشر الأمل والعطاء</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg opacity-90">معاً لدعم صحة أطفالنا وإعمار بيوتنا ورسم الأمل للجميع.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="#donate" className="rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-2 bg-accent px-7 py-3 font-bold text-accent-foreground">طرق التبرع</a>
            <a href="#programs" className="rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-2 border border-primary-foreground/40 px-7 py-3 font-bold">مبادراتنا</a>
          </div>
        </div>
      </section>

      <section id="programs" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="mb-12 text-center text-3xl font-extrabold">مبادراتنا</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => (
            <article key={p.title} className="rounded-2xl border bg-card p-7 shadow-sm">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary"><p.icon aria-hidden="true" /></div>
              <h3 className="mb-3 text-lg font-bold">{p.title}</h3>
              <p className="mb-4 text-sm leading-7 text-muted-foreground">{p.text}</p>
              <ul className="space-y-2 text-sm">
                {p.points.map((x) => <li key={x} className="flex gap-2"><span aria-hidden="true" className="text-primary">●</span>{x}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="donate" className="bg-secondary">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center">
          <h2 className="text-3xl font-extrabold">آليات التواصل والتبرع</h2>
          <a href={`tel:${PHONE}`} className="mt-6 inline-flex items-center gap-2 text-3xl font-extrabold text-primary" dir="ltr"><Phone aria-hidden="true" /> <span aria-label="اتصل بالرقم">{PHONE}</span></a>
          <div className="mt-10 grid gap-6 md:grid-cols-2 text-right">
            <div className="rounded-2xl bg-card p-7"><Truck className="mb-3 text-primary" aria-hidden="true" /><h3 className="font-bold">خدمة المندوب</h3><p className="mt-2 text-sm text-muted-foreground">يصلك مندوب الجمعية حتى باب المنزل لاستلام التبرعات العينية أو النقدية.</p></div>
            <div className="rounded-2xl bg-card p-7"><Smartphone className="mb-3 text-primary" aria-hidden="true" /><h3 className="font-bold">التبرع الكاش</h3><p className="mt-2 text-sm text-muted-foreground">عبر التحويل النقدي المباشر على الرقم {PHONE}.</p></div>
          </div>
        </div>
      </section>

      </main>
      <footer className="py-8 text-center text-sm text-muted-foreground">💚 الخير يجمعنا — جمعية الخير للجميع</footer>
    </div>
  );
}
