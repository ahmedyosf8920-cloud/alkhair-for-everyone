import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ClipboardList, ClipboardCheck, HeartHandshake, Wallet, Users, ArrowUpLeft, ArrowLeft, Plus, CircleAlert, Clock3, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { demoCases, demoOperations } from '@/lib/admin-preview';

const metrics = [
  { label: 'إجمالي الحالات المسجلة', value: '١٢٨', note: 'حالة تجريبية', Icon: ClipboardList, tone: 'green' },
  { label: 'الحالات الجديدة', value: '١٢', note: 'طلبات تجريبية هذا الشهر', Icon: Plus, tone: 'gold' },
  { label: 'تحت المراجعة', value: '١٨', note: 'بانتظار المراجعة التجريبية', Icon: ClipboardCheck, tone: 'gold' },
  { label: 'إجمالي التبرعات', value: '٨٥٬٠٠٠', note: 'جنيه مصري · تجريبي', Icon: HeartHandshake, tone: 'green' },
  { label: 'المصروفات', value: '٣٢٬٥٠٠', note: 'جنيه مصري · تجريبي', Icon: Wallet, tone: 'rose' },
  { label: 'عدد المتطوعين', value: '٤٦', note: 'متطوع تجريبي', Icon: Users, tone: 'blue' },
];
export function Dashboard() {
  const [period, setPeriod] = useState('month');
  return <>
    <div className="admin-page-heading"><div><p className="admin-eyebrow">نظرة عامة</p><h1>لوحة الإدارة</h1><p>أهلاً بك، مدير المعاينة</p></div><label className="admin-period">الفترة التجريبية<select aria-label="الفترة التجريبية" value={period} onChange={e => setPeriod(e.target.value)}><option value="month">هذا الشهر</option><option value="week">هذا الأسبوع</option></select></label></div>
    <section aria-label="المؤشرات التجريبية" className="admin-metrics">{metrics.map(({ label, value, note, Icon, tone }) => <article className="admin-metric" key={label}><div className="flex items-center justify-between gap-2"><h2>{label}</h2><span className={`metric-icon ${tone}`}><Icon aria-hidden="true" /></span></div><p className="metric-value">{value}</p><p className="metric-note">{note}</p></article>)}</section>
    <div className="admin-dashboard-grid">
      <section className="admin-finance"><div className="admin-section-heading"><div><h2>حركة التبرعات والمصروفات</h2><p>{period === 'month' ? 'آخر ٦ أشهر · أرقام تجريبية بالآلاف' : 'آخر ٦ أيام · أرقام تجريبية بالآلاف'}</p></div><span className="demo-pill">تجريبي</span></div><div className="chart-legend"><span><i className="legend-donation" />التبرعات</span><span><i className="legend-expense" />المصروفات</span></div>
      <div className="admin-chart" role="img" aria-label={period === 'month' ? 'رسم تجريبي: التبرعات للأشهر الستة ٤٠ و٥٥ و٤٨ و٧٠ و٦٠ و٨٥ ألف جنيه، والمصروفات ٢٠ و٢٤ و٣٠ و٢٨ و٣٥ و٣٢٫٥ ألف جنيه' : 'رسم يومي تجريبي للتبرعات والمصروفات، ليس بيانات حقيقية'}>{(period === 'month' ? [40, 55, 48, 70, 60, 85] : [32, 45, 38, 56, 44, 68]).map((value, i) => <div className="chart-column" key={i}><div className="chart-bars"><span className="chart-bar donation" style={{ height: `${value}%` }} title={`تبرعات تجريبية: ${value} ألف جنيه`} /><span className="chart-bar expense" style={{ height: `${[20, 24, 30, 28, 35, 32][i]}%` }} title="مصروفات تجريبية" /></div><small>{period === 'month' ? ['يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر'][i] : ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'][i]}</small></div>)}</div>
      </section>
      <section className="admin-alerts"><div className="admin-section-heading"><h2>تنبيهات المتابعة</h2><span className="demo-pill">تجريبي</span></div><div className="alert-item"><Clock3 /><div><strong>١٨ حالة تحت المراجعة</strong><p>طلبات تجريبية تنتظر المراجعة.</p><Button asChild variant="link" className="px-0"><Link to="/admin/$section" params={{ section: 'cases' }}>عرض الحالات<ArrowLeft /></Link></Button></div></div><div className="alert-item"><CircleAlert /><div><strong>٣ مستندات غير مكتملة</strong><p>تنبيه تجريبي لاستكمال الملفات.</p></div></div><div className="alert-item"><Check /><div><strong>لا اتصال بالنظام الفعلي</strong><p>لم تتم قراءة أي بيانات حقيقية.</p></div></div></section>
    </div>
    <div className="admin-dashboard-grid lower">
      <section className="min-w-0"><div className="admin-section-heading"><h2>أحدث الحالات</h2><Button asChild variant="link"><Link to="/admin/$section" params={{ section: 'cases' }}>عرض الكل<ArrowUpLeft /></Link></Button></div><div className="admin-table-wrap"><table className="admin-table"><caption className="sr-only">أحدث الحالات التجريبية</caption><thead><tr><th>رقم الحالة</th><th>الاسم التجريبي</th><th>نوع الدعم</th><th>الحالة</th></tr></thead><tbody>{demoCases.slice(0,4).map(row => <tr key={row.code}><td className="code-cell">{row.code}</td><td>{row.name}</td><td>{row.type}</td><td><StatusBadge status={row.status} /></td></tr>)}</tbody></table></div></section>
      <section><div className="admin-section-heading"><h2>آخر العمليات</h2><Button asChild variant="link"><Link to="/admin/$section" params={{ section: 'audit' }}>السجل<ArrowUpLeft /></Link></Button></div><ol className="admin-timeline">{demoOperations.map(op => <li key={op.title}><span className="timeline-dot" /><div><strong>{op.title}</strong><p>{op.detail}</p><small>{op.time} · تجريبي</small></div></li>)}</ol></section>
    </div>
  </>;
}
export function StatusBadge({ status }: { status: string }) { return <span className={`status-badge ${status === 'معتمدة' || status === 'نشط' || status === 'مكتمل' ? 'approved' : status === 'جديدة' ? 'new' : 'pending'}`}>{status}</span>; }
