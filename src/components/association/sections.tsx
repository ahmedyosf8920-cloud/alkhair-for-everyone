import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Heart, Package, ShoppingBasket, Gift, HandCoins, Phone, Truck, Smartphone, ExternalLink, ClipboardList, Users, MessageCircle, Newspaper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { association, portals } from "@/lib/association";
import { z } from "zod";
import contactImage from "@/assets/contact.png.asset.json";
import orphanImage from "@/assets/orphan-visit.png.asset.json";
import cashImage from "@/assets/cash-donations.png.asset.json";
import overviewImage from "@/assets/association-overview.png.asset.json";
import storeImage from "@/assets/donation-store.png.asset.json";
import caseImage from "@/assets/case-portal.png.asset.json";
import workImage from "@/assets/work-areas.png.asset.json";
import signImage from "@/assets/association-sign.png.asset.json";
import cartonsImage from "@/assets/cartons-distribution.png.asset.json";
import volunteerImage from "@/assets/volunteer-portal.png.asset.json";
import hospitalImage from "@/assets/hospital-57357.png.asset.json";
import blanketsImage from "@/assets/blankets.png.asset.json";
import logoImage from "@/assets/association-logo.jpg.asset.json";

const PHONE = association.phone;
export const volunteerRegistrationSchema = z.object({
  name: z.string().trim().min(1, "اكتب الاسم.").max(100, "الاسم طويل جداً."),
  phone: z.string().trim().min(8, "اكتب رقم موبايل صحيحاً.").max(20, "رقم الموبايل طويل جداً.").regex(/^[0-9+()\s-]+$/, "استخدم أرقاماً ورموز الهاتف فقط."),
  location: z.string().trim().max(160, "المنطقة أو العنوان طويل جداً."),
  age: z.string().trim().max(3, "اكتب السن بالأرقام.").regex(/^\d*$/, "اكتب السن بالأرقام فقط."),
  availability: z.string().trim().max(240, "المهارة أو وقت التطوع طويل جداً."),
});

export type VolunteerRegistration = z.infer<typeof volunteerRegistrationSchema>;

