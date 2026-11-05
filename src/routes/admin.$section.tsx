import { createFileRoute, notFound } from '@tanstack/react-router';
import { AdminShell } from '@/components/admin/admin-shell';
import { SectionPreview } from '@/components/admin/section-preview';
import { adminHead, adminSections } from '@/lib/admin-preview';
export const Route = createFileRoute('/admin/$section')({
  beforeLoad: ({ params }) => { if (!adminSections.some(s => s.id === params.section)) throw notFound(); },
  head: ({ params }) => adminHead(`/admin/${params.section}`, adminSections.find(s => s.id === params.section)?.title ?? 'صفحة غير متاحة'),
  component: AdminSectionPage,
});
function AdminSectionPage() {
  const { section } = Route.useParams();
  const selected = adminSections.find(s => s.id === section);
  if (!selected) return null;
  return <AdminShell title={selected.title}><div className="admin-page-heading"><div><p className="admin-eyebrow">الإدارة والخدمات</p><h1>{selected.title}</h1><p>سجلات ونماذج تجريبية فقط</p></div><span className="demo-pill">معاينة</span></div><SectionPreview key={selected.id} section={selected.id} /></AdminShell>;
}
