import Link from "next/link";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import LogoutButton from "./logout-button";

type DashboardProps = {
  searchParams: Promise<{ confirmed?: string }>;
};

export default async function Dashboard({ searchParams }: DashboardProps) {
  const supabase = await createSupabaseServerClient();
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/auth");
  }

  const params = await searchParams;

  return (
    <main className="auth-shell">
      <section className="auth-card dashboard-card">
        <Link className="brand auth-brand" href="/" aria-label="MangaVerse الرئيسية">
          <span className="brand-mark">M</span>
          <span>Manga<span className="brand-accent">Verse</span></span>
        </Link>
        <span className="eyebrow dashboard-eyebrow"><span className="status-dot" /> تم تسجيل الدخول</span>
        <h1 className="dashboard-title">أهلاً بك في MangaVerse</h1>
        <p className="auth-subtitle">تم تسجيل الدخول إلى حسابك بنجاح. هذه بداية مساحة القراءة الخاصة بك.</p>
        {params.confirmed === "1" && (
          <p className="auth-message" role="status">تم تأكيد بريدك الإلكتروني بنجاح.</p>
        )}
        <div className="dashboard-info">
          <span>البريد الإلكتروني</span>
          <strong dir="ltr">{user.email}</strong>
        </div>
        <p className="dashboard-note">نعمل حالياً على تجهيز مكتبتك ومحفظة الرصيد وأدوات الترجمة.</p>
        <Link className="primary-button dashboard-sources-link" href="/search">البحث عن مانغا ومانهوا <span aria-hidden="true">←</span></Link>
        <Link className="auth-home" href="/sources">استكشاف المصادر</Link>
        <LogoutButton />
        <Link className="auth-home" href="/">العودة إلى الصفحة الرئيسية</Link>
      </section>
    </main>
  );
}