export function createVolunteerWhatsAppUrl(values: VolunteerRegistration) {
  const validated = volunteerRegistrationSchema.parse(values);
  const message = [
    "السلام عليكم، أرغب في الانضمام كمتطوع/ة في جمعية الخير للجميع.",
    `الاسم: ${validated.name}`,
    `رقم الموبايل: ${validated.phone}`,
    validated.location ? `المنطقة أو العنوان: ${validated.location}` : null,
    validated.age ? `السن: ${validated.age}` : null,
    validated.availability ? `المهارة أو وقت التطوع المتاح: ${validated.availability}` : null,
  ].filter((line): line is string => line !== null).join("\n");

  return `${association.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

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
  { title: "زيارة دار الأيتام.. رحلة أمل تسعد قلوبهم وترسم البسمة", summary: "يتناول هذا المقال أهمية الزيارات الدورية لدار الأيتام وتقديم الدعم النفسي والمعنوي للأطفال، وتوفير احتياجاتهم الأساسية. وتمنح الأنشطة التفاعلية والمشاركة الأطفال لحظات من الفرح والأمل وترسم البسمة على وجوههم." },
  { title: "تمكين ذوي الهمم والأسر الأكثر احتياجاً ببني سويف", summary: "تسعى الجمعية إلى تمكين ذوي الهمم والأسر الأكثر احتياجاً في بني سويف عبر كفالة الأسرة، والمساهمة في توفير الأجهزة التعويضية والدعم الطبي، بما يخفف الأعباء ويعزز الرعاية والحياة الكريمة." },
];

export const programs = [
  {
    icon: Heart,
    title: "كفالة الأيتام",
    text: "مجال مستهدف لمساندة الأطفال الأيتام وتقديم الدعم النفسي والمعنوي والمساهمة في توفير احتياجاتهم الأساسية.",
    points: ["الدعم النفسي والمعنوي للأطفال.", "المساهمة في توفير الاحتياجات الأساسية.", "الزيارات والأنشطة التفاعلية الموجهة للأطفال."],
    images: [{ src: orphanImage.url, alt: "متطوع يشارك أطفال دار الأيتام لحظات الفرح والدعم المعنوي." }],
  },
  {
    icon: HandCoins,
    title: "المساعدات النقدية للأسر",
    text: "المساهمة في مساعدة الأسر وتخفيف كرب المحتاجين من خلال التبرع النقدي.",
    points: ["المساهمة في دعم أسرة محتاجة.", "المساهمة في تفريج كرب أسرة.", "يداً بيد نصنع فرقاً."],
    images: [{ src: cashImage.url, alt: "دعوة للتبرعات النقدية لجمعية الخير للجميع، مع صندوق تبرعات ورقم التواصل 01147270703." }],
  },
  {
    icon: ShoppingBasket,
    title: "توزيع كراتين المواد الغذائية",
    text: "مجال مستهدف لتوفير كراتين المواد الغذائية للأسر الأولى بالرعاية وتخفيف الأعباء عنها.",
    points: ["المساهمة في تجهيز كرتونة مواد غذائية لأسرة محتاجة."],
    images: [{ src: cartonsImage.url, alt: "متطوع يسلم كرتونة مواد غذائية لأسرة محتاجة." }],
  },
  {
    icon: Package,
    title: "بطاطين وكسوة الشتاء",
    text: "مجال مستهدف لدعم الأسر بالبطاطين والكسوة الشتوية.",
    points: ["توفير البطاطين والأغطية.", "دعم الأسر بالملابس والكسوة الشتوية."],
    images: [{ src: blanketsImage.url, alt: "مجموعة بطاطين ملونة ضمن مبادرة بطاطين وكسوة الشتاء من جمعية الخير للجميع في بني سويف." }],
  },
  {
    icon: Gift,
    title: "تجهيز العرائس غير القادرات",
    text: "مبادرة مستهدفة لدعم تجهيز العرائس غير القادرات.",
    points: ["المساهمة في تجهيز العرائس غير القادرات."],
  },
  {
    icon: Heart,
    title: "الرعاية الصحية ودعم المستشفيات",
    text: "مجال دعم يستهدف مساندة الأطفال بالمستشفيات، ومنها مستشفى 57357، نفسياً ومعنوياً.",
    points: ["تقديم الدعم المعنوي بإهداء الألعاب والهدايا الرمزية للأطفال.", "تعزيز التكافل المجتمعي خلف الأطفال وعائلاتهم.", "صنع الفارق برسالة حب وأمل."],
    images: [{ src: hospitalImage.url, alt: "متطوع يهدي طفلة مريضة لعبة أمام مبنى مستشفى 57357." }],
  },
];

export function HomeBanner() { return (
      <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-4 text-center md:py-5">
          <div className="mx-auto mb-3 max-w-24 rounded-xl bg-card p-2 shadow-lg md:mb-3 md:max-w-28">
            <img src={logoImage.url} fetchPriority="high" alt="شعار جمعية الخير للجميع: لهب أخضر وذهبي داخل ورقة" className="block h-auto w-full" />
          </div>
          <p className="mb-2 font-bold text-accent">الخير يجمعنا</p>
          <h1 className="text-2xl font-extrabold leading-tight md:text-3xl">جمعية الخير للجميع — معاً لنشر الأمل والعطاء</h1>
          <p className="mx-auto mt-2 max-w-2xl text-base opacity-90">معاً لدعم صحة أطفالنا وإعمار بيوتنا ورسم الأمل للجميع.</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-2 bg-accent px-7 py-3 font-bold text-accent-foreground">طرق التبرع</Link>
            <Link to="/activities" className="rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-2 border border-primary-foreground/40 px-7 py-3 font-bold">مبادراتنا</Link>
          </div>
        </div>
      </section>


); }
export function AboutSection() { return (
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
          </figure>
          <figure>
            <AssociationImage src={signImage.url} alt="صورة لافتة باسم جمعية الخير للجميع تعرض مجالات العمل ورقم الهاتف والكاش 01147270703." />
          </figure>
        </div>
      </section>
); }
export function WorkAreasSection() { return (
      <section id="work-areas" aria-labelledby="work-heading" className="bg-secondary">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 id="work-heading" className="text-3xl font-extrabold">مجالات العمل</h2>
          <div className="mt-8"><AssociationImage src={workImage.url} alt="مجالات عمل الجمعية: تنمية المجتمع والمساعدات الاجتماعية والخدمات الثقافية والعلمية ورعاية الأسرة والطفولة والأمومة والخدمات الصحية وحماية البيئة ورعاية ذوي الاحتياجات الخاصة والتنظيم والإدارة وحماية المستهلك. للتواصل 01147270703." /></div>
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {workAreas.map((area) => <li key={area} className="flex items-start gap-3 border-b border-primary/20 py-4 font-bold leading-7"><Heart aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" /><span>{area}</span></li>)}
          </ul>
        </div>
      </section>
); }
export function PortalsSection() { return (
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
); }
export function ProgramsSection() { return (
      <section id="programs" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="mb-6 text-center text-3xl font-extrabold">مبادراتنا ومجالات الدعم</h2>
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
); }
export function NewsSection() { return (
      <section id="news" aria-labelledby="news-heading" className="border-t">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h2 id="news-heading" className="text-3xl font-extrabold">مقالات وأخبار</h2>
          <p className="mt-4 leading-8 text-muted-foreground">مقالات تعريفية عن مجالات الدعم وأثرها.</p>
           <div className="mt-8 grid gap-6 md:grid-cols-2">
            {news.map((article, index) => <article key={article.title} className="rounded-lg border bg-card p-7">{index === 0 && <div className="mb-5"><AssociationImage src={orphanImage.url} alt="تصميم زيارة دار الأيتام: متطوع يشارك الأطفال لحظات الفرح، مع دعوة لدعمهم نفسياً ومعنوياً وتوفير احتياجاتهم الأساسية، ورقم التبرع والاستفسار 01147270703." /></div>}<Newspaper aria-hidden="true" className="mb-5 text-primary" /><h3 className="text-xl font-bold leading-8">{article.title}</h3><p className="mt-4 leading-8 text-muted-foreground">{article.summary}</p></article>)}
          </div>
        </div>
      </section>
); }

const youtubeShorts = [
  { id: "n9aWW2o8E9c", title: "الخير بقى أقرب وأسهل مع جمعية الخير للجميع | إطلاق موقعنا", page: "/video" as const },
  { id: "cpUYKzWrxuQ", title: "العمل الخيري فعل.. مش كلام | جمعية الخير للجميع - بني سويف" },
  { id: "oZ34yWqG538", title: "نفس الحاجة في بيتين | جمعية الخير للجميع - بني سويف" },
  { id: "WUQZeOCLMpA", title: "في شهر رجب ١٤٤٨: إطعام أهل بيت باب خير كبير" },
  { id: "LOIo_7dGsyM", title: "نفسك تتطوّع معانا؟ سجّل اسمك من على موقعنا" },
];

function LazyYouTubeShort({ videoId, title, index, page }: { videoId: string; title: string; index: number; page?: "/video" }) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="mx-auto w-full max-w-[20rem]">
      <div className="overflow-hidden rounded-lg border bg-card">
        {playing ? (
          <iframe
            className="block aspect-[9/16] w-full"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
            title={title}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group relative block w-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring" aria-label={`تشغيل الفيديو ${index}: ${title}`}>
            <img src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`} alt={`غلاف فيديو: ${title}`} loading="lazy" width={480} height={360} className="block aspect-[9/16] w-full object-cover" />
            <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-black/25 transition group-hover:bg-black/35">
              <span className="grid size-14 place-items-center rounded-full bg-accent text-accent-foreground">▶</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-center text-sm leading-6 text-muted-foreground">
        {title}
        {" · "}
        <a className="text-primary underline" href={`https://www.youtube.com/shorts/${videoId}`} target="_blank" rel="noopener noreferrer">على يوتيوب</a>
        {page && <>{" · "}<Link className="text-primary underline" to={page}>صفحة الفيديو</Link></>}
      </figcaption>
    </figure>
  );
}

