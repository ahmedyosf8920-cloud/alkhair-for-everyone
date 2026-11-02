import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ExternalLink, ClipboardList, HandCoins, Users, Menu, X, Phone, MessageCircle, Truck, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { association, portals } from "@/lib/association";
import { images, type Activity, type SiteImage } from "@/lib/site-content";

const ring = "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-2";

export function AssociationImage({ src, alt, eager }: SiteImage & { eager?: boolean }) {
  return <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className="block h-auto w-full rounded-lg" />;
}

const nav = [
  { to: "/", label: "الرئيسية" },
  { to: "/about", label: "من نحن" },
  { to: "/activities", label: "أنشطتنا" },
  { to: "/news", label: "أخبار الجمعية" },
  { to: "/donate", label: "التبرعات" },
  { to: "/volunteer", label: "التطوع" },
  { to: "/contact", label: "تواصل معنا" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className={`flex items-center gap-3 rounded ${ring}`}>
          <img src={images.logo} alt="" className="h-10 w-auto rounded" />
          <span className="text-lg font-extrabold text-primary">جمعية الخير للجميع</span>
        </Link>
        <nav aria-label="القائمة الرئيسية" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => <li key={n.to}><Link to={n.to} activeOptions={{ exact: n.to === "/" }} activeProps={{ className: "bg-secondary text-primary" }} className={`rounded-md px-3 py-2 text-sm font-bold ${ring}`}>{n.label}</Link></li>)}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/donate" className={`rounded-full bg-primary px-5 py-2 text-sm font-bold text-primary-foreground ${ring}`}>تبرّع الآن</Link>
          <button type="button" className={`rounded-md p-2 lg:hidden ${ring}`} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "إغلاق القائمة" : "فتح القائمة"} onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="القائمة الرئيسية" className="border-t lg:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-2">
            {nav.map((n) => <li key={n.to}><Link to={n.to} onClick={() => setOpen(false)} className={`block rounded-md px-3 py-3 font-bold ${ring}`}>{n.label}</Link></li>)}
          </ul>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t px-5 py-8 text-center text-sm leading-7 text-muted-foreground">
      <p>💚 الخير يجمعنا — جمعية الخير للجميع</p>
      <p>جمعية أهلية في بني سويف · رقم الإشهار {association.registrationNumber} لسنة {association.registrationYear} · تعمل داخل مصر فقط · <bdi>{association.phone}</bdi></p>
    </footer>
  );
}

export function PageHero({ title, intro }: { title: string; intro?: string }) {
  return (
    <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
      <div className="mx-auto max-w-6xl px-5 py-14 text-center md:py-20">
        <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">{title}</h1>
        {intro && <p className="mx-auto mt-5 max-w-2xl text-lg opacity-90">{intro}</p>}
      </div>
    </section>
  );
}

const portalIcons = [ClipboardList, HandCoins, Users];

export function PortalCards({ only }: { only?: number[] }) {
  const list = portals.map((p, i) => ({ p, i })).filter(({ i }) => !only || only.includes(i));
  return (
    <div className={`grid gap-6 ${list.length > 1 ? "md:grid-cols-3" : "mx-auto max-w-md"}`}>
      {list.map(({ p, i }) => {
        const Icon = portalIcons[i] ?? ExternalLink;
        return <article key={p.href} className="flex flex-col rounded-lg border bg-card p-6">
          {images.portals[i] && <div className="mb-5"><AssociationImage {...images.portals[i]} /></div>}
          <Icon aria-hidden="true" className="mb-5 size-7 text-primary" />
          <h3 className="text-xl font-bold">{p.title}</h3>
          <p className="mb-6 mt-3 leading-7 text-muted-foreground">{p.description}</p>
          <Button asChild className="mt-auto h-auto min-h-11 whitespace-normal py-3 focus-visible:ring-4">
            <a href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} (تفتح في نافذة جديدة)`}>{p.title}<ExternalLink aria-hidden="true" /></a>
          </Button>
        </article>;
      })}
    </div>
  );
}

export function ActivityCard({ a }: { a: Activity }) {
  return (
    <article className="flex flex-col rounded-2xl border bg-card p-6 shadow-sm">
      {a.images[0] && <div className="mb-5"><AssociationImage {...a.images[0]} /></div>}
      <span className="mb-3 w-fit rounded-full bg-secondary px-3 py-1 text-xs font-bold text-primary">مجال عمل</span>
      <h3 className="mb-3 text-lg font-bold">{a.title}</h3>
      <p className="mb-5 text-sm leading-7 text-muted-foreground">{a.summary}</p>
      <Link to="/activities/$slug" params={{ slug: a.slug }} className={`mt-auto font-bold text-primary underline-offset-4 hover:underline ${ring}`}>اقرأ المزيد<span className="sr-only"> عن {a.title}</span></Link>
    </article>
  );
}

export function ContactActions() {
  const PHONE = association.phone;
  return (
    <div className="text-center">
      <a href={`tel:${PHONE}`} className={`inline-flex items-center gap-2 text-3xl font-extrabold text-primary ${ring}`} dir="ltr"><Phone aria-hidden="true" /> <span aria-label="اتصل بالرقم">{PHONE}</span></a>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <Button asChild className="min-h-11 focus-visible:ring-4"><a href={association.whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="تواصل عبر واتساب (تفتح في نافذة جديدة)"><MessageCircle aria-hidden="true" />تواصل عبر واتساب<ExternalLink aria-hidden="true" /></a></Button>
        <Button asChild variant="outline" className="min-h-11 focus-visible:ring-4"><a href={`tel:${PHONE}`}><Truck aria-hidden="true" />طلب مندوب للمنزل</a></Button>
      </div>
      <div className="mt-10 grid gap-6 text-right md:grid-cols-2">
        <div className="rounded-2xl bg-card p-7"><Truck className="mb-3 text-primary" aria-hidden="true" /><h3 className="font-bold">خدمة المندوب</h3><p className="mt-2 text-sm text-muted-foreground">يصلك مندوب الجمعية حتى باب المنزل لاستلام التبرعات العينية أو النقدية.</p></div>
        <div className="rounded-2xl bg-card p-7"><Smartphone className="mb-3 text-primary" aria-hidden="true" /><h3 className="font-bold">محفظة الكاش والتبرع</h3><p className="mt-2 text-sm text-muted-foreground">عبر التحويل النقدي المباشر على الرقم <bdi>{PHONE}</bdi>، وهو رقم الهاتف وواتساب أيضاً.</p></div>
      </div>
    </div>
  );
}
