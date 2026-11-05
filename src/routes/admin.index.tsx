import { createFileRoute } from '@tanstack/react-router';
import { AdminShell } from '@/components/admin/admin-shell';
import { Dashboard } from '@/components/admin/dashboard';
import { adminHead } from '@/lib/admin-preview';
export const Route = createFileRoute('/admin/')({ head: () => adminHead('/admin', 'لوحة الإدارة'), component: AdminDashboard });
function AdminDashboard() { return <AdminShell title="الرئيسية"><Dashboard /></AdminShell>; }
