import { useState, type ReactNode } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { LayoutDashboard, ClipboardList, HeartHandshake, Wallet, Users, Sprout, ShieldCheck, ChartNoAxesCombined, History, Settings, PanelRightClose, PanelRightOpen, Menu, X, ArrowUpLeft, LogOut, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { adminSections } from '@/lib/admin-preview';
import logo from '@/assets/association-logo.jpg.asset.json';
import * as Dialog from '@radix-ui/react-dialog';

const icons = { cases: ClipboardList, donations: HeartHandshake, expenses: Wallet, volunteers: Users, projects: Sprout, staff: ShieldCheck, reports: ChartNoAxesCombined, audit: History, settings: Settings };
export function AdminShell({ children, title }: { children: ReactNode; title: string }) {
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  const [alerts, setAlerts] = useState(false);
  const pathname = useRouterState({ select: s => s.location.pathname });
  function Navigation({ compact = false }: { compact?: boolean }) {
    return <nav aria-label="قائمة الإدارة" className="space-y-1">
      <Button asChild variant="ghost" title="الرئيسية" className={`admin-nav ${pathname === '/admin' || pathname === '/admin/' ? 'is-active' : ''}`}><Link to="/admin" onClick={() => setOpen(false)} aria-current={pathname === '/admin' ? 'page' : undefined}><LayoutDashboard aria-hidden="true" />{!compact && <span>الرئيسية</span>}</Link></Button>
      {adminSections.map(item => { const Icon = icons[item.icon]; const active = pathname === `/admin/${item.id}`; return <Button key={item.id} asChild variant="ghost" title={item.title} className={`admin-nav ${active ? 'is-active' : ''}`}><Link to="/admin/$section" params={{ section: item.id }} aria-label={item.title} aria-current={active ? 'page' : undefined} onClick={() => setOpen(false)}><Icon aria-hidden="true" />{!compact && <span>{item.title}</span>}</Link></Button>; })}
    </nav>;
  }
  return <div className="admin-preview min-h-screen font-[Tajawal]">
    <a href="#admin-main" className="admin-skip">تخطَّ إلى المحتوى</a>
    <div className="admin-workspace">
      <aside className={`admin-sidebar ${collapsed ? 'compact' : ''}`}>
        <Link to="/admin" className="admin-brand" aria-label="جمعية الخير للجميع، الرئيسية"><img src={logo.url} alt="شعار جمعية الخير للجميع" />{!collapsed && <div><strong>جمعية الخير للجميع</strong><small>الإدارة والخدمات</small></div>}</Link>
        {!collapsed && <p className="sidebar-label">مساحة العمل</p>}
        <Navigation compact={collapsed} />
        <div className="sidebar-bottom"><Button asChild variant="ghost" className="admin-nav" title="العودة للموقع العام"><Link to="/"><ArrowUpLeft aria-hidden="true" />{!collapsed && 'الموقع العام'}</Link></Button><div className="admin-avatar-line"><span className="admin-avatar">م</span>{!collapsed && <div><strong>مدير تجريبي</strong><small>حساب للمعاينة فقط</small></div>}</div></div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="admin-header">
          <div className="flex min-w-0 items-center gap-3"><Button variant="ghost" size="icon" className="hidden lg:inline-flex" aria-label={collapsed ? 'توسيع قائمة الإدارة' : 'طي قائمة الإدارة'} title={collapsed ? 'توسيع القائمة' : 'طي القائمة'} onClick={() => setCollapsed(!collapsed)}>{collapsed ? <PanelRightOpen /> : <PanelRightClose />}</Button>
            <Dialog.Root open={open} onOpenChange={setOpen}><Dialog.Trigger asChild><Button variant="ghost" size="icon" className="lg:hidden" aria-label="فتح قائمة الإدارة"><Menu /></Button></Dialog.Trigger><Dialog.Portal><Dialog.Overlay className="admin-drawer-overlay" /><Dialog.Content className="admin-drawer admin-preview" dir="rtl"><div className="flex items-center justify-between gap-3"><Dialog.Title className="font-bold">جمعية الخير للجميع</Dialog.Title><Dialog.Close asChild><Button variant="ghost" size="icon" aria-label="إغلاق قائمة الإدارة"><X /></Button></Dialog.Close></div><Dialog.Description className="mb-6 mt-2 text-sm text-muted-foreground">قائمة الإدارة · معاينة تجريبية</Dialog.Description><Navigation /><Button asChild variant="outline" className="mt-5 w-full"><Link to="/">الموقع العام<ArrowUpLeft /></Link></Button></Dialog.Content></Dialog.Portal></Dialog.Root>
            <span className="truncate text-sm text-muted-foreground">الإدارة <span aria-hidden="true" className="mx-2">/</span><span className="font-bold text-foreground">{title}</span></span>
          </div>
          <div className="flex shrink-0 items-center gap-2"><span className="demo-pill hidden sm:inline-flex">معاينة تجريبية</span><Button variant="ghost" size="icon" aria-label="عرض التنبيهات التجريبية" title="التنبيهات" aria-expanded={alerts} onClick={() => setAlerts(!alerts)}><Bell /></Button><Button asChild variant="ghost" size="icon" title="الخروج من المعاينة"><Link to="/admin/login" aria-label="الخروج من المعاينة"><LogOut /></Link></Button></div>
        </header>
        <div className="admin-demo-banner"><ShieldCheck aria-hidden="true" /><span><strong>وضع المعاينة</strong> — جميع الأرقام والسجلات تجريبية؛ لا اتصال بقاعدة البيانات أو نظام الموظفين.</span></div>
        {alerts && <div role="status" className="admin-notification">تنبيهات تجريبية: ١٨ حالة تنتظر المراجعة · ٣ مستندات تحتاج استكمالاً. لا توجد تنبيهات حقيقية.</div>}
        <main id="admin-main" tabIndex={-1} className="admin-main">{children}</main>
        <footer className="admin-footer"><span>جمعية الخير للجميع · معاينة الإدارة</span><span>غير متصل بالنظام الحالي</span></footer>
      </div>
    </div>
  </div>;
}