export function VideosSection() {
  return (
    <section id="videos" aria-labelledby="videos-heading" className="border-t">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <h2 id="videos-heading" className="text-3xl font-extrabold">فيديوهات الجمعية</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {youtubeShorts.map((video, index) => <LazyYouTubeShort key={video.id} videoId={video.id} title={video.title} index={index + 1} page={"page" in video ? video.page : undefined} />)}
        </div>
      </div>
    </section>
  );
}

export function VolunteerSection() {
  const [values, setValues] = useState<VolunteerRegistration>({ name: "", phone: "", location: "", age: "", availability: "" });
  const [error, setError] = useState<string | null>(null);
  const [preparedHref, setPreparedHref] = useState<string | null>(null);

  const updateField = (field: keyof VolunteerRegistration, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setError(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = volunteerRegistrationSchema.safeParse(values);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "راجع البيانات وحاول مرة أخرى.");
      setPreparedHref(null);
      return;
    }

    const href = createVolunteerWhatsAppUrl(parsed.data);
    setPreparedHref(href);
    setError(null);
    window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="volunteer" aria-labelledby="volunteer-heading" className="bg-secondary">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 id="volunteer-heading" className="text-3xl font-extrabold">التطوع معنا — انضم لينا كمتطوع</h2>
          <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="volunteer-name" className="font-bold">الاسم <span aria-hidden="true">*</span></label>
                <input id="volunteer-name" name="name" autoComplete="name" required maxLength={100} value={values.name} onChange={(event) => updateField("name", event.currentTarget.value)} aria-invalid={Boolean(error && !values.name.trim())} aria-describedby={error && !values.name.trim() ? "volunteer-form-error" : undefined} className="min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </div>
              <div className="space-y-2">
                <label htmlFor="volunteer-phone" className="font-bold">رقم الموبايل <span aria-hidden="true">*</span></label>
                <input id="volunteer-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} value={values.phone} onChange={(event) => updateField("phone", event.currentTarget.value)} aria-invalid={Boolean(error && values.phone.trim().length < 8)} aria-describedby={error && values.phone.trim().length < 8 ? "volunteer-form-error" : undefined} className="min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" dir="ltr" />
              </div>
              <div className="space-y-2">
                <label htmlFor="volunteer-location" className="font-bold">المنطقة أو العنوان</label>
                <input id="volunteer-location" name="location" autoComplete="street-address" maxLength={160} value={values.location} onChange={(event) => updateField("location", event.currentTarget.value)} className="min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </div>
              <div className="space-y-2">
                <label htmlFor="volunteer-age" className="font-bold">السن (اختياري)</label>
                <input id="volunteer-age" name="age" type="text" inputMode="numeric" maxLength={3} value={values.age} onChange={(event) => updateField("age", event.currentTarget.value)} aria-invalid={Boolean(error && values.age && !/^\d{0,3}$/.test(values.age.trim()))} aria-describedby={error && values.age && !/^\d{0,3}$/.test(values.age.trim()) ? "volunteer-form-error" : undefined} className="min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <label htmlFor="volunteer-availability" className="font-bold">المهارة أو وقت التطوع المتاح</label>
                <input id="volunteer-availability" name="availability" maxLength={240} value={values.availability} onChange={(event) => updateField("availability", event.currentTarget.value)} className="min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </div>
            </div>
            {error && <p id="volunteer-form-error" role="alert" className="text-sm font-bold text-destructive">{error}</p>}
            {preparedHref && <div role="status" className="space-y-1 text-sm text-primary"><p>تم تجهيز الرسالة. أرسلها بنفسك من واتساب لإتمام التسجيل.</p><a href={preparedHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center font-bold underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">فتح واتساب</a></div>}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button type="submit" className="min-h-11"><MessageCircle aria-hidden="true" />سجّل كمتطوع</Button>
              <Button asChild variant="outline" className="min-h-11"><a href={`tel:${PHONE}`}><Phone aria-hidden="true" />اتصل بالجمعية</a></Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() { return (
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
); }
