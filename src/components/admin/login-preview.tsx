import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ShieldCheck, Eye, EyeOff, ArrowLeft, ArrowUpLeft, LockKeyhole, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import logo from '@/assets/association-logo.jpg.asset.json';
export function LoginPreview() {
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState(false);
  return <main className="admin-preview admin-login font-[Tajawal]">
    <header className="login-top"><Link to="/" className="flex items-center gap-2 font-bold"><img src={logo.url} className="h-10 w-10 object-contain" alt="شعار جمعية الخير للجميع" />جمعية الخير للجميع</Link><span className="demo-pill">معاينة فقط</span></header>
    <div className="login-center"><div className="login-heading"><span className="login-symbol"><ShieldCheck aria-hidden="true" /></span><p className="admin-eyebrow">الإدارة والخدمات</p><h1>دخول الموظفين</h1><p>جمعية الخير للجميع</p></div>
      <form className="login-form" onSubmit={e => { e.preventDefault(); setMessage(true); e.currentTarget.reset(); }}>
        <label htmlFor="staff-username">اسم المستخدم</label><div className="login-input"><UserRound aria-hidden="true" /><Input id="staff-username" name="preview-username" placeholder="اسم مستخدم تجريبي" autoComplete="off" aria-describedby="login-preview-note" /></div>
        <label htmlFor="staff-password">كلمة المرور</label><div className="login-input"><LockKeyhole aria-hidden="true" /><Input id="staff-password" name="preview-password" type={show ? 'text' : 'password'} placeholder="لا تستخدم كلمة مرور حقيقية" autoComplete="off" aria-describedby="login-preview-note" /><Button type="button" variant="ghost" size="icon" aria-label={show ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'} aria-pressed={show} onClick={() => setShow(!show)}>{show ? <EyeOff /> : <Eye />}</Button></div>
        <Button type="submit" size="lg" className="mt-6 w-full">تسجيل الدخول<ArrowLeft aria-hidden="true" /></Button>
        {message && <p role="status" className="login-feedback">تسجيل الدخول غير مربوط. لم تُرسل أو تُحفظ البيانات. استخدم زر دخول المعاينة أدناه.</p>}
        <div className="login-divider"><span>معاينة تجربة الاستخدام</span></div><Button asChild variant="outline" size="lg" className="w-full"><Link to="/admin">دخول المعاينة دون تسجيل<ArrowLeft aria-hidden="true" /></Link></Button>
      </form>
      <p id="login-preview-note" className="login-disclaimer"><ShieldCheck aria-hidden="true" />واجهة تجريبية فقط. لا تدخل بيانات دخول حقيقية؛ لم يتم ربط نظام الموظفين الحالي.</p>
      <Button asChild variant="link"><Link to="/">العودة إلى الموقع العام<ArrowUpLeft /></Link></Button>
    </div><footer className="login-bottom">جمعية الخير للجميع · الإدارة · دون اتصال بقاعدة البيانات</footer>
  </main>;
}
