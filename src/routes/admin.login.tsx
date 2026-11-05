import { createFileRoute } from '@tanstack/react-router';
import { LoginPreview } from '@/components/admin/login-preview';
import { adminHead } from '@/lib/admin-preview';
export const Route = createFileRoute('/admin/login')({ head: () => adminHead('/admin/login', 'دخول الموظفين'), component: LoginPreview });
