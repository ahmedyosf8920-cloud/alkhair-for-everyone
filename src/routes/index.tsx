import { createFileRoute } from "@tanstack/react-router";
import { Heart, Droplets, Package, ShoppingBasket, Gift, HandCoins, Phone, Truck, Smartphone, ExternalLink, ClipboardList, Users, MessageCircle, Newspaper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { association, portals } from "@/lib/association";
import contactImage from "@/assets/contact.png.asset.json";
import orphanImage from "@/assets/orphan-visit.png.asset.json";
import cashImage from "@/assets/cash-donations.png.asset.json";
import overviewImage from "@/assets/association-overview.png.asset.json";
import storeImage from "@/assets/donation-store.png.asset.json";
import caseImage from "@/assets/case-portal.png.asset.json";
import workImage from "@/assets/work-areas.png.asset.json";
import signImage from "@/assets/association-sign.png.asset.json";
import cartonsImage from "@/assets/cartons-distribution.png.asset.json";
import waterImage from "@/assets/water-housing.png.asset.json";
import cashImage2 from "@/assets/cash-donations-2.png.asset.json";
import volunteerImage from "@/assets/volunteer-portal.png.asset.json";
import hospitalImage from "@/assets/hospital-57357.png.asset.json";
import blanketsImage from "@/assets/blankets.png.asset.json";
import adhiyaImage from "@/assets/adhiya.png.asset.json";
import logoImage from "@/assets/association-logo.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "جمعية الخير للجميع بني سويف | كوم أبو خلاد - مركز ناصر" },
      { name: "description", content: "جمعية الخير للجميع بكوم أبو خلاد، مركز ناصر، بني سويف، مشهرة برقم 2069 لسنة 2018. مساعدات خيرية وتبرعات وكفالة أسر وتطوع. للتواصل وواتساب: 01147270703." },
      { property: "og:title", content: "جمعية الخير للجميع بني سويف" },
      { property: "og:description", content: "جمعية خيرية بكوم أبو خلاد، مركز ناصر، بني سويف. معاً لنشر الأمل والعطاء. للتبرع والتواصل: 01147270703" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://alkhair-for-everyone.lovable.app/" },
      { property: "og:locale", content: "ar_EG" },
      { property: "og:site_name", content: "جمعية الخير للجميع" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "جمعية الخير للجميع بني سويف" },
      { name: "twitter:description", content: "جمعية خيرية بكوم أبو خلاد، مركز ناصر، بني سويف. للتبرع والتواصل: 01147270703" },
    ],
    links: [{ rel: "canonical", href: "https://alkhair-for-everyone.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "NGO",
          name: "جمعية الخير للجميع",
          alternateName: "Al Khair For Everyone Association",
          url: "https://alkhair-for-everyone.lovable.app/",
          description: "جمعية أهلية بكوم أبو خلاد، مركز ناصر، بني سويف، رقم الإشهار 2069 لسنة 2018، تعمل داخل جمهورية مصر العربية في التنمية المجتمعية والمساعدات الاجتماعية والصحية.",
          telephone: "+201147270703",
          areaServed: "EG",
          address: { "@type": "PostalAddress", streetAddress: "كوم أبو خلاد", addressLocality: "مركز ناصر", addressRegion: "بني سويف", addressCountry: "EG" },
          contactPoint: { "@type": "ContactPoint", telephone: "+201147270703", contactType: "customer support", availableLanguage: "ar" },
        }),
      },
    ],
  }),
  component: Index,
});

const PHONE = association.phone;
const portalImages = [caseImage, storeImage, volunteerImage];
const portalImageAlts = [
  "بوابة تسجيل الحالات: تقديم طلب المساعدة إلكترونياً، وإرفاق المستندات المطلوبة، ومتابعة طلب سابق.",
  "متجر التبرعات: اختيار باب الخير، وتسجيل التبرع، ورفع إيصال التحويل، ومتابعة حالة التبرع إلكترونياً.",
  "تسجيل المتطوعين: الانضمام إلى فريق المتطوعين في جمعية الخير للجميع للمساهمة في خدمة المجتمع ومساعدة مستحقينا.",
];

function AssociationImage({ src, alt }: { src: string; alt: string }) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" className="block h-auto w-full rounded-lg" />;
}

