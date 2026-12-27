import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, ExternalLink, Facebook, Instagram, Youtube, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { association, portals, socialLinks } from "@/lib/association";
import { publicPages } from "@/lib/seo";
import logo from "@/assets/association-logo.jpg.asset.json";

const socialIcons = { facebook: Facebook, youtube: Youtube, instagram: Instagram };

export function SiteShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const casePortal = portals[0];
  return <div className="min-h-screen bg-background font-[Tajawal] text-foreground">
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:right-4 focus:top-4 focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">تخطَّ إلى المحتوى</a>
    <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-3 lg:flex lg:flex-wrap lg:justify-between">
        <Link to="/" className="flex min-w-0 items-center gap-2 rounded-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring" onClick={() => setOpen(false)}>
          <img src={logo.url} alt="" width={40} height={40} className="h-10 w-auto shrink-0" />
          <span className="min-w-0 truncate text-lg font-extrabold text-primary">جمعية الخير للجميع</span>
        </Link>
        <Button variant="outline" size="icon" className="shrink-0 lg:hidden" aria-label={open ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
        <nav id="main-navigation" aria-label="القائمة الرئيسية" className={`${open ? "flex" : "hidden"} col-span-2 min-w-0 w-full flex-col gap-1 lg:flex lg:w-auto lg:flex-row lg:flex-wrap lg:items-center`}>
          {publicPages.map((page) => <Button asChild variant={pathname === page.path ? "secondary" : "ghost"} key={page.path} className="justify-start focus-visible:ring-4"><Link to={page.path} aria-current={pathname === page.path ? "page" : undefined} onClick={() => setOpen(false)}>{page.label}</Link></Button>)}
          {casePortal && <Button asChild className="h-auto min-h-10 whitespace-normal focus-visible:ring-4"><a href={casePortal.href} target="_blank" rel="noopener noreferrer" aria-label="بوابة تسجيل الحالات (تفتح في نافذة جديدة)">{casePortal.title}<ExternalLink aria-hidden="true" /></a></Button>}
        </nav>
      </div>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="border-t bg-secondary px-5 py-8 text-center text-sm leading-7 text-muted-foreground">
      <p className="font-bold text-primary">الخير يجمعنا — جمعية الخير للجميع</p>
      <p>جمعية خيرية في بني سويف — مساعدات وتبرعات وكفالة أسر وتطوع في كوم أبو خلاد، مركز ناصر · رقم الإشهار {association.registrationNumber} لسنة {association.registrationYear} · تعمل داخل مصر فقط</p>
      <nav aria-label="روابط التذييل" className="mt-4 flex flex-wrap justify-center gap-2">{publicPages.map((page) => <Button asChild variant="link" key={page.path}><Link to={page.path}>{page.label}</Link></Button>)}
        <Button asChild variant="link"><Link to="/transparency">الشفافية وبيانات الجمعية</Link></Button>
        <Button asChild variant="link"><Link to="/privacy">سياسة الخصوصية</Link></Button>
      </nav>
      <nav aria-label="حسابات الجمعية على مواقع التواصل" className="mt-2 flex flex-wrap items-center justify-center gap-1">
        {socialLinks.map(({ platform, label, href }) => {
          const Icon = socialIcons[platform];
          return <Button asChild variant="ghost" size="icon" key={platform} className="h-8 w-8 text-muted-foreground hover:text-primary">
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (تفتح في نافذة جديدة)`}>
              <Icon aria-hidden="true" className="size-4" />
            </a>
          </Button>;
        })}
      </nav>
    </footer>
    <a
      href={association.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب (تفتح في نافذة جديدة)"
      className="fixed bottom-4 left-4 z-30 inline-flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring lg:hidden"
    >
      <MessageCircle aria-hidden="true" className="size-6" />
    </a>
  </div>;
}

export function PageHeading({ title, description }: { title: string; description: string }) {
  return <div className="border-b bg-secondary"><div className="mx-auto max-w-6xl px-5 py-10 md:py-14"><Link to="/" className="text-sm text-primary underline underline-offset-4">الرئيسية</Link><h1 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">{title}</h1><p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">{description}</p></div></div>;
}