import { pageHead } from '@/lib/seo';

export const adminSections = [
  { id: 'cases', title: 'إدارة الحالات', icon: 'cases' },
  { id: 'donations', title: 'التبرعات', icon: 'donations' },
  { id: 'expenses', title: 'المصروفات والحسابات', icon: 'expenses' },
  { id: 'volunteers', title: 'المتطوعون', icon: 'volunteers' },
  { id: 'projects', title: 'المشروعات والأنشطة', icon: 'projects' },
  { id: 'staff', title: 'الموظفون والصلاحيات', icon: 'staff' },
  { id: 'reports', title: 'التقارير', icon: 'reports' },
  { id: 'audit', title: 'سجل العمليات', icon: 'audit' },
  { id: 'settings', title: 'الإعدادات', icon: 'settings' },
] as const;
export type AdminSection = (typeof adminSections)[number]['id'];
export const demoCases = [
  { code: 'DEMO-001', name: 'أسرة تجريبية ١', type: 'دعم غذائي', status: 'جديدة', date: '٠٥ نوفمبر ٢٠٢٦' },
  { code: 'DEMO-002', name: 'أسرة تجريبية ٢', type: 'رعاية صحية', status: 'تحت المراجعة', date: '٠٥ نوفمبر ٢٠٢٦' },
  { code: 'DEMO-003', name: 'أسرة تجريبية ٣', type: 'دعم تعليمي', status: 'معتمدة', date: '٠٤ نوفمبر ٢٠٢٦' },
  { code: 'DEMO-004', name: 'أسرة تجريبية ٤', type: 'دعم غذائي', status: 'تحت المراجعة', date: '٠٤ نوفمبر ٢٠٢٦' },
  { code: 'DEMO-005', name: 'أسرة تجريبية ٥', type: 'تحسين مسكن', status: 'جديدة', date: '٠٣ نوفمبر ٢٠٢٦' },
];
export const demoOperations = [
  { title: 'إضافة حالة تجريبية', detail: 'موظف تجريبي ١ · DEMO-001', time: 'منذ ١٠ دقائق', type: 'إضافة' },
  { title: 'مراجعة طلب مساعدة', detail: 'موظف تجريبي ٢ · DEMO-002', time: 'منذ ٢٥ دقيقة', type: 'مراجعة' },
  { title: 'تسجيل تبرع تجريبي', detail: 'موظف تجريبي ١ · DON-003', time: 'منذ ساعة', type: 'تبرع' },
  { title: 'تحديث نشاط تجريبي', detail: 'موظف تجريبي ٣ · PRJ-001', time: 'منذ ساعتين', type: 'تحديث' },
];
export function adminHead(path: string, title: string) {
  const head = pageHead(path, `${title} | معاينة إدارة جمعية الخير للجميع`, 'معاينة واجهة الإدارة لجمعية الخير للجميع ببيانات تجريبية فقط، دون اتصال بنظام الموظفين أو قاعدة البيانات.');
  return { ...head, scripts: [], meta: [...head.meta, { name: 'robots', content: 'noindex, nofollow' }] };
}