const workAreas = ["تنمية المجتمع المحلي", "المساعدات الاجتماعية", "الخدمات الصحية", "رعاية الأسرة", "رعاية الطفولة والأمومة", "الخدمات الثقافية والعلمية", "حماية البيئة", "رعاية ذوي الاحتياجات الخاصة والمعاقين", "التنظيم والإدارة", "حماية المستهلك"];
const portalIcons = [ClipboardList, HandCoins, Users];
const news = [
  { title: "زيارة دار الأيتام.. رحلة أمل تسعد قلوبهم وترسم البسمة", summary: "من خلال الزيارات الدورية لدار الأيتام، تقدم الجمعية الدعم النفسي والمعنوي للأطفال، وتساهم في توفير احتياجاتهم الأساسية. وتمنحهم الأنشطة التفاعلية والمشاركة لحظات من الفرح والأمل وترسم البسمة على وجوههم." },
  { title: "تمكين ذوي الهمم والأسر الأكثر احتياجاً ببني سويف", summary: "تسعى الجمعية إلى تمكين ذوي الهمم والأسر الأكثر احتياجاً في بني سويف عبر كفالة الأسرة، والمساهمة في توفير الأجهزة التعويضية والدعم الطبي، بما يخفف الأعباء ويعزز الرعاية والحياة الكريمة." },
];

const programs = [
  { icon: Heart, title: "زيارة مستشفى 57357.. الأمل يستحق الدعم", text: "وراء كل طفل حكاية صبر وبطولة. نظّمت الجمعية زيارة ميدانية لمستشفى 57357 للوقوف بجانب أبطال الأمل ومشاركتهم لحظات الدعم النفسي والمعنوي.", points: ["تقديم الدعم المعنوي بإهداء الألعاب والهدايا الرمزية للأطفال.", "تعزيز التكافل المجتمعي خلف أبطالنا الصغار وعائلاتهم.", "صنع الفارق: كل مساهمة رسالة حب وأمل."], images: [{ src: hospitalImage.url, alt: "زيارة مستشفى 57357: متطوع من الجمعية يهدي طفلة مريضة دباً قطنياً أمام مبنى المستشفى، معاً نرسم الأمل، للتواصل 01147270703." }] },
  { icon: Droplets, title: "إعمار ووصلات مياه.. قطرة حياة", text: "نساهم في توصيل المياه وإعمار احتياجات الأسر الأكثر احتياجاً لتصل المياه النظيفة إلى كل بيت محتاج.", points: ["توفير مياه نظيفة وصحية للأسر المحتاجة.", "دعم المجتمعات المستحقة وتخفيف المعاناة.", "إحداث أثر مستدام وتحسين جودة الحياة."], images: [{ src: waterImage.url, alt: "إعمار ووصلات مياه: منزل قيد الإعمار ويد تتلقى المياه من صنبور، معاً نبني حياة أفضل، للتواصل 01147270703." }] },
  { icon: Package, title: "التبرعات العينية.. خير يصل إلى البيوت", text: "نستقبل التبرعات العينية ونوصلها لمستحقيها بكل شفافية وأمانة. فالعطاء ليس بحجمه ولكن بأثره.", points: ["الملابس والأغطية.", "المواد الغذائية والمؤونة.", "المستلزمات والأدوات المنزلية."], images: [{ src: blanketsImage.url, alt: "توزيع بطاطين: مجموعة بطاطين ملونة ضمن التبرعات العينية، دفء في شتاء بارد، للتواصل 01147270703." }] },
  { icon: ShoppingBasket, title: "توزيع كراتين الخير.. الخير في كل بيت", text: "نوفّر ونوزّع كراتين المواد الغذائية على الأسر الأولى بالرعاية لتخفيف الأعباء وإدخال الطمأنينة إلى بيوتهم.", points: ["كن شريكاً في الخير وساهم في تجهيز كرتونة لأسرة محتاجة."], images: [{ src: cartonsImage.url, alt: "توزيع كراتين: متطوع يسلم كرتونة مواد غذائية لسيدة مسنة، معاً نخفف من معاناة الأسر المحتاجة، للتواصل 01147270703." }] },
  { icon: Gift, title: "ذبح الأضحية وتوزيع اللحوم.. أضحيتك فرحة لغيرك", text: "شارك في مشروع الأضاحي وساهم في إيصال اللحوم إلى الأسر المستحقة حتى تعم فرحة العيد.", points: ["اجعل لأضحيتك أثراً طيباً في حياة الآخرين."], images: [{ src: adhiyaImage.url, alt: "ذبح الأضحية وتوزيع اللحوم: خروف ولحوم طازجة، فرحة العيد لكل محتاج، للتواصل 01147270703." }] },
  { icon: HandCoins, title: "التبرعات النقدية.. ساهم بما تستطيع", text: "بمساهمتك تكون سبباً في مساعدة أسرة أو تفريج كرب محتاج. مهما كان مبلغ تبرعك، له أثر طيب.", points: ["يداً بيد نصنع فرقاً."], images: [{ src: cashImage.url, alt: "دعوة للتبرعات النقدية لجمعية الخير للجميع، مع صندوق تبرعات ورقم التواصل 01147270703؛ عطاؤكم يصنع فرقاً ويزرع الأمل في قلوب المحتاجين." }, { src: cashImage2.url, alt: "تبرعات نقدية: يد تضع ورقة مئة جنيه في صندوق التبرعات، معاً نحقق الخير، للتواصل 01147270703." }] },
];

function Index() {
  return (
    <div dir="rtl" lang="ar" className="min-h-screen bg-background font-[Tajawal] text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "NGO",
            name: "جمعية الخير للجميع",
            alternateName: "Al Khair For Everyone Association",
            description: "جمعية أهلية في بني سويف، رقم الإشهار 2069 لسنة 2018، تعمل داخل جمهورية مصر العربية في مجالات التنمية المجتمعية والمساعدات الاجتماعية والصحية.",
            telephone: "+201147270703",
            areaServed: "EG",
            address: { "@type": "PostalAddress", addressLocality: "بني سويف", addressCountry: "EG" },
          }),
        }}
      />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">تخطَّ إلى المحتوى</a>
      <header className="sticky top-0 z-10 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <span className="flex items-center gap-3">
            <img src={logoImage.url} alt="" className="h-10 w-auto rounded" />
            <span className="text-xl font-extrabold text-primary">جمعية الخير للجميع</span>
          </span>
          <a href={`tel:${PHONE}`} className="rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary px-5 py-2 text-sm font-bold text-primary-foreground">تبرّع الآن</a>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
      <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-24 text-center">
          <div className="mx-auto mb-8 max-w-md rounded-2xl bg-card p-6 shadow-lg">
            <img src={logoImage.url} alt="شعار جمعية الخير للجميع: لهب أخضر وذهبي داخل ورقة" className="block h-auto w-full" />
          </div>
          <p className="mb-4 font-bold text-accent">الخير يجمعنا</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">معاً لنشر الأمل والعطاء</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg opacity-90">معاً لدعم صحة أطفالنا وإعمار بيوتنا ورسم الأمل للجميع.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a href="#donate" className="rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-2 bg-accent px-7 py-3 font-bold text-accent-foreground">طرق التبرع</a>
            <a href="#programs" className="rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-2 border border-primary-foreground/40 px-7 py-3 font-bold">مبادراتنا</a>
          </div>
        </div>
      </section>

      <section id="about" aria-labelledby="about-heading" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <h2 id="about-heading" className="text-3xl font-extrabold">عن جمعية الخير للجميع</h2>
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
            <AssociationImage src={overviewImage.url} alt="تصميم تعريفي لجمعية الخير للجميع يعرض الإطعام والمساعدات العينية والنقدية ووصلات المياه والإعمار والعلاج وتجهيز العرائس ومعارض الملابس." />
            <figcaption className="mt-3 text-sm leading-7 text-muted-foreground">تنبيه: رقم الهاتف ورمز الاستجابة السريعة داخل هذا التصميم غير معتمدين للتواصل أو التبرع. الرقم المعتمد هو <bdi>{PHONE}</bdi>.</figcaption>
          </figure>
          <figure>
            <AssociationImage src={signImage.url} alt="صورة لافتة باسم جمعية الخير للجميع تعرض مجالات العمل ورقم الهاتف والكاش 01147270703." />
            <figcaption className="mt-3 text-sm leading-7 text-muted-foreground">تنبيه: بيانات الإشهار المطبوعة على اللافتة تختلف عن البيانات المعتمدة: رقم الإشهار {association.registrationNumber} لسنة {association.registrationYear}.</figcaption>
          </figure>
        </div>
      </section>

      <section id="work-areas" aria-labelledby="work-heading" className="bg-secondary">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 id="work-heading" className="text-3xl font-extrabold">مجالات العمل</h2>
          <div className="mt-8"><AssociationImage src={workImage.url} alt="مجالات عمل الجمعية: تنمية المجتمع والمساعدات الاجتماعية والخدمات الثقافية والعلمية ورعاية الأسرة والطفولة والأمومة والخدمات الصحية وحماية البيئة ورعاية ذوي الاحتياجات الخاصة والتنظيم والإدارة وحماية المستهلك. للتواصل 01147270703." /></div>
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {workAreas.map((area) => <li key={area} className="flex items-start gap-3 border-b border-primary/20 py-4 font-bold leading-7"><Heart aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" /><span>{area}</span></li>)}
          </ul>
        </div>
      </section>

      <section id="portals" aria-labelledby="portals-heading" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <h2 id="portals-heading" className="text-3xl font-extrabold">البوابات الخارجية</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {portals.map((portal, index) => {
            const Icon = portalIcons[index] ?? ExternalLink;
            return <article key={portal.href} className="flex flex-col rounded-lg border bg-card p-6">
              {portalImages[index] && <div className="mb-5"><AssociationImage src={portalImages[index].url} alt={portalImageAlts[index] ?? portal.title} /></div>}
              <Icon aria-hidden="true" className="mb-5 size-7 text-primary" />
              <h3 className="text-xl font-bold">{portal.title}</h3>
              <p className="mb-6 mt-3 leading-7 text-muted-foreground">{portal.description}</p>
              <Button asChild className="mt-auto h-auto min-h-11 whitespace-normal py-3 focus-visible:ring-4">
                <a href={portal.href} target="_blank" rel="noopener noreferrer" aria-label={`${portal.title} (تفتح في نافذة جديدة)`}>{portal.title}<ExternalLink aria-hidden="true" /></a>
              </Button>
            </article>;
          })}
        </div>
      </section>

      <section id="programs" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="mb-12 text-center text-3xl font-extrabold">مبادراتنا</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => (
            <article key={p.title} className="rounded-2xl border bg-card p-7 shadow-sm">
              {p.images && <div className="mb-5 space-y-4">{p.images.map((img) => <AssociationImage key={img.src} src={img.src} alt={img.alt} />)}</div>}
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

      <section id="news" aria-labelledby="news-heading" className="border-t">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h2 id="news-heading" className="text-3xl font-extrabold">مقالات وأخبار</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {news.map((article, index) => <article key={article.title} className="rounded-lg border bg-card p-7">{index === 0 && <div className="mb-5"><AssociationImage src={orphanImage.url} alt="تصميم زيارة دار الأيتام: متطوع يشارك الأطفال لحظات الفرح، مع دعوة لدعمهم نفسياً ومعنوياً وتوفير احتياجاتهم الأساسية، ورقم التبرع والاستفسار 01147270703." /></div>}<Newspaper aria-hidden="true" className="mb-5 text-primary" /><h3 className="text-xl font-bold leading-8">{article.title}</h3><p className="mt-4 leading-8 text-muted-foreground">{article.summary}</p></article>)}
          </div>
        </div>
      </section>

      <section id="donate" className="bg-secondary">
        <div className="mx-auto max-w-4xl px-5 py-20 text-center">
          <h2 className="text-3xl font-extrabold">آليات التواصل والتبرع</h2>
          <div className="mt-8"><AssociationImage src={contactImage.url} alt="بطاقة جمعية الخير للجميع للتبرع أو الاستفسار على الرقم 01147270703." /></div>
          <a href={`tel:${PHONE}`} className="mt-6 inline-flex items-center gap-2 text-3xl font-extrabold text-primary" dir="ltr"><Phone aria-hidden="true" /> <span aria-label="اتصل بالرقم">{PHONE}</span></a>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button asChild className="min-h-11 focus-visible:ring-4"><a href={association.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="تواصل عبر واتساب (تفتح في نافذة جديدة)"><MessageCircle aria-hidden="true" />تواصل عبر واتساب<ExternalLink aria-hidden="true" /></a></Button>
            <Button asChild variant="outline" className="min-h-11 focus-visible:ring-4"><a href={`tel:${PHONE}`}><Truck aria-hidden="true" />طلب مندوب للمنزل</a></Button>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 text-right">
            <div className="rounded-2xl bg-card p-7"><Truck className="mb-3 text-primary" aria-hidden="true" /><h3 className="font-bold">خدمة المندوب</h3><p className="mt-2 text-sm text-muted-foreground">يصلك مندوب الجمعية حتى باب المنزل لاستلام التبرعات العينية أو النقدية.</p></div>
            <div className="rounded-2xl bg-card p-7"><Smartphone className="mb-3 text-primary" aria-hidden="true" /><h3 className="font-bold">محفظة الكاش والتبرع</h3><p className="mt-2 text-sm text-muted-foreground">عبر التحويل النقدي المباشر على الرقم <bdi>{PHONE}</bdi>، وهو رقم الهاتف وواتساب أيضاً.</p></div>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">مجتمع الجمعية على فيسبوك: أكثر من 12 ألف متابع، وفقاً للمحتوى التعريفي.</p>
        </div>
      </section>

      </main>
      <footer className="px-5 py-8 text-center text-sm leading-7 text-muted-foreground"><p>💚 الخير يجمعنا — جمعية الخير للجميع</p><p>جمعية أهلية في بني سويف · رقم الإشهار {association.registrationNumber} لسنة {association.registrationYear} · تعمل داخل مصر فقط</p></footer>
    </div>
  );
}
